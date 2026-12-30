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

/* TESTI SOLO PER GOOGLE: titolo e descrizione del risultato di ricerca. Non compaiono nella pagina (il titolo si vede solo nella scheda del browser).
   I testi visibili sul sito restano quelli di i18n.js ("pd.*"). KIND = tipo di occhiale [it, en, nl, fr]; GKIND = modello -> tipo; GDESC = descrizione per i modelli senza testo sul sito.
   Regole: mai "plastica", mai brand, "polarizzati" solo se indicato in SPECS. Un modello nuovo senza voce usa il testo generico. */
const KIND = {"wrap": ["Occhiali da sole sportivi avvolgenti", "Wraparound sport sunglasses", "Sportieve wraparound zonnebril", "Lunettes de soleil sport enveloppantes"],
  "wrapP": ["Occhiali da sole sportivi polarizzati", "Polarized sport sunglasses", "Gepolariseerde sportzonnebril", "Lunettes de soleil sport polarisées"],
  "metalP": ["Occhiali da sole in metallo polarizzati", "Polarized metal sunglasses", "Gepolariseerde metalen zonnebril", "Lunettes de soleil polarisées en métal"],
  "ovalP": ["Occhiali da sole ovali polarizzati", "Polarized oval sunglasses", "Gepolariseerde ovale zonnebril", "Lunettes de soleil ovales polarisées"],
  "small": ["Occhiali da sole polarizzati per visi piccoli", "Polarized sunglasses for small faces", "Gepolariseerde zonnebril voor smalle gezichten", "Lunettes de soleil polarisées petits visages"],
  "rectwrap": ["Occhiali da sole rettangolari avvolgenti", "Rectangular wraparound sunglasses", "Rechthoekige wraparound zonnebril", "Lunettes de soleil rectangulaires enveloppantes"],
  "rect": ["Occhiali da sole rettangolari sottili", "Slim rectangular sunglasses", "Smalle rechthoekige zonnebril", "Lunettes de soleil rectangulaires fines"],
  "rectP": ["Occhiali da sole rettangolari polarizzati", "Polarized rectangular sunglasses", "Gepolariseerde rechthoekige zonnebril", "Lunettes de soleil rectangulaires polarisées"],
  "rimless": ["Occhiali da sole senza montatura", "Rimless sunglasses", "Randloze zonnebril", "Lunettes de soleil sans monture"],
  "square": ["Occhiali da sole squadrati", "Square sunglasses", "Vierkante zonnebril", "Lunettes de soleil carrées"],
  "squareA": ["Occhiali da sole squadrati in acetato", "Square acetate sunglasses", "Vierkante zonnebril van acetaat", "Lunettes de soleil carrées en acétate"],
  "geo": ["Occhiali da sole geometrici", "Geometric sunglasses", "Geometrische zonnebril", "Lunettes de soleil géométriques"],
  "oval": ["Occhiali da sole ovali avvolgenti", "Oval wraparound sunglasses", "Ovale wraparound zonnebril", "Lunettes de soleil ovales enveloppantes"],
  "oval90": ["Occhiali da sole ovali anni '90", "90s oval sunglasses", "Ovale jaren 90 zonnebril", "Lunettes de soleil ovales années 90"],
  "ovalA": ["Occhiali da sole ovali Y2K", "Y2K oval sunglasses", "Ovale Y2K zonnebril", "Lunettes de soleil ovales Y2K"],
  "y2k": ["Occhiali da sole avvolgenti Y2K", "Y2K wraparound sunglasses", "Y2K wraparound zonnebril", "Lunettes de soleil enveloppantes Y2K"],
  "thick": ["Occhiali da sole avvolgenti oversize", "Oversized wraparound sunglasses", "Oversized wraparound zonnebril", "Lunettes de soleil enveloppantes oversize"],
  "fut": ["Occhiali da sole futuristici", "Futuristic sunglasses", "Futuristische zonnebril", "Lunettes de soleil futuristes"],
  "avia": ["Occhiali da sole aviator oversize", "Oversized aviator sunglasses", "Oversized pilotenzonnebril", "Lunettes de soleil aviateur oversize"],
  "mask": ["Occhiali da sole a maschera", "Shield sunglasses", "Shield zonnebril", "Lunettes de soleil masque"],
  "masks": ["Occhiali da sole a maschera sportivi", "Sport shield sunglasses", "Sportieve shield zonnebril", "Lunettes de soleil masque sport"],
  "cat": ["Occhiali da sole cat-eye", "Cat-eye sunglasses", "Cat-eye zonnebril", "Lunettes de soleil cat-eye"],
  "catO": ["Occhiali da sole cat-eye oversize", "Oversized cat-eye sunglasses", "Oversized cat-eye zonnebril", "Lunettes de soleil cat-eye oversize"],
  "catS": ["Occhiali cat-eye in acciaio", "Steel cat-eye glasses", "Stalen cat-eye bril", "Lunettes cat-eye en acier"],
  "metal": ["Occhiali da sole in metallo", "Metal sunglasses", "Metalen zonnebril", "Lunettes de soleil en métal"]};
