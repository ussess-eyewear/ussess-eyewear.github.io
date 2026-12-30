/* Genera le pagine che servono a Google, dai dati di app.js e i18n.js:
   - products/<id>/index.html  una pagina vera per ogni modello online (stesso indirizzo che aveva su Shopify)
   - pagine di rinvio dai vecchi indirizzi Shopify (en/products, collections, pages, policies, password)
   - sitemap.xml
   Uso: node tools/seo.js — lo esegue anche GitHub Actions a ogni modifica del catalogo. Le cartelle in GEN sono ricreate da zero: non modificarle a mano. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), SITE = "https://ussess.com/";
const read = f => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => { const p = path.join(root, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* carica app.js e i18n.js con un browser finto: solo dati e testi in italiano */
const noop = () => {};
const el = new Proxy(function(){}, { get: (t, k) => k === Symbol.toPrimitive ? () => "" : k === "length" ? 0 : k === "forEach" ? noop : el, apply: () => el, set: () => true });
const ctx = { document: { readyState: "loading", addEventListener: noop, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], createElement: () => el, documentElement: {}, body: el, head: el },
  location: { search: "", pathname: "/", protocol: "file:", hash: "", href: "file:///" }, navigator: { languages: ["it"] },
  localStorage: { getItem: () => null, setItem: noop }, sessionStorage: { getItem: () => null }, console, setTimeout: noop, addEventListener: noop, matchMedia: () => ({ matches: false, addEventListener: noop }), URL, URLSearchParams };
ctx.window = ctx; vm.createContext(ctx);
["i18n.js", "app.js"].forEach(f => vm.runInContext(read(f), ctx, { filename: f }));
const T = ctx.T, PRODUCTS = ctx.PRODUCTS.filter(p => !p.preview && p.price != null), ids = PRODUCTS.map(p => p.id);
if (!PRODUCTS.length) throw new Error("Nessun prodotto trovato");

/* vecchi nomi Shopify -> modello di oggi (solo corrispondenze certe) */
const ALIAS = { "square-jewi": "jewi-square", "tron-25": "tron-26", "nouse-25": "nose-26", "nose-25": "nose-26", "tallin-volt": "tokyo", "tokyo-volt": "tokyo", "tokyo-25": "tokyo-26",
  "nice-tr-copia": "nice-fw", "oregon-mountains-wood-grains": "oregon-wood", "ow-square-miami": "square-miami", "london-glass": "london", "square-gotham": "gotham-square" };
const PAGES = { "collections/all": "", "collections/best-sellers": "", "collections/frontpage": "", "collections/2026": "", "collections/cyber-punk": "", "collections/futures": "", "pages/product": "", "pages/chi-siamo": "", "password": "",
  "pages/contact": "contatti.html", "policies/terms-of-service": "policy.html", "policies/refund-policy": "policy.html", "policies/shipping-policy": "policy.html", "policies/privacy-policy": "policy.html" };

const GEN = ["products", "en", "collections", "pages", "policies", "password"];
GEN.forEach(d => fs.rmSync(path.join(root, d), { recursive: true, force: true }));

