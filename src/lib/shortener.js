import { genCode, nowISO } from "./utils.js";
import * as db from "./storage.js";

export function baseUrl() {
  // If deployed under a path, base is current origin + pathname root.
  return window.location.origin + "/";
}

export function buildShortUrl(code) {
  return baseUrl() + code;
}

export function createShort(originalUrl, customCode = "") {
  let code = (customCode || genCode()).trim();
  if (!/^[A-Za-z0-9_-]{3,32}$/.test(code)) {
    throw new Error("Custom code must be 3–32 chars (letters, numbers, _ or -).");
  }
  if (db.getByCode(code)) throw new Error("Code already exists. Pick another.");
  const item = {
    code,
    originalUrl,
    createdAt: nowISO(),
    lastAccessed: null,
    clicks: 0,
    active: true
  };
  db.upsert(item);
  return { ...item, shortUrl: buildShortUrl(code) };
}

export function registerHit(code) {
  const item = db.getByCode(code);
  if (!item) return null;
  item.clicks += 1;
  item.lastAccessed = nowISO();
  db.upsert(item);
  return item;
}