const GKIND = {"tokyo-26": "small", "tokyo": "metalP", "tokyo-x": "ovalP", "jewi-square": "rectwrap", "square-milan": "squareA", "oslo-runner": "wrapP", "london": "geo", "main-oslo": "oval90", "oslo-leonore": "y2k", "antwerpen": "oval", "nogy-square": "geo", "overale-square": "square", "belgrade": "y2k", "brixton-x": "rimless", "round-coyote-90": "avia", "moscow": "thick", "nice-fw": "fut", "nice-tr": "rectwrap", "gotham-slim": "fut", "gotham-square": "fut", "tron-26": "wrap", "goth-berlin": "thick", "nose-26": "mask", "racing-foam": "wrapP", "virginia-square": "rectP", "round-berlin": "thick", "oregon-mountains": "wrapP", "oregon-wood": "wrapP", "milan-xl": "catO", "berlin-mask": "mask", "zurich": "wrap", "spidey": "wrap", "undulance": "fut", "square-miami": "square", "round-miami": "thick", "tokyo-wide": "metalP", "brixton-main": "cat", "venice-x": "ovalA", "wien": "masks", "virginia-x": "catS", "alien-berlin": "fut", "bones-2": "wrap", "bruxelles-base": "metal", "virginia": "cat", "square-rider": "rect", "main-milan": "oval", "tron": "wrapP", "disco-cycle": "masks", "london-rider": "wrap"};
const GDESC = {"jewi-square": "Rettangolari e avvolgenti, con bordi morbidi e aste extra large. Stile anni 2000.",
  "spidey": "Sportivi e avvolgenti, con linee affusolate. Stile Y2K.",
  "undulance": "Avvolgenti e futuristici, con bordi scolpiti e aste traforate a onda.",
  "london": "Geometrici dal profilo basso, con aste larghe. Stile retro.",
  "antwerpen": "Ovali e avvolgenti, dal profilo arrotondato. Stile anni 2000.",
  "nogy-square": "Squadrati e geometrici, con aste traforate. Stile futuristico.",
  "overale-square": "Squadrati, con montatura spessa e angoli marcati. Stile retro.",
  "belgrade": "Sottili e avvolgenti, dal taglio allungato. Stile Y2K.",
  "brixton-x": "Rettangolari senza montatura, con lenti dal taglio geometrico.",
  "round-coyote-90": "Aviator oversize, con montatura spessa e linea superiore dritta. Stile retro.",
  "moscow": "Avvolgenti e oversize, con montatura spessa e lenti ovali.",
  "nice-fw": "Avvolgenti e futuristici, con aperture lungo la montatura.",
  "nice-tr": "Rettangolari e avvolgenti, dal profilo basso e sportivo. Stile Y2K.",
  "square-miami": "Squadrati, con montatura spessa e scolpita e aste larghe.",
  "round-miami": "Avvolgenti e oversize, con montatura spessa e scolpita.",
  "virginia": "Cat-eye dalla montatura sottile, con lenti allungate.",
  "square-rider": "Rettangolari e sottili, dal profilo basso. Stile anni 2000.",
  "main-milan": "Ovali e avvolgenti, con montatura spessa e aste larghe.",
  "disco-cycle": "A maschera, sportivi, con lente ampia e avvolgente."};

