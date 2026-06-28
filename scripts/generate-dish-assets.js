const fs = require("fs");
const nodePath = require("path");

const outDir = nodePath.join(__dirname, "..", "assets");

const dishes = [
  ["hongshao-paigu", "pork", ["#8f3e24", "#c45a2c", "#f0c07b"], ["rib", "rib", "sauce", "scallion"]],
  ["lajiao-chaorou", "pork", ["#7c3b2c", "#d45b36", "#4f9b55"], ["meat", "pepper", "pepper", "chili"]],
  ["qingjiao-niurousi", "beef", ["#71311f", "#9d4a2d", "#469950"], ["strip", "strip", "pepper", "pepper"]],
  ["fanqie-tudou-niunan", "stew", ["#8c3c24", "#d74a35", "#d8b65d"], ["beef", "tomato", "potato", "soup"]],
  ["maodou-shaoji", "chicken", ["#9d5a2c", "#c8793d", "#6ba54f"], ["chicken", "edamame", "edamame", "sauce"]],
  ["dapanji", "chicken", ["#8c4c25", "#c16834", "#d6b35f"], ["chicken", "potato", "pepper", "chili"]],
  ["jichi-jizhua-bao", "chicken", ["#9d5a36", "#c57948", "#7d3f2f"], ["wing", "wing", "claw", "sauce"]],
  ["youcu-baodan", "egg", ["#f1b53f", "#d86136", "#f7d77d"], ["egg", "egg", "vinegar", "scallion"]],
  ["lajiao-chao-jidan", "egg", ["#f0b340", "#4d9b4e", "#d94e34"], ["egg", "pepper", "pepper", "chili"]],
  ["fanqie-chaodan", "egg", ["#f0b340", "#db4a34", "#f7d77d"], ["egg", "tomato", "tomato", "scallion"]],
  ["jiuhuang-chaodan", "egg", ["#f0b340", "#e7d56e", "#7aab50"], ["egg", "chive", "chive", "egg"]],
  ["qingzheng-pangxie", "crab", ["#db6b32", "#f0b079", "#ffffff"], ["crab", "ginger", "steam", "steam"]],
  ["xiangla-pangxie", "crab", ["#cc4a2f", "#e87534", "#8b2b22"], ["crab", "chili", "chili", "pepper"]],
  ["baizhuo-daxia", "shrimp", ["#e77c55", "#f2a078", "#f8d0b5"], ["shrimp", "shrimp", "ginger", "steam"]],
  ["hongshao-daxia", "shrimp", ["#d6512f", "#a73a25", "#f09755"], ["shrimp", "shrimp", "sauce", "scallion"]],
  ["ningmeng-xia", "shrimp", ["#e77c55", "#f4d85c", "#8dbb5d"], ["shrimp", "lemon", "lemon", "leaf"]],
  ["lachao-huage", "clam", ["#d18a55", "#ead0a3", "#cf4d35"], ["clam", "clam", "chili", "scallion"]],
  ["jiaobai-chaorou", "veg", ["#d9e6be", "#78a25a", "#9a5133"], ["bamboo", "bamboo", "meat", "pepper"]],
  ["dun-doujiao", "veg", ["#5b9b4a", "#7eb460", "#ba7740"], ["bean", "bean", "sauce", "garlic"]],
  ["chao-baocai", "veg", ["#90c56f", "#5eaa62", "#e5f0c5"], ["cabbage", "cabbage", "garlic", "pepper"]],
  ["qingchao-xiancai", "veg", ["#6aab5c", "#a34d76", "#e9c8d3"], ["leaf", "leaf", "leaf", "garlic"]],
  ["supai-huanggua", "veg", ["#6daa56", "#9fd26e", "#e5f5c6"], ["cucumber", "cucumber", "garlic", "chili"]],
  ["qingchao-sigua", "veg", ["#97c86f", "#d7e78d", "#6ea454"], ["loofah", "loofah", "garlic", "leaf"]],
  ["muer-qingsun", "veg", ["#2e2926", "#86bf74", "#cbe6a4"], ["fungus", "lettuce", "lettuce", "garlic"]],
  ["fanqie-dantang", "soup", ["#d94a34", "#f4b747", "#f3d98d"], ["soup", "tomato", "eggdrop", "scallion"]]
];

function ellipse(x, y, rx, ry, fill, rotate = 0, opacity = 1) {
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" opacity="${opacity}" transform="rotate(${rotate} ${x} ${y})"/>`;
}

function rect(x, y, w, h, fill, rotate = 0, rx = 8) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" transform="rotate(${rotate} ${x + w / 2} ${y + h / 2})"/>`;
}

