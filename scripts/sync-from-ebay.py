#!/usr/bin/env python3
"""Sync Stratosfear Records stock from the WLV eBay All-active listings report.

Idempotent: same report + same repo state -> same output.
Rules (Chris, 29 Dec 2026): only eBay listings at GBP 9.95 or more; stock, prices and
photos come from eBay only; anything not in the report (sold/ended) is removed.

Usage:
  sync_from_ebay.py [--repo DIR] [--report CSV] [--exports DIR] [--dry-run]
                    [--allow-stale] [--hide-photoless | --show-photoless]

Default (Chris, 3 Dec 2026, option 1b): records with no real eBay photo are left
out of the shop, sitemap and search, and come back on the next sync once they
have a photo.
"""
import argparse, collections, csv, datetime as dt, glob, json, os, re, sys, urllib.request, zoneinfo

MIN_PRICE = 9.95
EXPORTS = "/workspace/ebay/exports"
REPO = "/workspace/stratosfear/repo"
GRADE = r'(?:NM|M|EX|VG|G|P)[+-]?'
HEAD_RE = re.compile(r'^(?P<head>.*?)\s+Vinyl Record\b(?P<rest>.*)$')
FMT_RE = re.compile(r'^\s+(?P<fmt>\d*LP(?: ?\+ ?\d+")?(?: Box(?: Set)?)?|Box Set|\d+ ?x ?\d+"?|\d+LP Box Set|\d{1,2}"|\d{1,2}(?=\s))')
GRADE_RE = re.compile(r'^\s+(?P<grade>' + GRADE + r'(?:/' + GRADE + r')?)(?=\s|$)')
YEAR_RE = re.compile(r'\b((?:19|20)\d\d)\b')
IMG_ID = re.compile(r'/images/g/([^/]+)/')


def london_today():
    return dt.datetime.now(zoneinfo.ZoneInfo("Europe/London")).date()


def price_of(r):
    return float(r.get('Current price') or r.get('Start price') or 0)


def iso_date(s):
    m = re.match(r'([A-Z][a-z]{2})-(\d\d)-(\d\d) (\d\d:\d\d:\d\d) (P[SD]T)', s or '')
    if not m:
        return None
    mon = dt.datetime.strptime(m.group(1), '%b').month
    off = '-08:00' if m.group(5) == 'PST' else '-07:00'
    return f"20{m.group(3)}-{mon:02d}-{m.group(2)}T{m.group(4)}{off}"


def parse_title(raw):
    """'Artist Title Vinyl Record LP VG+/VG+ CATNO 1976 extra' -> head, format, grade, catno, year."""
    m = HEAD_RE.match(raw or '')
    if not m:
        return None
    rest = m.group('rest')
    fmt = grade = None
    f = FMT_RE.match(rest)
    if f:
        fmt = f.group('fmt').strip()
        if re.fullmatch(r'\d{1,2}', fmt):
            fmt += '"'
        rest = rest[f.end():]
    g = GRADE_RE.match(rest)
    if g:
        grade = g.group('grade')
        rest = rest[g.end():]
    rest = rest.strip()
    years = list(YEAR_RE.finditer(rest))
    year = int(years[-1].group(1)) if years else None
    cat = rest[:years[-1].start()].strip() if years else rest
    return dict(head=m.group('head'), format=fmt, grade=grade, catno=cat or None, year=year)


def big(url):
    return re.sub(r'/s-l\d+\.(jpg|webp)$', r'/s-l1600.jpg', url)


def merge_photos(*lists):
    """Keep every distinct eBay image (by image id), best list order first."""
    out, seen = [], set()
    for lst in lists:
        for u in lst or []:
            if not u.startswith('https://i.ebayimg.com/'):
                continue
            m = IMG_ID.search(u)
            key = m.group(1) if m else u
            if key in seen:
                continue
            seen.add(key)
            out.append(big(u))
    return out


def split_urls(s):
    return [x for x in re.split(r'[|,;\s]+', s or '') if x.startswith('http')]


def load_photo_sources(exports):
    """item -> [urls] from every new-listings-*.csv and photo-map-*.csv (cols item_id,picture_urls)."""
    pics = {}
    files = sorted(glob.glob(os.path.join(exports, 'new-listings-*.csv')) + glob.glob(os.path.join(exports, 'photo-map-*.csv')))
    for f in files:
        with open(f, encoding='utf-8-sig', newline='') as fh:
            for r in csv.DictReader(fh):
                u = split_urls(r.get('picture_urls'))
                if u and r.get('item_id'):
                    pics[r['item_id']] = merge_photos(pics.get(r['item_id']), u)
    return pics, files