const tpl = read("product.html");
PRODUCTS.forEach(p => {
  const url = SITE + "products/" + p.id + "/", v = p.colors[0], cols = p.colors.map(c => c.c).filter(Boolean);
  const key = "pd." + p.id, txt = T(key) === key ? "" : T(key), title = p.name + " — " + T("title.product") + " | USSESS";
  const desc = ("Occhiali da sole USSESS " + p.name + ". " + (txt ? txt.charAt(0).toUpperCase() + txt.slice(1) + " " : "") + "Lenti UV400. " + (cols.length > 1 ? cols.length + " colori. " : "") + ctx.eur(p.price) + ", spedizione gratuita in Italia.").replace(/\u00a0/g, " ");
  const imgs = []; p.colors.forEach(c => (c.gallery || [c.img]).forEach(s => { const u = SITE + s; if (imgs.indexOf(u) < 0) imgs.push(u); }));
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "ProductGroup", "@id": url + "#product", name: "USSESS " + p.name, description: desc, url, brand: { "@type": "Brand", name: "USSESS" }, productGroupID: p.id, variesBy: ["https://schema.org/color"],
      hasVariant: p.colors.map((c, i) => ({ "@type": "Product", sku: p.id + "_" + i, name: "USSESS " + p.name + (c.c ? " — " + c.c : ""), description: desc, color: c.c || undefined, image: (c.gallery || [c.img]).map(s => SITE + s),
        offers: { "@type": "Offer", url: url + (i ? "?c=" + i : ""), price: p.price.toFixed(2), priceCurrency: "EUR", itemCondition: "https://schema.org/NewCondition", availability: "https://schema.org/" + (c.stock > 0 ? "InStock" : "OutOfStock") } })) },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "USSESS", item: SITE }, { "@type": "ListItem", position: 2, name: p.name, item: url }] } ] };
  const head = '<link rel="canonical" href="' + url + '">\n<meta property="og:type" content="product">\n<meta property="og:site_name" content="USSESS">\n<meta property="og:title" content="' + esc(title) + '">\n<meta property="og:description" content="' + esc(desc) + '">\n<meta property="og:url" content="' + url + '">\n<meta property="og:image" content="' + esc(SITE + v.img) + '">\n' +
    '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, "\\u003c") + '</script>\n<script>window.PRODUCT_ID=' + JSON.stringify(p.id) + ';</script>\n';
  const body = '<div class="pd-left"><div class="pd-car"><div class="pd-track"><figure><img src="' + esc(v.img) + '" alt="' + esc("USSESS " + p.name + (v.c ? " — " + v.c : "")) + '"></figure></div></div></div>' +
    '<aside class="pd-info"><div class="pd-sticky"><a class="pd-crumb" href="index.html#shop">Shop</a><h1 class="pd-name">' + esc(p.name) + '</h1><div class="pd-price">' + ctx.eur(p.price) + '</div>' +
    '<p class="pd-desc">' + esc(txt || "Occhiali da sole USSESS " + p.name + ", lenti UV400.") + '</p>' + (cols.length ? '<p class="pd-desc">Colori: ' + esc(cols.join(", ")) + '</p>' : "") + ctx.specHTML(p.id) + '</div></aside>';
  let h = tpl;
  const rep = (a, b) => { if (h.indexOf(a) < 0) throw new Error("product.html: manca " + a); h = h.replace(a, () => b); };
  rep('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="/">');
  rep("<title>USSESS</title>", "<title>" + esc(title) + "</title>");
  rep('<meta name="description" content="USSESS Eyewear — occhiali da sole.">', '<meta name="description" content="' + esc(desc) + '">');
  rep("</head>", head + "</head>");
  rep('<main class="pd" id="pd"></main>', '<main class="pd" id="pd">' + body + '</main>');
  write("products/" + p.id + "/index.html", h);
});

/* rinvii: Google tratta il refresh a 0 secondi come uno spostamento definitivo */
let n = 0;
function go(from, to){ const u = SITE + to; n++;
  write(from + "/index.html", '<!doctype html><html lang="it"><head><meta charset="utf-8"><title>USSESS</title><link rel="canonical" href="' + u + '"><meta http-equiv="refresh" content="0; url=' + u + '"></head><body><a href="' + u + '">USSESS</a></body></html>\n'); }
ids.forEach(id => go("en/products/" + id, "products/" + id + "/"));
Object.keys(ALIAS).forEach(a => { if (ids.indexOf(ALIAS[a]) < 0 || ids.indexOf(a) >= 0) return; go("products/" + a, "products/" + ALIAS[a] + "/"); go("en/products/" + a, "products/" + ALIAS[a] + "/"); });
Object.keys(PAGES).forEach(a => { go(a, PAGES[a]); go("en/" + a, PAGES[a]); });
go("en", "");

const urls = [["", []]].concat(PRODUCTS.map(p => ["products/" + p.id + "/", p.colors.map(c => c.img)]), [["pitstop.html", []], ["contatti.html", []], ["policy.html", []]]);
write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
  urls.map(u => "<url><loc>" + SITE + u[0] + "</loc>" + u[1].map(i => "<image:image><image:loc>" + esc(SITE + i) + "</image:loc></image:image>").join("") + "</url>").join("\n") + "\n</urlset>\n");
console.log(PRODUCTS.length + " pagine prodotto, " + n + " rinvii, sitemap con " + urls.length + " indirizzi");
