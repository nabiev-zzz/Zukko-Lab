const fs = require("node:fs");
const path = require("node:path");
const { Resvg } = require("@resvg/resvg-js");

const root = process.cwd();
const render = (source, target, size) => {
  const svg = fs.readFileSync(path.join(root, source), "utf8");
  const png = new Resvg(svg, {
    fitTo: { mode: "width", value: size },
    background: "rgba(0,0,0,0)"
  }).render().asPng();
  fs.writeFileSync(path.join(root, target), png);
};

render("assets/zukkolab-icon.svg", "assets/icon.png", 1024);
render("assets/zukkolab-icon-foreground.svg", "assets/android-icon-foreground.png", 1024);
render("assets/zukkolab-icon-background.svg", "assets/android-icon-background.png", 1024);
render("assets/zukkolab-icon-monochrome.svg", "assets/android-icon-monochrome.png", 1024);
render("assets/zukkolab-icon-foreground.svg", "assets/splash-icon.png", 1024);
render("assets/zukkolab-icon.svg", "assets/favicon.png", 256);
console.log("Rendered ZukkoLab 1.1.17 icon, adaptive icon, splash and favicon.");
