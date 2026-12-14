// Link checker
// It only looks at the text of the link, no internet request is made.

const shortenerList = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "cutt.ly", "is.gd", "ow.ly", "rb.gy"];
const badEndings = [".xyz", ".top", ".tk", ".click", ".loan", ".work", ".gq", ".ml", ".cf"];
const wordsInLink = ["login", "verify", "secure", "update", "account", "bank", "free", "gift", "password", "confirm", "wallet", "prize"];

// brand name and its real domain
const brands = [
  { name: "paypal", real: "paypal.com" },
  { name: "facebook", real: "facebook.com" },
  { name: "instagram", real: "instagram.com" },
  { name: "amazon", real: "amazon.com" },
  { name: "google", real: "google.com" },
  { name: "apple", real: "apple.com" },
  { name: "microsoft", real: "microsoft.com" }
];

export function checkLink(rawLink) {
  let score = 0;
  const reasons = [];

  const text = rawLink.trim();

  // if user forgot http, add it so URL() can read it
  let fixed = text;
  if (!/^https?:\/\//i.test(fixed)) {
    fixed = "http://" + fixed;
    reasons.push("The link has no https:// at the start.");
    score += 5;
  }

  let url;
  try {
    url = new URL(fixed);
  } catch (error) {
    return { valid: false };
  }

  const host = url.hostname.toLowerCase();
  const isIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(host);

  // 1. HTTPS
  if (url.protocol === "http:") {
    score += 20;
    reasons.push("It does not use HTTPS, so the connection is not encrypted.");
  }

  // 2. ip address instead of a name
  if (isIp) {
    score += 30;
    reasons.push("It uses an IP address instead of a normal website name.");
  }

  // 3. @ sign
  if (text.includes("@")) {
    score += 20;
    reasons.push("The link has an @ sign, which can hide the real website.");
  }

  // 4. very long link
  if (text.length > 75) {
    score += 10;
    reasons.push("The link is very long.");
  }

  // 5. too many subdomains
  const parts = host.split(".");
  if (parts.length > 4) {
    score += 15;
    reasons.push("It has too many sub-domains (" + parts.length + " parts).");
  }

  // 6. many dashes
  const dashes = host.split("-").length - 1;
  if (dashes >= 3) {
    score += 10;
    reasons.push("The domain name has many dashes.");
  }

  // 7. many numbers in the domain
  const digits = host.replace(/[^0-9]/g, "").length;
  if (digits >= 4 && !isIp) {
    score += 10;
    reasons.push("The domain name has many numbers in it.");
  }

  // 8. short links
  if (shortenerList.includes(host)) {
    score += 15;
    reasons.push("It is a shortened link, so we cannot see where it goes.");
  }

  // 9. strange endings
  for (let i = 0; i < badEndings.length; i++) {
    if (host.endsWith(badEndings[i])) {
      score += 15;
      reasons.push("The ending " + badEndings[i] + " is often used in spam websites.");
    }
  }

  // 10. punycode (fake letters)
  if (host.includes("xn--")) {
    score += 20;
    reasons.push("The domain uses special characters that can look like normal letters.");
  }

  // 11. words like login, verify...
  const foundWords = wordsInLink.filter((word) => text.toLowerCase().includes(word));
  if (foundWords.length > 0) {
    let extra = foundWords.length * 8;
    if (extra > 24) {
      extra = 24;
    }
    score += extra;
    reasons.push("The link has words that scammers like to use: " + foundWords.join(", ") + ".");
  }

  // 12. pretending to be a big brand
  for (let b = 0; b < brands.length; b++) {
    const isRealDomain = host === brands[b].real || host.endsWith("." + brands[b].real);
    if (host.includes(brands[b].name) && !isRealDomain) {
      score += 30;
      reasons.push("The name '" + brands[b].name + "' is in the link, but the website is not the real " + brands[b].real + ".");
      break;
    }
  }

  return { valid: true, score, reasons };
}
