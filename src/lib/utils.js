const URL_RE = /^(https?:\/\/)[^\s/$.?#].[^\s]*$/i;

export function isValidUrl(value) {
  try {
    if (!URL_RE.test(value)) return false;
    // new URL throws for invalid urls
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

export function nowISO() {
  return new Date().toISOString();
}

export function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const sec = Math.floor(diff/1000);
  const min = Math.floor(sec/60);
  const hr  = Math.floor(min/60);
  const day = Math.floor(hr/24);

  if (day > 0) return `${day}d ago`;
  if (hr > 0) return `${hr}h ago`;
  if (min > 0) return `${min}m ago`;
  return `${sec}s ago`;
}


const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
export function genCode(len = 7) {
  let out = "";
  const cryptoObj = (globalThis.crypto || globalThis.msCrypto);
  if (cryptoObj?.getRandomValues) {
    const arr = new Uint8Array(len);
    cryptoObj.getRandomValues(arr);
    for (let i=0; i<len; i++) out += alphabet[arr[i] % alphabet.length];
  } else {
    for (let i=0; i<len; i++) out += alphabet[Math.floor(Math.random()*alphabet.length)];
  }
  return out;
}