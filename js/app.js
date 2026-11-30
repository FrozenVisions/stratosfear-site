/* Stratosfear Records — prototype preview. Example stock only. */
(() => {
  "use strict";

  const POUND = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  });

  /**
   * Example / placeholder records only — not real WholeLottaVinyl stock.
   * paymentLink: Stripe Payment Link URL. Leave empty until products are created.
   * Do not create Stripe products or links from this prototype yet.
   */
  const RECORDS = [
    {
      id: "sf-ex-01",
      artist: "The Night Orbits",
      title: "Silver Meridian",
      genre: "Jazz",
      grade: "NM/VG+",
      price: 18,
      cat: "SF-EX-01",
      blurb: "Example item. A made-up midnight session of piano, brushed brass and quiet cymbals.",
      paymentLink: "",
      rings: true,
      monogram: "NO",
      surface: "bands",
      planet: {
        a: "#c9a24a", b: "#3d1a4a", c: "#f0d9a8",
        glow: "#c9a86c", ring: "#e8dcc8", tilt: -0.48, axis: 0.16, phase: 0.4
      },
      x: "16%", y: "22%", size: "168px", delay: "0.2s",
      cover: "radial-gradient(circle at 30% 28%, #f0d9a8 0, #b8860b 28%, #3d1a4a 62%, #0b1020 100%)",
    },
    {
      id: "sf-ex-02",
      artist: "Coral Drift Ensemble",
      title: "Tides of Io",
      genre: "Jazz",
      grade: "VG+/VG",
      price: 14,
      cat: "SF-EX-02",
      blurb: "Example item. Imaginary coastal jazz: warm reeds over a slow, moonlit pulse.",
      paymentLink: "",
      rings: false,
      monogram: "CD",
      surface: "ice",
      planet: {
        a: "#1c4d6e", b: "#7ec8c4", c: "#e8dcc8",
        glow: "#4ecdc4", ring: "#c5f2ef", tilt: -0.35, axis: 0.22, phase: 1.1
      },
      x: "32%", y: "62%", size: "142px", delay: "1.1s",
      cover: "linear-gradient(145deg, #7ec8c4 0%, #1c4d6e 42%, #142033 70%, #e8dcc8 100%)",
    },
    {
      id: "sf-ex-03",
      artist: "Marble Room",
      title: "Velvet Frequency",
      genre: "Soul",
      grade: "NM/NM",
      price: 22,
      cat: "SF-EX-03",
      blurb: "Example item. A fictional late-night soul record: close harmonies and a deep, unhurried groove.",
      paymentLink: "",
      rings: true,
      monogram: "MR",
      surface: "bands",
      planet: {
        a: "#c44b3c", b: "#4a1530", c: "#f3c6a0",
        glow: "#e07a6a", ring: "#f3c6a0", tilt: -0.4, axis: 0.12, phase: 2.0
      },
      x: "82%", y: "22%", size: "174px", delay: "0.6s",
      cover: "radial-gradient(circle at 70% 20%, #f3c6a0, #c44b3c 32%, #4a1530 68%, #140a18 100%)",
    },
    {
      id: "sf-ex-04",
      artist: "The Late Hours",
      title: "Copper Street Glow",
      genre: "Soul",
      grade: "VG+/VG+",
      price: 16,
      cat: "SF-EX-04",
      blurb: "Example item. Invented street-corner soul, all organ shimmer and a copper-coloured bass line.",
      paymentLink: "",
      rings: false,
      monogram: "LH",
      surface: "craters",
      planet: {
        a: "#8c3a1e", b: "#e8b86d", c: "#2a1610",
        glow: "#d4a574", ring: "#c9b896", tilt: -0.5, axis: 0.28, phase: 0.7
      },
      x: "68%", y: "78%", size: "136px", delay: "1.8s",
      cover: "linear-gradient(160deg, #e8b86d 0%, #8c3a1e 40%, #2a1610 78%, #c9b896 100%)",
    },
    {
      id: "sf-ex-05",
      artist: "Ion Chamber",
      title: "Pulse Lattice",
      genre: "Electronic",
      grade: "NM/VG+",
      price: 20,
      cat: "SF-EX-05",
      blurb: "Example item. A made-up analogue sequence: spare, glowing, built from pulses and space.",
      paymentLink: "",
      rings: true,
      monogram: "IC",
      surface: "bands",
      planet: {
        a: "#2f9b96", b: "#14182c", c: "#9b6dff",
        glow: "#7a9bff", ring: "#c8c0e8", tilt: -0.45, axis: 0.2, phase: 1.6
      },
      x: "50%", y: "36%", size: "180px", delay: "0.4s",
      cover: "radial-gradient(circle at 40% 40%, #9b6dff 0, #2f9b96 28%, #14182c 60%, #05080f 100%)",
    },
    {
      id: "sf-ex-06",
      artist: "Aurora Circuit",
      title: "Glass Horizon",
      genre: "Electronic",
      grade: "VG+/VG",
      price: 15,
      cat: "SF-EX-06",
      blurb: "Example item. Imaginary neon-lit electronics, thin as glass and slowly drifting out of tune.",
      paymentLink: "",
      rings: false,
      monogram: "AC",
      surface: "ice",
      planet: {
        a: "#2a3a7a", b: "#4ecdc4", c: "#c5f2ef",
        glow: "#4ecdc4", ring: "#c5f2ef", tilt: -0.3, axis: 0.1, phase: 2.4
      },
      x: "52%", y: "72%", size: "130px", delay: "2.2s",
      cover: "linear-gradient(200deg, #c5f2ef 0%, #4ecdc4 25%, #2a3a7a 62%, #0a1020 100%)",
    },
    {
      id: "sf-ex-07",
      artist: "Red Dune Band",
      title: "Canyon Radio",
      genre: "Rock",
      grade: "VG+/VG",
      price: 12,
      cat: "SF-EX-07",
      blurb: "Example item. A fictional desert-rock transmission: cracked amps, long shadows, open sky.",
      paymentLink: "",
      rings: false,
      monogram: "RD",
      surface: "craters",
      planet: {
        a: "#c05a1a", b: "#5a1c10", c: "#f0c070",
        glow: "#e07a3a", ring: "#e8dcc8", tilt: -0.38, axis: 0.25, phase: 0.2
      },
      x: "14%", y: "78%", size: "148px", delay: "0.9s",
      cover: "radial-gradient(circle at 60% 30%, #f0c070, #c05a1a 30%, #5a1c10 64%, #140c0a 100%)",
    },
    {
      id: "sf-ex-08",
      artist: "The Hollow Spires",
      title: "Northern Static",
      genre: "Rock",
      grade: "NM/VG+",
      price: 19,
      cat: "SF-EX-08",
      blurb: "Example item. Made-up northern rock: tall guitars, a cold wind, and a chorus that never quite lands.",
      paymentLink: "",
      rings: true,
      monogram: "HS",
      surface: "craters",
      planet: {
        a: "#5a6d86", b: "#1b2433", c: "#dfe6f0",
        glow: "#9b6dff", ring: "#dfe6f0", tilt: -0.52, axis: 0.14, phase: 3.0
      },
      x: "28%", y: "38%", size: "154px", delay: "1.5s",
      cover: "linear-gradient(130deg, #dfe6f0 0%, #5a6d86 35%, #1b2433 70%, #7a52b3 100%)",
    },
    {
      id: "sf-ex-09",
      artist: "Kosmische Workshop",
      title: "Motorik Bloom",
      genre: "Prog",
      grade: "NM/NM",
      price: 24,
      cat: "SF-EX-09",
      blurb: "Example item. An invented kosmische workout: one insistent beat, synths unfolding like weather.",
      paymentLink: "",
      rings: true,
      monogram: "KW",
      surface: "bands",
      planet: {
        a: "#16352e", b: "#7a52b3", c: "#e8dcc8",
        glow: "#9b6dff", ring: "#e8dcc8", tilt: -0.44, axis: 0.19, phase: 1.3
      },
      x: "72%", y: "50%", size: "166px", delay: "0.3s",
      cover: "radial-gradient(circle at 35% 70%, #e8dcc8 0, #7a52b3 26%, #16352e 58%, #05080f 100%)",
    },
    {
      id: "sf-ex-10",
      artist: "Analog Pilots",
      title: "Second Sun",
      genre: "Prog",
      grade: "VG+/VG+",
      price: 17,
      cat: "SF-EX-10",
      blurb: "Example item. A fictional prog voyage: organ, tape hiss, and a second sun coming up over the rim.",
      paymentLink: "",
      rings: false,
      monogram: "AP",
      surface: "bands",
      planet: {
        a: "#d06030", b: "#3a1a4a", c: "#ffd36a",
        glow: "#ffb060", ring: "#e8dcc8", tilt: -0.36, axis: 0.21, phase: 2.8
      },
      x: "88%", y: "80%", size: "140px", delay: "1.7s",
      cover: "linear-gradient(40deg, #ffd36a 0%, #d06030 28%, #3a1a4a 66%, #0a1020 100%)",
    },
  ];

  const BY_ID = Object.fromEntries(RECORDS.map((r) => [r.id, r]));
  const GENRE_LABEL = {
    all: "Drifting the whole sky",
    Jazz: "Entering the Jazz constellation",
    Soul: "Entering the Soul constellation",
    Electronic: "Entering the Electronic constellation",
    Rock: "Entering the Rock constellation",
    Prog: "Entering the Prog / Krautrock constellation",
  };

  const PRICE_BANDS = [
    { id: "10-15", label: "£10–15", match: (p) => p >= 10 && p <= 15 },
    { id: "15-20", label: "£15–20", match: (p) => p > 15 && p <= 20 },
    { id: "20plus", label: "£20+", match: (p) => p > 20 },
    { id: "any", label: "Any", match: (p) => p >= 10 },
  ];

  function genreName(genre) {
    if (genre === "any" || genre === "all") return "Any";
    if (genre === "Prog") return "Prog / Krautrock";
    return genre;
  }

  function bandById(id) {
    return PRICE_BANDS.find((band) => band.id === id) || PRICE_BANDS[PRICE_BANDS.length - 1];
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (id) => document.getElementById(id);


  const els = {
    gate: $("gate"),
    cosmos: $("cosmos"),
    launch: $("launch"),
    orbit: $("orbit"),
    skyLabel: $("sky-label"),
    soundBtn: $("sound-toggle"),
    soundLabel: $("sound-label"),
    cargoToggle: $("cargo-toggle"),
    cargoCount: $("cargo-count"),
    cargoPanel: $("cargo-panel"),
    cargoList: $("cargo-list"),
    cargoEmpty: $("cargo-empty"),
    cargoFooter: $("cargo-footer"),
    cargoTotal: $("cargo-total"),
    dock: $("dock"),
    recordPanel: $("record-panel"),
    backdrop: $("backdrop"),
    addCargo: $("add-cargo"),
    notice: $("notice"),
    noticeText: $("notice-text"),
    noticeLinks: $("notice-links"),
    noticeOk: $("notice-ok"),
    canvas: $("starfield"),
    search: $("record-search"),
    viewToggle: $("view-toggle"),
    noResults: $("no-results"),
    warp: $("warp"),
    warpCaught: $("warp-caught"),
    warpSkip: $("warp-skip"),
    turntable: $("turntable"),
    swipe: $("swipe"),
    swipeSetup: $("swipe-setup"),
    swipeDeck: $("swipe-deck"),
    swipeEnd: $("swipe-end"),
    swipeClose: $("swipe-close"),
    swipeGo: $("swipe-go"),
    swipeRetune: $("swipe-retune"),
    swipeToCargo: $("swipe-to-cargo"),
    genreChips: $("genre-chips"),
    priceChips: $("price-chips"),
    deckStack: $("deck-stack"),
    deckSummary: $("deck-summary"),
    deckLive: $("deck-live"),
    deckSkip: $("deck-skip"),
    deckTake: $("deck-take"),
    swipeEndCopy: $("swipe-end-copy"),
    shopTitle: $("shop-title"),
  };

  const CART_KEY = "stratosfear-cargo-v1";
  const params = new URLSearchParams(location.search);
  const forceNoWebGL = params.get("nowebgl") === "1";
  const skipIntro = params.get("view") === "store";

  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(raw) ? raw.filter((id) => BY_ID[id]) : [];
    } catch (_) {
      return [];
    }
  }
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (_) {}
  }

  let cart = loadCart();
  let openRecordId = null;
  let currentGenre = "all";
  let searchQuery = "";
  let listView = false;
  let warpTimer = 0;
  let lastFocus = null;
  let planetsLoaded = false;
  let webglOk = false;
  let currentFlight = null;
  let swipeOpen = false;
  let swipeReturn = null;
  let chosenGenre = "any";
  let chosenBand = "any";
  let deckIds = [];
  let deckPos = 0;
  let deckBusy = false;
  let deckDrag = null;
  let commitToken = 0;

  /* ---------- Starfield, parallax, shooting stars, warp streaks ---------- */
  const ctx = els.canvas.getContext("2d", { alpha: true });
  const stars = [];
  const shots = [];
  let starBoost = 1;
  let raf = 0;
  let lastT = 0;
  let parallax = { x: 0, y: 0, tx: 0, ty: 0 };

  function placeStars() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    els.canvas.width = Math.floor(w * dpr);
    els.canvas.height = Math.floor(h * dpr);
    els.canvas.style.width = w + "px";
    els.canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = w < 700 ? 90 : 160;
    stars.length = 0;
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.2,
        s: Math.random() * 0.18 + 0.03,
        tw: Math.random() * Math.PI * 2,
        tws: 0.4 + Math.random() * 1.2,
        a: 0.25 + Math.random() * 0.75,
        z: 0.4 + Math.random() * 0.6,
      });
    }
  }

  function spawnShot(w, h) {
    if (reduced || starBoost > 2) return;
    if (Math.random() > (w < 700 ? 0.012 : 0.02)) return;
    const x = Math.random() * w * 0.8;
    const y = Math.random() * h * 0.45;
    shots.push({ x, y, vx: 6 + Math.random() * 8, vy: 3 + Math.random() * 4, life: 1 });
  }

  function tickStars(t) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dt = lastT ? Math.min(40, t - lastT) : 16;
    lastT = t;
    parallax.x += (parallax.tx - parallax.x) * 0.06;
    parallax.y += (parallax.ty - parallax.y) * 0.06;
    ctx.clearRect(0, 0, w, h);
    const streak = starBoost > 2;
    for (const star of stars) {
      if (!reduced) {
        star.y += star.s * starBoost * (dt * 0.06);
        star.x += star.s * 0.25 * starBoost * (dt * 0.06);
        if (star.y > h) star.y = 0;
        if (star.x > w) star.x = 0;
        star.tw += star.tws * dt * 0.001;
      }
      const a = reduced ? star.a : star.a * (0.55 + 0.45 * Math.sin(star.tw));
      const px = star.x + parallax.x * 28 * star.z;
      const py = star.y + parallax.y * 18 * star.z;
      ctx.fillStyle = `rgba(232, 220, 200, ${a})`;
      if (streak) {
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - starBoost * 7, py - starBoost * 14);
        ctx.strokeStyle = `rgba(232, 220, 200, ${a * 0.85})`;
        ctx.lineWidth = star.r;
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(px, py, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (!reduced) {
      spawnShot(w, h);
      for (let i = shots.length - 1; i >= 0; i--) {
        const s = shots[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= dt * 0.0022;
        if (s.life <= 0 || s.x > w || s.y > h) { shots.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(232, 220, 200, ${Math.max(0, s.life)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 3.5, s.y - s.vy * 3.5);
        ctx.stroke();
      }
    }
    raf = requestAnimationFrame(tickStars);
  }

  function setParallaxFromPoint(clientX, clientY) {
    if (reduced) return;
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    parallax.tx = (clientX / w - 0.5) * 1.2;
    parallax.ty = (clientY / h - 0.5) * 1.2;
  }

  /* ---------- Ambient (original WebAudio drone, off by default) ---------- */
  /* ---------- Ambient (original WebAudio drone, off by default) ---------- */
  let audio = null;

  function startAmbient() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    const ac = new AC();
    const master = ac.createGain();
    master.gain.value = 0;
    master.connect(ac.destination);

    const filter = ac.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 240;
    filter.Q.value = 0.7;
    filter.connect(master);

    const o1 = ac.createOscillator();
    o1.type = "sine";
    o1.frequency.value = 55;
    const g1 = ac.createGain();
    g1.gain.value = 0.5;
    o1.connect(g1).connect(filter);

    const o2 = ac.createOscillator();
    o2.type = "sine";
    o2.frequency.value = 82.41;
    const g2 = ac.createGain();
    g2.gain.value = 0.28;
    o2.connect(g2).connect(filter);

    const o3 = ac.createOscillator();
    o3.type = "triangle";
    o3.frequency.value = 110.1;
    const g3 = ac.createGain();
    g3.gain.value = 0.08;
    const hip = ac.createBiquadFilter();
    hip.type = "highpass";
    hip.frequency.value = 90;
    o3.connect(g3).connect(hip).connect(filter);

    const lfo = ac.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.07;
    const lfoGain = ac.createGain();
    lfoGain.gain.value = 80;
    lfo.connect(lfoGain).connect(filter.frequency);

    const shimmer = ac.createOscillator();
    shimmer.type = "sine";
    shimmer.frequency.value = 329.63;
    const shg = ac.createGain();
    shg.gain.value = 0.012;
    const shLfo = ac.createOscillator();
    shLfo.type = "sine";
    shLfo.frequency.value = 0.13;
    const shLfoG = ac.createGain();
    shLfoG.gain.value = 0.008;
    shLfo.connect(shLfoG).connect(shg.gain);
    shimmer.connect(shg).connect(master);

    o1.start(); o2.start(); o3.start(); lfo.start(); shimmer.start(); shLfo.start();
    master.gain.linearRampToValueAtTime(0.045, ac.currentTime + 2.4);
    audio = { ac, master, nodes: [o1, o2, o3, lfo, shimmer, shLfo] };
    return true;
  }

  function stopAmbient() {
    if (!audio) return;
    const { ac, master, nodes } = audio;
    try {
      master.gain.cancelScheduledValues(ac.currentTime);
      master.gain.linearRampToValueAtTime(0, ac.currentTime + 0.6);
      setTimeout(() => {
        nodes.forEach((n) => { try { n.stop(); } catch (_) {} });
        ac.close();
      }, 700);
    } catch (_) {}
    audio = null;
  }

  function toggleSound() {
    if (audio) {
      stopAmbient();
      els.soundBtn.classList.remove("is-on");
      els.soundBtn.setAttribute("aria-pressed", "false");
      els.soundBtn.title = "Ambient sound is off";
      els.soundLabel.textContent = "Ambient off";
      return;
    }
    if (!startAmbient()) return;
    els.soundBtn.classList.add("is-on");
    els.soundBtn.setAttribute("aria-pressed", "true");
    els.soundBtn.title = "Ambient sound is on";
    els.soundLabel.textContent = "Ambient on";
    if (audio.ac.state === "suspended") audio.ac.resume();
  }

  /* ---------- Records / orbit ---------- */

  function coverLayers(rec, extraClass) {
    const wrap = document.createElement("span");
    wrap.className = "surface" + (extraClass ? " " + extraClass : "");
    wrap.style.background = rec.cover;
    return wrap;
  }

  function grooves() {
    const g = document.createElement("span");
    g.className = "grooves";
    return g;
  }

  function cssPlanet(rec) {
    const wrap = document.createElement("span");
    wrap.className = "css-planet";
    if (rec.rings) {
      const rings = document.createElement("span");
      rings.className = "rings";
      wrap.appendChild(rings);
    }
    const disc = document.createElement("span");
    disc.className = "disc";
    disc.appendChild(coverLayers(rec));
    const shade = document.createElement("span");
    shade.className = "shade";
    disc.appendChild(shade);
    disc.appendChild(grooves());
    const hole = document.createElement("span");
    hole.className = "hole";
    disc.appendChild(hole);
    wrap.appendChild(disc);
    return wrap;
  }

  function filteredRecords() {
    const q = searchQuery;
    return RECORDS.filter((r) => {
      if (r.price < 10) return false;
      if (currentGenre !== "all" && r.genre !== currentGenre) return false;
      if (!q) return true;
      return r.artist.toLowerCase().includes(q) || r.title.toLowerCase().includes(q);
    });
  }

  function useWebGL() {
    return !forceNoWebGL && !listView && (webglOk || typeof window.StratosfearPlanets === "object");
  }

  function loadPlanets(done) {
    if (forceNoWebGL) { done(false); return; }
    if (window.StratosfearPlanets) {
      webglOk = !window.StratosfearPlanets.hasWebGL || window.StratosfearPlanets.hasWebGL();
      // hasWebGL may be false before first init; try attach later
      done(true);
      return;
    }
    if (planetsLoaded) { done(!!window.StratosfearPlanets); return; }
    planetsLoaded = true;
    const s = document.createElement("script");
    s.src = "js/planets.js";
    s.async = true;
    s.onload = () => { webglOk = true; done(true); };
    s.onerror = () => { webglOk = false; done(false); };
    document.head.appendChild(s);
  }

  function attachWebGL() {
    if (!useWebGL() || !window.StratosfearPlanets) return;
    requestAnimationFrame(() => {
      window.StratosfearPlanets.attachAll(els.orbit, BY_ID);
      if (window.StratosfearPlanets.hasWebGL) webglOk = window.StratosfearPlanets.hasWebGL();
      if (!webglOk) renderOrbit(false);
    });
  }

  function renderOrbit(tryGL) {
    if (window.StratosfearPlanets) window.StratosfearPlanets.clear();
    const list = filteredRecords();
    els.orbit.replaceChildren();
    const empty = list.length === 0;
    if (els.noResults) els.noResults.hidden = !empty;
    els.orbit.hidden = empty;
    const gl = tryGL !== false && useWebGL();
    for (const rec of list) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "planet" + (rec.rings ? " has-rings" : "");
      btn.style.setProperty("--x", rec.x);
      btn.style.setProperty("--y", rec.y);
      btn.style.setProperty("--size", rec.size);
      btn.style.setProperty("--delay", rec.delay);
      btn.dataset.id = rec.id;
      btn.setAttribute("aria-label", `${rec.artist} — ${rec.title}, ${POUND.format(rec.price)}, example item`);

      const vis = document.createElement("span");
      vis.className = "planet-vis";
      if (gl) {
        const canvas = document.createElement("canvas");
        canvas.className = "planet-canvas";
        canvas.setAttribute("aria-hidden", "true");
        vis.appendChild(canvas);
      } else {
        vis.appendChild(cssPlanet(rec));
      }

      const meta = document.createElement("span");
      meta.className = "planet-meta";
      const a = document.createElement("span");
      a.className = "artist";
      a.textContent = rec.artist;
      const ti = document.createElement("span");
      ti.className = "title";
      ti.textContent = rec.title;
      const pr = document.createElement("span");
      pr.className = "price";
      pr.textContent = POUND.format(rec.price);
      meta.append(a, ti, pr);

      btn.append(vis, meta);
      btn.addEventListener("click", () => onPlanetClick(rec.id, btn));
      els.orbit.appendChild(btn);
    }
    if (gl) attachWebGL();
  }

  function refreshCatalog() {
    renderOrbit();
    if (!window.StratosfearPlanets && !forceNoWebGL && !listView) {
      loadPlanets((ok) => {
        if (ok) renderOrbit(true);
      });
    }
  }

  function onPlanetClick(id, btn) {
    btn.classList.add("is-spinning");
    const wait = reduced ? 0 : 280;
    setTimeout(() => {
      btn.classList.remove("is-spinning");
      openRecord(id, btn);
    }, wait);
  }

  function flyTo(genre) {
    if (genre === currentGenre && els.orbit.childElementCount && !searchQuery) {
      // still allow re-render after search clear
    }
    currentGenre = genre;
    document.querySelectorAll(".constellations button").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.genre === genre);
    });
    updateSkyLabel();
    if (reduced) {
      refreshCatalog();
      return;
    }
    els.orbit.classList.add("is-warping");
    starBoost = 4;
    clearTimeout(warpTimer);
    warpTimer = setTimeout(() => {
      refreshCatalog();
      requestAnimationFrame(() => {
        els.orbit.classList.remove("is-warping");
        starBoost = 1;
      });
    }, 420);
  }

  function updateSkyLabel() {
    let label = GENRE_LABEL[currentGenre] || "";
    if (searchQuery) {
      const n = filteredRecords().length;
      label = n ? `${n} match${n === 1 ? "" : "es"} for “${searchQuery}”` : "No matches in this sky";
    }
    els.skyLabel.textContent = label;
  }

  function fillTurntable(rec) {
    const cover = $("rp-cover");
    cover.replaceChildren();
    cover.appendChild(coverLayers(rec));
    cover.appendChild(grooves());
    const hole = document.createElement("span");
    hole.className = "hole";
    cover.appendChild(hole);
  }

  function openRecord(id, fromBtn) {
    const rec = BY_ID[id];
    if (!rec) return;
    openRecordId = id;
    fillTurntable(rec);
    $("rp-artist").textContent = rec.artist;
    $("rp-title").textContent = rec.title;
    $("rp-meta").textContent = `${rec.genre === "Prog" ? "Prog / Krautrock" : rec.genre} · ${rec.cat}`;
    $("rp-grade").textContent = `Graded: ${rec.grade}`;
    $("rp-price").textContent = POUND.format(rec.price);
    $("rp-blurb").textContent = rec.blurb;
    const inCart = cart.includes(id);
    els.addCargo.textContent = inCart ? "In the cargo hold" : "Add to cargo";
    els.addCargo.disabled = inCart;
    els.turntable.classList.remove("is-playing");

    const playNeedle = () => {
      showOverlay(els.recordPanel);
      if (!reduced) {
        requestAnimationFrame(() => els.turntable.classList.add("is-playing"));
      }
    };

    if (reduced || !fromBtn) {
      playNeedle();
      return;
    }
    const vis = fromBtn.querySelector(".planet-vis");
    if (!vis) { playNeedle(); return; }
    const src = vis.getBoundingClientRect();
    showOverlay(els.recordPanel);
    const dest = $("rp-cover").getBoundingClientRect();
    if (!dest.width) { playNeedle(); return; }
    const ghost = vis.cloneNode(true);
    ghost.className = "planet-vis planet-fly";
    ghost.style.left = src.left + "px";
    ghost.style.top = src.top + "px";
    ghost.style.width = src.width + "px";
    ghost.style.height = src.height + "px";
    document.body.appendChild(ghost);
    // Force layout then fly toward the platter
    ghost.getBoundingClientRect();
    ghost.style.left = dest.left + "px";
    ghost.style.top = dest.top + "px";
    ghost.style.width = dest.width + "px";
    ghost.style.height = dest.height + "px";
    let flown = false;
    const finish = () => {
      if (flown) return;
      flown = true;
      ghost.remove();
      if (!reduced) els.turntable.classList.add("is-playing");
    };
    ghost.addEventListener("transitionend", finish, { once: true });
    setTimeout(finish, 800);
  }

  /* ---------- Cargo ---------- */
  function addRecordToCargo(id) {
    if (!id || !BY_ID[id] || cart.includes(id)) return false;
    cart.push(id);
    updateCargo();
    if (openRecordId === id) {
      els.addCargo.textContent = "In the cargo hold";
      els.addCargo.disabled = true;
    }
    return true;
  }

  function addToCargo() {
    addRecordToCargo(openRecordId);
  }

  function removeFromCargo(id) {
    cart = cart.filter((x) => x !== id);
    updateCargo();
    if (openRecordId === id) {
      els.addCargo.textContent = "Add to cargo";
      els.addCargo.disabled = false;
    }
  }

  function updateCargo() {
    saveCart();
    els.cargoCount.textContent = String(cart.length);
    els.cargoList.replaceChildren();
    const empty = cart.length === 0;
    els.cargoEmpty.hidden = !empty;
    els.cargoFooter.hidden = empty;
    let total = 0;
    for (const id of cart) {
      const rec = BY_ID[id];
      total += rec.price;
      const li = document.createElement("li");
      const thumb = document.createElement("div");
      thumb.className = "cargo-thumb";
      thumb.appendChild(coverLayers(rec));
      const info = document.createElement("div");
      info.className = "cargo-item-title";
      const strong = document.createElement("strong");
      strong.textContent = rec.title;
      const span = document.createElement("span");
      span.textContent = rec.artist;
      info.append(strong, span);
      const price = document.createElement("div");
      price.className = "cargo-item-price";
      price.textContent = POUND.format(rec.price);
      const rm = document.createElement("button");
      rm.type = "button";
      rm.className = "remove-item";
      rm.textContent = "Remove from cargo";
      rm.addEventListener("click", () => removeFromCargo(id));
      li.append(thumb, info, price, rm);
      els.cargoList.appendChild(li);
    }
    els.cargoTotal.textContent = POUND.format(total);
    syncDeckHoldBadge();
  }

  /**
   * Dock & checkout stays off in this prototype.
   * When paymentLink is later set on every cargo item, it will open those links.
   */
  function dockAndCheckout() {
    if (cart.length === 0) {
      showNotice("Cargo hold is empty.");
      return;
    }
    const items = cart.map((id) => BY_ID[id]);
    const missing = items.filter((r) => !r.paymentLink);
    if (missing.length) {
      showNotice("Prototype - checkout coming soon");
      return;
    }
    const unique = [...new Set(items.map((r) => r.paymentLink))];
    if (unique.length === 1) {
      window.open(unique[0], "_blank", "noopener,noreferrer");
      return;
    }
    showNotice("Checkout each item separately:", items);
  }

  /* ---------- Overlays / focus trap ---------- */
  function focusables(root) {
    return [...root.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
      .filter((el) => !el.disabled && el.offsetParent !== null || el === els.backdrop);
  }

  function trapKey(e) {
    if (e.key !== "Tab") return;
    const open = !els.recordPanel.hidden ? els.recordPanel
      : !els.cargoPanel.hidden ? els.cargoPanel
      : !els.notice.hidden ? els.notice
      : swipeOpen ? els.swipe
      : null;
    if (!open) return;
    const list = [...open.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
      .filter((el) => !el.disabled && !el.closest("[hidden]"));
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function showOverlay(panel) {
    lastFocus = document.activeElement;
    els.backdrop.hidden = false;
    panel.hidden = false;
    if (swipeOpen && els.swipe) {
      els.swipe.setAttribute("aria-hidden", "true");
      if ("inert" in els.swipe) els.swipe.inert = true;
    }
    const closeBtn = panel.querySelector(".drawer-close, #notice-ok");
    if (closeBtn) closeBtn.focus();
  }

  function hideOverlays() {
    const wasOpen = !els.recordPanel.hidden || !els.cargoPanel.hidden || !els.notice.hidden;
    els.recordPanel.hidden = true;
    els.cargoPanel.hidden = true;
    els.notice.hidden = true;
    els.backdrop.hidden = true;
    els.noticeLinks.hidden = true;
    els.noticeLinks.replaceChildren();
    els.turntable.classList.remove("is-playing");
    document.querySelectorAll(".planet-fly").forEach((n) => n.remove());
    if (swipeOpen && els.swipe) {
      els.swipe.removeAttribute("aria-hidden");
      if ("inert" in els.swipe) els.swipe.inert = false;
    }
    if (wasOpen && lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
  }

  function openCargo() {
    updateCargo();
    els.recordPanel.hidden = true;
    els.turntable.classList.remove("is-playing");
    showOverlay(els.cargoPanel);
  }

  function showNotice(text, itemsWithLinks) {
    els.noticeText.textContent = text;
    els.noticeLinks.replaceChildren();
    if (itemsWithLinks && itemsWithLinks.length) {
      itemsWithLinks.forEach((rec) => {
        const a = document.createElement("a");
        a.href = rec.paymentLink;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = `${rec.artist} — ${rec.title} (${POUND.format(rec.price)})`;
        els.noticeLinks.appendChild(a);
      });
      els.noticeLinks.hidden = false;
    } else {
      els.noticeLinks.hidden = true;
    }
    els.recordPanel.hidden = true;
    els.cargoPanel.hidden = true;
    showOverlay(els.notice);
  }

  /* ---------- Launch (causeway flight) ---------- */
  function revealShop() {
    els.gate.hidden = true;
    els.gate.style.opacity = "";
    els.cosmos.hidden = false;
    els.cosmos.classList.add("is-arriving", "is-here");
    starBoost = 1;
    refreshCatalog();
    if (els.shopTitle) els.shopTitle.focus({ preventScroll: true });
  }

  function fadeGateThenShop() {
    const t0 = performance.now();
    function step(now) {
      const k = Math.min(1, (now - t0) / 420);
      els.gate.style.opacity = String(1 - k);
      if (k < 1) requestAnimationFrame(step);
      else revealShop();
    }
    requestAnimationFrame(step);
  }

  function landFromFlight() {
    els.warp.classList.add("is-leaving");
    window.setTimeout(() => {
      els.warp.classList.remove("is-on", "is-leaving");
      els.warp.hidden = true;
      document.body.classList.remove("is-warp");
      currentFlight = null;
      revealShop();
    }, 520);
  }

  function beginFlight() {
    document.body.classList.add("is-warp");
    els.gate.hidden = true;
    els.warp.hidden = false;
    els.warp.classList.add("is-on");
    els.warp.classList.remove("is-leaving");
    if (els.warpCaught) els.warpCaught.textContent = "Glowing records caught: 0";
    starBoost = 8;
    loadPlanets(() => {});
    if (els.warpSkip) els.warpSkip.focus();
    let settled = false;
    currentFlight = window.StratosfearCauseway.start({
      root: els.warp,
      canvas: $("warp-canvas"),
      onCatch(n) {
        if (els.warpCaught) els.warpCaught.textContent = "Glowing records caught: " + n;
      },
      onDone() {
        if (settled) return;
        settled = true;
        landFromFlight();
      },
    });
  }

  function launch() {
    if (skipIntro) {
      revealShop();
      return;
    }
    if (reduced || !window.StratosfearCauseway) {
      fadeGateThenShop();
      return;
    }
    beginFlight();
  }

  /* ---------- Swipe deck ---------- */
  function stockGenres() {
    const seen = [];
    RECORDS.forEach((rec) => {
      if (rec.price < 10) return;
      if (!seen.includes(rec.genre)) seen.push(rec.genre);
    });
    return seen;
  }

  function fillChips(host, items, current, onPick) {
    host.replaceChildren();
    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.dataset.value = item.id;
      btn.textContent = item.label;
      btn.setAttribute("aria-pressed", item.id === current ? "true" : "false");
      btn.addEventListener("click", () => {
        onPick(item.id);
        const again = host.querySelector('[data-value="' + CSS.escape(item.id) + '"]');
        if (again) again.focus();
      });
      host.appendChild(btn);
    });
  }

  function renderSwipeChips() {
    const genres = [{ id: "any", label: "Any" }].concat(
      stockGenres().map((genre) => ({ id: genre, label: genreName(genre) }))
    );
    fillChips(els.genreChips, genres, chosenGenre, (id) => {
      chosenGenre = id;
      renderSwipeChips();
    });
    fillChips(
      els.priceChips,
      PRICE_BANDS.map((band) => ({ id: band.id, label: band.label })),
      chosenBand,
      (id) => {
        chosenBand = id;
        renderSwipeChips();
      }
    );
  }

  function announceDeck(text) {
    if (!els.deckLive) return;
    els.deckLive.textContent = "";
    requestAnimationFrame(() => {
      els.deckLive.textContent = text;
    });
  }

  function showSwipeSetup() {
    els.swipeSetup.hidden = false;
    els.swipeDeck.hidden = true;
    els.swipeEnd.hidden = true;
    deckBusy = false;
    deckDrag = null;
    renderSwipeChips();
  }

  function showSwipeEnd(empty) {
    els.swipeSetup.hidden = true;
    els.swipeDeck.hidden = true;
    els.swipeEnd.hidden = false;
    els.swipeEndCopy.textContent = empty
      ? "Nothing in that corner of the sky. Try another genre or price."
      : "You've seen every record for this choice. Change genre or price, or look in the cargo hold.";
    els.swipeRetune.focus();
  }

  function openSwipe(from) {
    swipeReturn = from || document.activeElement;
    swipeOpen = true;
    els.swipe.hidden = false;
    document.body.classList.add("is-swipe");
    els.cosmos.setAttribute("aria-hidden", "true");
    if ("inert" in els.cosmos) els.cosmos.inert = true;
    showSwipeSetup();
    els.swipeClose.focus();
  }

  function closeSwipe() {
    if (!swipeOpen) return;
    swipeOpen = false;
    deckBusy = false;
    deckDrag = null;
    els.swipe.hidden = true;
    document.body.classList.remove("is-swipe");
    els.cosmos.removeAttribute("aria-hidden");
    if ("inert" in els.cosmos) els.cosmos.inert = false;
    if (swipeReturn && typeof swipeReturn.focus === "function") swipeReturn.focus();
  }

  function deckCover(rec) {
    const wrap = document.createElement("div");
    wrap.className = "deck-cover";
    wrap.setAttribute("aria-hidden", "true");
    wrap.appendChild(coverLayers(rec));
    wrap.appendChild(grooves());
    const hole = document.createElement("span");
    hole.className = "hole";
    wrap.appendChild(hole);
    return wrap;
  }

  function syncDeckHoldBadge() {
    if (!els.deckStack) return;
    const card = els.deckStack.querySelector(".is-top");
    if (!card) return;
    const badge = card.querySelector(".in-hold");
    if (!badge) return;
    badge.hidden = !cart.includes(card.dataset.id);
  }

  function thresholdFor(card) {
    return Math.min(120, Math.max(72, card.offsetWidth * 0.28));
  }

  function paintDrag(card, dx, dy) {
    const rot = dx / 16;
    card.style.transition = "none";
    card.style.transform = "translate3d(" + dx + "px, " + dy + "px, 0) rotate(" + rot + "deg)";
    const t = Math.max(-1, Math.min(1, dx / thresholdFor(card)));
    card.style.opacity = String(1 - Math.abs(t) * 0.2);
    const skip = card.querySelector(".stamp-skip");
    const cargo = card.querySelector(".stamp-cargo");
    if (skip) skip.style.opacity = String(Math.max(0, -t));
    if (cargo) cargo.style.opacity = String(Math.max(0, t));
  }

  function snapCard(card) {
    card.style.transition = "transform 220ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 220ms ease";
    card.style.transform = "";
    card.style.opacity = "";
    const skip = card.querySelector(".stamp-skip");
    const cargo = card.querySelector(".stamp-cargo");
    if (skip) skip.style.opacity = "0";
    if (cargo) cargo.style.opacity = "0";
  }

  function advanceDeck() {
    deckPos += 1;
    deckBusy = false;
    deckDrag = null;
    if (deckPos >= deckIds.length) showSwipeEnd(false);
    else renderDeck();
  }

  function commitCard(card, dir, rec) {
    if (deckBusy || !rec) return;
    deckBusy = true;
    const token = ++commitToken;
    if (dir === "right") {
      if (cart.includes(rec.id)) announceDeck("Already in the cargo hold. " + rec.title);
      else if (addRecordToCargo(rec.id)) announceDeck("Added " + rec.title + " to the cargo hold");
    } else {
      announceDeck("Skipped " + rec.title);
    }
    const motionOff = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = () => {
      if (token !== commitToken) return;
      commitToken += 1;
      advanceDeck();
    };
    if (motionOff) {
      finish();
      return;
    }
    const sign = dir === "right" ? 1 : -1;
    card.style.transition = "transform 280ms ease, opacity 280ms ease";
    card.style.transform = "translate3d(" + (sign * (window.innerWidth + 48)) + "px, 36px, 0) rotate(" + (sign * 16) + "deg)";
    card.style.opacity = "0";
    card.addEventListener("transitionend", finish, { once: true });
    window.setTimeout(finish, 360);
  }

  function bindTopCard(card, rec) {
    card.addEventListener("pointerdown", (e) => {
      if (deckBusy) return;
      if (e.button != null && e.button !== 0) return;
      deckDrag = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        dx: 0,
        dy: 0,
        moved: false,
      };
      try { card.setPointerCapture(e.pointerId); } catch (_) {}
    });
    card.addEventListener("pointermove", (e) => {
      if (!deckDrag || e.pointerId !== deckDrag.id || deckBusy) return;
      deckDrag.dx = e.clientX - deckDrag.x;
      deckDrag.dy = e.clientY - deckDrag.y;
      if (Math.hypot(deckDrag.dx, deckDrag.dy) > 12) deckDrag.moved = true;
      paintDrag(card, deckDrag.dx, deckDrag.dy);
    });
    const endPointer = (e) => {
      if (!deckDrag || e.pointerId !== deckDrag.id) return;
      const dx = deckDrag.dx;
      const moved = deckDrag.moved;
      deckDrag = null;
      if (deckBusy) return;
      if (!moved) {
        snapCard(card);
        openRecord(rec.id);
        return;
      }
      const limit = thresholdFor(card);
      if (dx >= limit) commitCard(card, "right", rec);
      else if (dx <= -limit) commitCard(card, "left", rec);
      else snapCard(card);
    };
    card.addEventListener("pointerup", endPointer);
    card.addEventListener("pointercancel", endPointer);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openRecord(rec.id);
      }
    });
  }

  function renderDeck() {
    const left = deckIds.length - deckPos;
    const band = bandById(chosenBand);
    els.deckSummary.textContent = genreName(chosenGenre) + " · " + band.label + " · " + left + " left";
    els.deckStack.replaceChildren();
    deckIds.slice(deckPos, deckPos + 3).forEach((id, index) => {
      const rec = BY_ID[id];
      const card = document.createElement("article");
      card.className = "deck-card" + (index === 0 ? " is-top" : index === 1 ? " is-back1" : " is-back2");
      card.dataset.id = id;
      card.tabIndex = index === 0 ? 0 : -1;
      const prettyGenre = genreName(rec.genre);
      card.setAttribute(
        "aria-label",
        rec.artist + ", " + rec.title + ". " + prettyGenre + ". Condition " + rec.grade + ". " +
        POUND.format(rec.price) + ". Example item. Swipe left to skip, right to add to cargo. Press enter for details."
      );

      const skipStamp = document.createElement("span");
      skipStamp.className = "stamp stamp-skip";
      skipStamp.setAttribute("aria-hidden", "true");
      skipStamp.textContent = "Skip";
      const cargoStamp = document.createElement("span");
      cargoStamp.className = "stamp stamp-cargo";
      cargoStamp.setAttribute("aria-hidden", "true");
      cargoStamp.textContent = "To cargo";

      const artist = document.createElement("p");
      artist.className = "deck-artist";
      artist.textContent = rec.artist;
      const title = document.createElement("h3");
      title.className = "deck-title";
      title.textContent = rec.title;
      const meta = document.createElement("p");
      meta.className = "deck-meta";
      meta.textContent = prettyGenre + " · Condition " + rec.grade;
      const price = document.createElement("p");
      price.className = "deck-price";
      price.textContent = POUND.format(rec.price);
      const held = document.createElement("p");
      held.className = "in-hold";
      held.textContent = "In the cargo hold";
      held.hidden = !cart.includes(rec.id);

      const badge = document.createElement("p");
      badge.className = "badge";
      badge.textContent = "Example stock — prototype";

      card.append(skipStamp, cargoStamp, deckCover(rec), badge, artist, title, meta, price, held);
      if (index === 0) bindTopCard(card, rec);
      els.deckStack.appendChild(card);
    });
    const top = els.deckStack.querySelector(".is-top");
    if (top) top.focus({ preventScroll: true });
  }

  function startDeck() {
    const band = bandById(chosenBand);
    deckIds = RECORDS.filter((rec) => {
      if (rec.price < 10) return false;
      if (chosenGenre !== "any" && rec.genre !== chosenGenre) return false;
      return band.match(rec.price);
    }).map((rec) => rec.id);
    deckPos = 0;
    deckBusy = false;
    deckDrag = null;
    if (!deckIds.length) {
      showSwipeEnd(true);
      return;
    }
    els.swipeSetup.hidden = true;
    els.swipeEnd.hidden = true;
    els.swipeDeck.hidden = false;
    renderDeck();
  }

  function topDeckCard() {
    return els.deckStack ? els.deckStack.querySelector(".is-top") : null;
  }

  function currentDeckRecord() {
    const id = deckIds[deckPos];
    return id ? BY_ID[id] : null;
  }

  function pressDeck(dir) {
    const rec = currentDeckRecord();
    const card = topDeckCard();
    if (!rec || !card || deckBusy || els.swipeDeck.hidden) return;
    commitCard(card, dir, rec);
  }

  function setListView(on) {
    listView = on;
    els.cosmos.classList.toggle("is-list", on);
    els.viewToggle.setAttribute("aria-pressed", on ? "true" : "false");
    els.viewToggle.textContent = on ? "Browse as sky" : "Browse as list";
    if (window.StratosfearPlanets) window.StratosfearPlanets.clear();
    refreshCatalog();
  }

  /* ---------- Wire up ---------- */
  els.launch.addEventListener("click", launch);
  if (els.warpSkip) {
    els.warpSkip.addEventListener("click", () => {
      if (currentFlight) currentFlight.stop();
    });
  }
  const swipeNav = $("swipe-nav");
  const swipeOpenBtn = $("swipe-open");
  if (swipeNav) swipeNav.addEventListener("click", () => openSwipe(swipeNav));
  if (swipeOpenBtn) swipeOpenBtn.addEventListener("click", () => openSwipe(swipeOpenBtn));
  if (els.swipeClose) els.swipeClose.addEventListener("click", closeSwipe);
  if (els.swipeGo) els.swipeGo.addEventListener("click", startDeck);
  if (els.swipeRetune) {
    els.swipeRetune.addEventListener("click", () => {
      showSwipeSetup();
      const first = els.genreChips.querySelector("button");
      if (first) first.focus();
    });
  }
  if (els.swipeToCargo) els.swipeToCargo.addEventListener("click", openCargo);
  if (els.deckSkip) els.deckSkip.addEventListener("click", () => pressDeck("left"));
  if (els.deckTake) els.deckTake.addEventListener("click", () => pressDeck("right"));
  els.soundBtn.addEventListener("click", toggleSound);
  els.cargoToggle.addEventListener("click", openCargo);
  els.addCargo.addEventListener("click", addToCargo);
  els.dock.addEventListener("click", dockAndCheckout);
  els.backdrop.addEventListener("click", hideOverlays);
  els.noticeOk.addEventListener("click", hideOverlays);
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", hideOverlays);
  });
  document.querySelector(".constellations").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-genre]");
    if (btn) flyTo(btn.dataset.genre);
  });
  els.viewToggle.addEventListener("click", () => setListView(!listView));
  let searchTimer = 0;
  els.search.addEventListener("input", () => {
    searchQuery = els.search.value.trim().toLowerCase();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      updateSkyLabel();
      refreshCatalog();
    }, 80);
  });
  document.addEventListener("keydown", (e) => {
    const overlayOpen = !els.recordPanel.hidden || !els.cargoPanel.hidden || !els.notice.hidden;
    if (e.key === "Escape") {
      if (overlayOpen) hideOverlays();
      else if (swipeOpen) closeSwipe();
    }
    if (!els.warp.hidden && e.key === "Tab") {
      e.preventDefault();
      if (els.warpSkip) els.warpSkip.focus();
      return;
    }
    if (!overlayOpen && swipeOpen && !els.swipeDeck.hidden && !e.repeat &&
        (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        pressDeck(e.key === "ArrowLeft" ? "left" : "right");
      }
    }
    trapKey(e);
  });

  window.addEventListener("pointermove", (e) => setParallaxFromPoint(e.clientX, e.clientY), { passive: true });
  window.addEventListener("deviceorientation", (e) => {
    if (reduced || e.gamma == null || e.beta == null) return;
    parallax.tx = Math.max(-1, Math.min(1, e.gamma / 30));
    parallax.ty = Math.max(-1, Math.min(1, (e.beta - 45) / 40));
  }, { passive: true });

  window.addEventListener("resize", () => {
    placeStars();
  });

  placeStars();
  raf = requestAnimationFrame(tickStars);
  updateCargo();

  if (skipIntro) revealShop();
})();
