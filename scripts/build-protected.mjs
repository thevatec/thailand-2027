import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { randomBytes, pbkdf2Sync, createCipheriv, createDecipheriv } from "node:crypto";

const password = process.env.SITE_CODE;
if (!password || password.length < 6) {
  throw new Error("SITE_CODE muss gesetzt sein und mindestens sechs Zeichen enthalten.");
}

const html = readFileSync("_source/site-src/index.html", "utf8");
const css = readFileSync("_source/styles.css", "utf8");
const js = readFileSync("_source/app.js", "utf8");
const cssMarker = '<link rel="stylesheet" href="./styles.css">';
const jsMarker = '<script src="./app.js" defer></script>';

if (!html.includes(cssMarker) || !html.includes(jsMarker)) {
  throw new Error("Die HTML-Datei enthält nicht die erwarteten CSS-/JS-Referenzen.");
}

const safeCss = css.replace(/<\/style/gi, "<\\/style");
const safeJs = js.replace(/<\/script/gi, "<\\/script");
const protectedHtml = html
  .replace(cssMarker, "<style>\n" + safeCss + "\n</style>")
  .replace(jsMarker, "<script>\n" + safeJs + "\n</script>");

const salt = randomBytes(16);
const iv = randomBytes(12);
const iterations = 400000;
const key = pbkdf2Sync(password, salt, iterations, 32, "sha256");
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(protectedHtml, "utf8"), cipher.final()]);
const tag = cipher.getAuthTag();

const decipher = createDecipheriv("aes-256-gcm", key, iv);
decipher.setAuthTag(tag);
const verified = Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
if (verified !== protectedHtml) {
  throw new Error("Die verschlüsselten Daten konnten nicht verifiziert werden.");
}

writeFileSync("_site/protected.json", JSON.stringify({
  version: 1,
  algorithm: "AES-256-GCM",
  iterations,
  salt: salt.toString("base64"),
  iv: iv.toString("base64"),
  data: Buffer.concat([encrypted, tag]).toString("base64")
}));
copyFileSync("_source/gate.html", "_site/index.html");
console.log("Verschlüsselte Website erfolgreich erstellt. Öffentliche Dateien: index.html, protected.json.");