def pick_report(exports, allow_stale):
    files = glob.glob(os.path.join(exports, 'eBay-all-active-listings-report-*.csv'))
    if not files:
        sys.exit('NO REPORT FOUND in ' + exports)
    f = max(files, key=os.path.getmtime)
    mdate = dt.datetime.fromtimestamp(os.path.getmtime(f), zoneinfo.ZoneInfo("Europe/London")).date()
    if mdate != london_today() and not allow_stale:
        sys.exit(f'STALE REPORT: newest is {f} (saved {mdate}); need one saved today ({london_today()}). '
                 'Ask WLV eBay Pro for a fresh All-active report, or pass --allow-stale.')
    return f


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--repo', default=REPO)
    ap.add_argument('--report')
    ap.add_argument('--exports', default=EXPORTS)
    ap.add_argument('--dry-run', action='store_true')
    ap.add_argument('--allow-stale', action='store_true')
    ap.add_argument('--hide-photoless', dest='hide_photoless', action='store_true', default=True,
                    help='leave out records that have no real eBay photo yet (default)')
    ap.add_argument('--show-photoless', dest='hide_photoless', action='store_false',
                    help='list records that have no real eBay photo yet')
    a = ap.parse_args()

    report = a.report or pick_report(a.exports, a.allow_stale)
    with open(report, encoding='utf-8-sig', newline='') as fh:
        rows = list(csv.DictReader(fh))
    need = {'Item number', 'Title', 'Current price', 'Format', 'Start date'}
    if len(rows) < 5000 or not need <= set(rows[0]):
        sys.exit(f'BAD REPORT ({len(rows)} rows, header ok={need <= set(rows[0]) if rows else False}); not syncing.')
    live = {r['Item number']: r for r in rows if price_of(r) >= MIN_PRICE and r['Format'] == 'FIXED_PRICE'}

    data_path = os.path.join(a.repo, 'data', 'ebay-active.json')
    old = json.load(open(data_path, encoding='utf-8'))
    old_by = {x['item']: x for x in old}
    if len(live) < 0.6 * len(old):
        sys.exit(f'SANITY STOP: report has {len(live)} GBP9.95+ items vs {len(old)} on site (>40% drop). Not syncing; check the report.')

    cache_path = os.path.join(a.repo, 'data', 'ebay-photos.json')
    cache = json.load(open(cache_path)) if os.path.exists(cache_path) else {}
    srcs, src_files = load_photo_sources(a.exports)
    artist_genre = collections.defaultdict(collections.Counter)
    for x in old:
        artist_genre[x.get('artist')][x.get('genre')] += 1

    out = []
    for item, r in live.items():
        o = old_by.get(item)
        raw = r['Title'].strip()
        p = parse_title(raw)
        if o:
            row = dict(o)
        else:
            head = p['head'] if p else raw
            words = head.split()
            row = dict(item=item, ebay_url=f'https://www.ebay.co.uk/itm/{item}', raw_title=raw,
                       artist=' '.join(words[:2]) if len(words) > 2 else head, title=' '.join(words[2:]) or head,
                       genre='Rock', genre_guessed=True, parse_guessed=True, photos=[])
            g = artist_genre.get(row['artist'])
            if g:
                row['genre'] = g.most_common(1)[0][0]
        row.update(raw_title=raw, price=int(price_of(r)) if price_of(r) == int(price_of(r)) else price_of(r),
                   listing_type='FIXED_PRICE', ebay_url=f'https://www.ebay.co.uk/itm/{item}',
                   start_date=iso_date(r['Start date']) or row.get('start_date'),
                   watchers=int(r['Watchers'] or 0))
        if p:  # fixes the old '+' grade split bug: 'VG+/VG+' was stored as 'VG+/VG' + '+ catno'
            row.update(grade=p['grade'], catno=p['catno'], year=p['year'] or row.get('year'), format=p['format'] or row.get('format') or 'LP')
        row['photos'] = merge_photos(srcs.get(item), cache.get(item), row.get('photos'))
        out.append(row)
    out.sort(key=lambda x: (x.get('start_date') or ''), reverse=True)

    nophoto = [x['item'] for x in out if not x['photos']]
    onephoto = [x['item'] for x in out if len(x['photos']) == 1]
    if a.hide_photoless:
        out = [x for x in out if x['photos']]

    removed = sorted(set(old_by) - {x['item'] for x in out})
    added = sorted({x['item'] for x in out} - set(old_by))
    stats = dict(report=report, report_rows=len(rows), report_gbp995_plus=len(live), before=len(old), after=len(out),
                 removed=len(removed), added=len(added), no_photo=len(nophoto), hidden_photoless=len(nophoto) if a.hide_photoless else 0,
                 one_photo_only=len(onephoto),
                 two_plus_photos=sum(1 for x in out if len(x['photos']) >= 2), photo_sources=len(src_files),
                 hide_photoless=bool(a.hide_photoless))
    print(json.dumps(stats, indent=1))
    work = os.path.dirname(os.path.abspath(__file__))
    if not a.dry_run:
        with open(data_path, 'w', encoding='utf-8') as fh:
            json.dump(out, fh, ensure_ascii=False, indent=2)
            fh.write('\n')
        json.dump({x['item']: x['photos'] for x in out if x['photos']}, open(cache_path, 'w'), indent=0, sort_keys=True)
        open(cache_path, 'a').write('\n')
        open(os.path.join(work, 'removed_items.txt'), 'w').write('\n'.join(removed) + '\n')
        open(os.path.join(work, 'added_items.txt'), 'w').write('\n'.join(added) + '\n')
        open(os.path.join(work, 'need_photos.txt'), 'w').write('\n'.join(nophoto + onephoto) + '\n')
        open(os.path.join(work, 'hidden_photoless.txt'), 'w').write('\n'.join(nophoto) + '\n' if a.hide_photoless else '')
        json.dump(stats, open(os.path.join(work, 'last_sync.json'), 'w'), indent=1)
    print('dry run, nothing written' if a.dry_run else f'wrote {data_path}')


if __name__ == '__main__':
    main()
