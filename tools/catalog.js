/* Genera catalog.csv (feed prodotti per il catalogo Meta) dai PRODUCTS di app.js.
   Uso: node tools/catalog.js  — lo esegue anche GitHub Actions a ogni modifica di app.js.
   Ogni colore è un articolo; id = modello_indiceColore, uguale agli eventi del Meta Pixel. */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(root, "app.js"), "utf8");
const m = src.match(/var PRODUCTS = (\[[\s\S]*?\n\]);/);
if (!m) throw new Error("PRODUCTS non trovato in app.js");
const PRODUCTS = eval(m[1]);
const SITE = "https://ussess.com/";
const q = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
const cols = ["id", "item_group_id", "title", "description", "availability", "condition", "price", "sale_price", "link", "image_link", "additional_image_link", "brand", "color", "google_product_category"];
const rows = [cols.join(",")];
PRODUCTS.filter(p => !p.preview && p.price != null).forEach(p => {
  p.colors.forEach((v, ci) => {
    const title = p.name + (v.c ? " — " + v.c : "");
    const gal = (v.gallery || [v.img]).filter(s => s !== v.img).slice(0, 10).map(s => SITE + s).join(",");
    const desc = "Occhiali da sole USSESS " + p.name + (v.c ? ", colore " + v.c : "") +
      ". Ogni occhiale arriva con custodia morbida, panno per le lenti e packaging personalizzato. Made for all of USS.";
    const was = p.was && p.was > p.price;
    rows.push([
      p.id + "_" + ci, p.id, title, desc,
      v.stock > 0 ? "in stock" : "out of stock", "new",
      (was ? p.was : p.price).toFixed(2) + " EUR", was ? p.price.toFixed(2) + " EUR" : "",
      SITE + "product.html?id=" + encodeURIComponent(p.id) + "&c=" + ci,
      SITE + v.img, gal, "USSESS", v.c || "", "178"
    ].map(q).join(","));
  });
});
fs.writeFileSync(path.join(root, "catalog.csv"), rows.join("\n") + "\n");
console.log("catalog.csv: " + (rows.length - 1) + " articoli");
