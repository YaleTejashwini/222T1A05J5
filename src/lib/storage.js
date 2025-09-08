const KEY = "affordmed.urlstore.v1";

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { items: [] };
    const data = JSON.parse(raw);
    if (!Array.isArray(data.items)) return { items: [] };
    return data;
  } catch {
    return { items: [] };
  }
}

function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function all() {
  return load().items;
}

export function upsert(item) {
  const data = load();
  const idx = data.items.findIndex(x => x.code === item.code);
  if (idx >= 0) data.items[idx] = item;
  else data.items.unshift(item);
  save(data);
}

export function remove(code) {
  const data = load();
  data.items = data.items.filter(x => x.code !== code);
  save(data);
}

export function clearAll() {
  save({ items: [] });
}

export function getByCode(code) {
  return load().items.find(x => x.code === code) || null;
}