/** Public IndexNow key. The matching file is served at `/{INDEXNOW_KEY}.txt`. */
export const INDEXNOW_KEY = "a7c4e91b2f6d48a0b3e5c7d91f2a8b64";

export const INDEXNOW_HOST = "stratosfearrecords.com";

export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

export function indexNowKeyLocation(origin = `https://${INDEXNOW_HOST}`): string {
  return `${origin.replace(/\/$/, "")}/${INDEXNOW_KEY}.txt`;
}

export function indexNowPayload(urls: readonly string[], origin = `https://${INDEXNOW_HOST}`): {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
} {
  const host = new URL(origin).host;
  return {
    host,
    key: INDEXNOW_KEY,
    keyLocation: indexNowKeyLocation(origin),
    urlList: [...urls],
  };
}