const tpl = read("product.html");
PRODUCTS.forEach(p => {
  const url = SITE + "products/" + p.id + "/", v = p.colors[0], cols = p.colors.map(c => c.c).filter(Boolean);
  const key = "pd." + p.id, txt = T(key) === key ? "" : T(key), title = p.name + " — " + T("title.product") + " | USSESS";
  const desc = ("Occhiali da sole USSESS " + p.name + ". " + (txt ? txt.charAt(0).toUpperCase() + txt.slice(1) + " " : "") + "Lenti UV400. " + (cols.length > 1 ? cols.length + " colori. " : "") + ctx.eur(p.price) + ", spedizione gratuita in Italia.").replace(/\u00a0/g, " ");
  const kind = KIND[GKIND[p.id]], gtitles = {};
  if (kind) ["it", "en", "nl", "fr"].forEach((l, i) => { gtitles[l] = p.name + " — " + kind[i] + " | USSESS"; });
  const gdesc = !txt && GDESC[p.id] ? desc.replace("Lenti UV400. ", () => GDESC[p.id] + " Lenti UV400. ") : desc;
  const imgs = []; p.colors.forEach(c => (c.gallery || [c.img]).forEach(s => { const u = SITE + s; if (imgs.indexOf(u) < 0) imgs.push(u); }));
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "ProductGroup", "@id": url + "#product", name: "USSESS " + p.name, description: desc, url, brand: { "@type": "Brand", name: "USSESS" }, productGroupID: p.id, variesBy: ["https://schema.org/color"],
      hasVariant: p.colors.map((c, i) => ({ "@type": "Product", sku: p.id + "_" + i, name: "USSESS " + p.name + (c.c ? " — " + c.c : ""), description: desc, color: c.c || undefined, image: (c.gallery || [c.img]).map(s => SITE + s),
        offers: { "@type": "Offer", url: url + (i ? "?c=" + i : ""), price: p.price.toFixed(2), priceCurrency: "EUR", itemCondition: "https://schema.org/NewCondition", availability: "https://schema.org/" + (c.stock > 0 ? "InStock" : "OutOfStock") } })) },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "USSESS", item: SITE }, { "@type": "ListItem", position: 2, name: p.name, item: url }] } ] };
  const head = '<link rel="canonical" href="' + url + '">\n<meta property="og:type" content="product">\n<meta property="og:site_name" content="USSESS">\n<meta property="og:title" content="' + esc(title) + '">\n<meta property="og:description" content="' + esc(desc) + '">\n<meta property="og:url" content="' + url + '">\n<meta property="og:image" content="' + esc(SITE + v.img) + '">\n' +
    '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, "\\u003c") + '</script>\n<script>window.PRODUCT_ID=' + JSON.stringify(p.id) + ';' + (kind ? 'window.PRODUCT_TITLES=' + JSON.stringify(gtitles).replace(/</g, "\\u003c") + ';' : '') + '</script>\n';
  const body = '<div class="pd-left"><div class="pd-car"><div class="pd-track"><figure><img src="' + esc(v.img) + '" alt="' + esc("USSESS " + p.name + (v.c ? " — " + v.c : "")) + '"></figure></div></div></div>' +
    '<aside class="pd-info"><div class="pd-sticky"><a class="pd-crumb" href="index.html#shop">Shop</a><h1 class="pd-name">' + esc(p.name) + '</h1><div class="pd-price">' + ctx.eur(p.price) + '</div>' +
    '<p class="pd-desc">' + esc(txt || "Occhiali da sole USSESS " + p.name + ", lenti UV400.") + '</p>' + (cols.length ? '<p class="pd-desc">Colori: ' + esc(cols.join(", ")) + '</p>' : "") + ctx.specHTML(p.id) + '</div></aside>';
  let h = tpl;
  const rep = (a, b) => { if (h.indexOf(a) < 0) throw new Error("product.html: manca " + a); h = h.replace(a, () => b); };
  rep('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="/">');
  rep("<title>USSESS</title>", "<title>" + esc(gtitles.it || title) + "</title>");
  rep('<meta name="description" content="USSESS Eyewear — occhiali da sole.">', '<meta name="description" content="' + esc(gdesc) + '">');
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