function svgPath(d, fill, stroke = "none", width = 0) {
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function ingredient(type, i, colors) {
  const c = colors[i % colors.length];
  const x = [50, 74, 43, 83][i] || 60;
  const y = [59, 71, 77, 51][i] || 66;
  switch (type) {
    case "rib":
      return rect(x - 14, y - 7, 32, 14, c, i ? -18 : 15, 7) + ellipse(x - 9, y, 5, 4, "#f4d5a4") + ellipse(x + 11, y, 5, 4, "#f4d5a4");
    case "meat":
    case "beef":
    case "chicken":
      return rect(x - 12, y - 8, 30, 17, c, i ? -24 : 18, 8);
    case "strip":
      return rect(x - 17, y - 4, 38, 8, c, i ? -22 : 16, 4);
    case "pepper":
    case "chili":
      return rect(x - 16, y - 3, 34, 7, i % 2 ? "#4f9b55" : "#d94e34", i ? -31 : 24, 4);
    case "tomato":
      return ellipse(x, y, 13, 10, "#d94a34", i * 13);
    case "potato":
      return rect(x - 10, y - 9, 23, 18, "#d8b65d", i * 18, 6);
    case "edamame":
      return ellipse(x, y, 8, 6, "#69a74f") + ellipse(x + 8, y - 3, 5, 4, "#8bc86a");
    case "wing":
      return svgPath(`M${x - 18} ${y + 2} C${x - 5} ${y - 15},${x + 21} ${y - 14},${x + 16} ${y + 8} C${x + 8} ${y + 15},${x - 7} ${y + 14},${x - 18} ${y + 2}Z`, c);
    case "claw":
      return svgPath(`M${x - 14} ${y + 12} C${x - 6} ${y - 10},${x + 9} ${y - 10},${x + 13} ${y + 9} M${x - 2} ${y + 4} l-10 12 M${x + 3} ${y + 4} l0 14 M${x + 8} ${y + 3} l10 11`, "none", c, 5);
    case "egg":
      return ellipse(x, y, 16, 11, "#f0b340", i * 22) + ellipse(x + 3, y - 1, 7, 5, "#f7d77d", i * 12);
    case "vinegar":
    case "sauce":
      return ellipse(x, y, 28, 13, c, i * 8, 0.35);
    case "chive":
      return rect(x - 20, y - 2, 40, 5, "#e4d466", i ? -17 : 14, 3);
    case "crab":
      return ellipse(64, 64, 24, 18, c) + svgPath("M42 63 l-18 -12 M43 72 l-20 8 M86 63 l18 -12 M85 72 l20 8", "none", c, 5) + ellipse(52, 54, 5, 4, "#fff") + ellipse(76, 54, 5, 4, "#fff");
    case "shrimp":
      return svgPath(`M${x - 22} ${y + 2} C${x - 12} ${y - 16},${x + 16} ${y - 13},${x + 20} ${y + 5} C${x + 9} ${y + 19},${x - 11} ${y + 17},${x - 22} ${y + 2}Z`, c) + svgPath(`M${x + 18} ${y + 4} l13 -8 M${x - 4} ${y - 7} l-2 15`, "none", "#fff1dd", 3);
    case "lemon":
      return ellipse(x, y, 12, 8, "#f4d85c", i * 24) + svgPath(`M${x - 8} ${y} h16`, "none", "#fff8a4", 2);
    case "clam":
      return svgPath(`M${x - 17} ${y + 8} C${x - 9} ${y - 12},${x + 10} ${y - 12},${x + 18} ${y + 8}Z`, c, "#9a6a48", 2) + svgPath(`M${x - 10} ${y + 4} C${x - 5} ${y - 5},${x + 5} ${y - 5},${x + 10} ${y + 4}`, "none", "#9a6a48", 2);
    case "bamboo":
    case "loofah":
    case "lettuce":
      return rect(x - 17, y - 5, 38, 10, c, i ? -25 : 20, 5);
    case "bean":
      return svgPath(`M${x - 22} ${y} C${x - 5} ${y - 12},${x + 12} ${y - 5},${x + 23} ${y + 5}`, "none", c, 7);
    case "cabbage":
    case "leaf":
      return ellipse(x, y, 18, 9, c, i ? -31 : 24);
    case "cucumber":
      return rect(x - 18, y - 6, 38, 12, "#77b95c", i ? -20 : 16, 6) + ellipse(x - 5, y, 2, 2, "#dff2b4") + ellipse(x + 7, y - 1, 2, 2, "#dff2b4");
    case "fungus":
      return ellipse(x, y, 12, 9, "#2e2926", i * 12) + ellipse(x + 6, y + 3, 8, 6, "#1d1a18");
    case "soup":
      return ellipse(64, 66, 34, 20, "#eecb88", 0, 0.72);
    case "eggdrop":
      return svgPath(`M${x - 18} ${y} C${x - 5} ${y - 8},${x + 6} ${y + 7},${x + 18} ${y - 2}`, "none", "#f6d46e", 7);
    case "ginger":
    case "garlic":
    case "scallion":
    case "leaf":
    default:
      return rect(x - 14, y - 2, 30, 5, "#6fa856", i * 31, 3);
  }
}

function svgFor([id, family, colors, parts]) {
  const bg = family === "soup" ? "#fff2d8" : family === "seafood" ? "#f2f7f4" : "#fff7eb";
  const rim = family === "seafood" ? "#d8ebe4" : "#f2dfc0";
  const art = parts.map((part, i) => ingredient(part, i, colors)).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${bg}"/>
      <stop offset="1" stop-color="#fffdf7"/>
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="20" fill="url(#g)"/>
  <ellipse cx="64" cy="70" rx="44" ry="33" fill="#ffffff"/>
  <ellipse cx="64" cy="70" rx="39" ry="27" fill="${rim}"/>
  <ellipse cx="64" cy="67" rx="36" ry="24" fill="#fff8ed"/>
  ${art}
  <path d="M31 95 C48 105,82 106,99 95" fill="none" stroke="#ead7ba" stroke-width="4" stroke-linecap="round"/>
</svg>
`;
}

for (const dish of dishes) {
  fs.writeFileSync(nodePath.join(outDir, `${dish[0]}.svg`), svgFor(dish));
}

console.log(`Generated ${dishes.length} dish assets.`);
