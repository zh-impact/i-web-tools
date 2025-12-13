export function generateUUID() {
  return globalThis.crypto.randomUUID();
}

export function generateRandomString(length: number) {
  const byteLength = Math.ceil(length / 2);
  const bytes = new Uint8Array(byteLength);
  globalThis.crypto.getRandomValues(bytes);

  const hex = Array.from(bytes)
    .map((num) => num.toString(16).padStart(2, "0"))
    .join("");

  return hex.slice(0, length);
}
