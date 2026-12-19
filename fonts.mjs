import fs from "node:fs";
let css = "";
for (const family of [
  "plus-jakarta-sans",
  "fraunces",
  "bricolage-grotesque",
  "noto-sans-kr",
  "noto-sans-jp",
  "klee-one",
  "shippori-mincho",
  "ibm-plex-mono",
]) {
  const weights = {
    "klee-one": [400, 600],
    "shippori-mincho": [500, 600, 700, 800],
    "ibm-plex-mono": [400, 500, 600],
  }[family];
  const folder =
    "node_modules/@fontsource" + (weights ? "" : "-variable") + "/" + family;
  const license = fs
    .readdirSync(folder)
    .find((name) => name.startsWith("LICENSE"));
  if (license) {
    fs.mkdirSync("k/public/font-licenses", { recursive: true });
    fs.copyFileSync(
      folder + "/" + license,
      "k/public/font-licenses/" + family + ".txt",
    );
  }
  for (const file of weights ?? ["index"]) {
    css += fs
      .readFileSync(folder + "/" + file + ".css", "utf8")
      .replaceAll(" Variable'", "'")
      .replaceAll("url(./files/", "url(./" + folder + "/files/")
      .replace(/,\s*url\([^)]+\.woff\) format\('woff'\)/g, "");
  }
}
fs.writeFileSync("fonts.css", css);
