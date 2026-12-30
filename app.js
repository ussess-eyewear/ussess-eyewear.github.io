/* USSESS \u2014 logica condivisa (testi tradotti in i18n.js, funzione T): catalogo, carrello persistente, PayPal. */

/* ====== DA COMPILARE ====== */
// Client ID "Live" dell'app REST PayPal (developer.paypal.com > Apps & Credentials). \u00C8 pubblico: si pu\u00F2 mettere qui.
// NON inserire mai il "Secret".
var PAYPAL = { clientId: "BAAiBf5ThQSY0YJyS9Ze5pBfLH4M0Hcji7vmgEZtK2K6RVQ5OZHQsBo20iqkDR_EgowwY2JgwWs9LBAtvw", currency: "EUR" };

// Catalogo. price = prezzo attuale in euro; was = prezzo d'origine (barrato), facoltativo.
// colors = colorazioni: c = nome colore (in inglese), img = foto, stock = pezzi disponibili, sw = [colore montatura, colore lente] per il pallino.
// Quando un pezzo viene venduto: abbassa lo stock di quella colorazione (0 = esaurito).
// gallery = più foto della stessa colorazione, a scorrimento (facoltativa). fit = foto indossata (facoltativa). Per sospendere un modello spostalo tra i SOSPESI.
var PRODUCTS = [
  // REGOLA: i tre Tokyo (Tokyo 26, Tokyo, Tokyo X) restano SEMPRE i primi 3 del catalogo; seconda fila: Jewi Square, Square Milan, Oslo Runner; i modelli nuovi vanno dopo.
  { id: "tokyo-26", name: "Tokyo 26", price: 29.90, colors: [
      { c: "Black / Smoke", img: "p/tokyo-26-black.jpg", gallery: ["p/tokyo-26-black.jpg", "p/tokyo-26-black-45.jpg"], stock: 0, sw: ["#1c1d1f", "#3a3a3a"] },
      { c: "Brown / Brown", img: "p/tokyo-26-brown.jpg", gallery: ["p/tokyo-26-brown.jpg", "p/tokyo-26-brown-45.jpg"], stock: 1, sw: ["#8a6a55", "#b07a3a"] },
      { c: "White / Blue Mirror", img: "p/tokyo-26-white.jpg", gallery: ["p/tokyo-26-white.jpg", "p/tokyo-26-white-45.jpg"], stock: 2, sw: ["#f2f2f2", "#2a7fd6"] },
      { c: "Black / Gold Mirror", img: "p/tokyo-26-gold.jpg", gallery: ["p/tokyo-26-gold.jpg", "p/tokyo-26-gold-45.jpg"], stock: 1, sw: ["#1c1d1f", "#f0c020"] },
      { c: "Black / Yellow", img: "p/tokyo-26-yellow.jpg", gallery: ["p/tokyo-26-yellow.jpg", "p/tokyo-26-yellow-45.jpg"], stock: 0, sw: ["#1c1d1f", "#f2d020"] } ] },
  { id: "tokyo", name: "Tokyo", price: 69.90, colors: [
      { c: "Dark Grey / Red Mirror", img: "p/tokyo-volt-darkred.jpg", gallery: ["p/tokyo-volt-darkred.jpg", "p/tokyo-volt-darkred-45.jpg"], stock: 2, sw: ["#5d5f63", "#f0503a"] },
      { c: "Black / Smoke", img: "p/tokyo-volt-black.jpg", gallery: ["p/tokyo-volt-black.jpg", "p/tokyo-volt-black-45.jpg"], stock: 2, sw: ["#3c3d40", "#2e2f31"] },
      { c: "Dark Grey / Chrome Mirror", img: "p/tokyo-volt-chrome.jpg", gallery: ["p/tokyo-volt-chrome.jpg", "p/tokyo-volt-chrome-45.jpg"], stock: 4, sw: ["#5d5f63", "#d6dade"] },
      { c: "Light Grey / Smoke", img: "p/tokyo-volt-silver.jpg", gallery: ["p/tokyo-volt-silver.jpg", "p/tokyo-volt-silver-45.jpg"], stock: 3, sw: ["#c9c6bd", "#2e2f31"] },
      { c: "Light Grey / Red Mirror", img: "p/tokyo-volt-silverred.jpg", gallery: ["p/tokyo-volt-silverred.jpg", "p/tokyo-volt-silverred-45.jpg"], stock: 3, sw: ["#c9c6bd", "#f0503a"] } ] },
  { id: "tokyo-x", name: "Tokyo X", price: 39.90, colors: [
      { c: "Silver / Ice Blue Mirror", img: "p/tokyo-x-blue.jpg", gallery: ["p/tokyo-x-blue.jpg", "p/tokyo-x-blue-45.jpg"], stock: 1, sw: ["#b9b6ae", "#5cc8f0"] },
      { c: "Gunmetal / Orange Mirror", img: "p/tokyo-x-orange.jpg", gallery: ["p/tokyo-x-orange.jpg", "p/tokyo-x-orange-45.jpg"], stock: 2, sw: ["#5d5f63", "#f0541e"] },
      { c: "Black / Smoke", img: "p/tokyo-x-black.jpg", gallery: ["p/tokyo-x-black.jpg", "p/tokyo-x-black-45.jpg"], stock: 0, sw: ["#121212", "#3a3a3a"] },
      { c: "Silver / Pink Mirror", img: "p/tokyo-x-pink.jpg", gallery: ["p/tokyo-x-pink.jpg", "p/tokyo-x-pink-45.jpg"], stock: 0, sw: ["#b9b6ae", "#f08ad6"] } ] },
  { id: "jewi-square",    name: "Jewi Square",    price: 33.90, colors: [
      { c: "Black",             img: "p/jewi-square-black.jpg", gallery: ["p/jewi-square-black.jpg", "p/jewi-square-black-45.jpg", "p/jewi-square-black-back.jpg"],    stock: 1, sw: ["#121212", "#3a3a3a"] },
      { c: "Tortoise",          img: "p/jewi-square-tortoise.jpg", stock: 0, sw: ["#5a2a12", "#8a5a2b"] },
      { c: "Transparent Blue",  img: "p/jewi-square-blue.jpg", gallery: ["p/jewi-square-blue.jpg", "p/jewi-square-blue-45.jpg", "p/jewi-square-blue-back.jpg"],     stock: 1, sw: ["#7fa8d6", "#3d4540"] },
      { c: "Transparent Pink",  img: "p/jewi-square-pink.jpg", gallery: ["p/jewi-square-pink.jpg", "p/jewi-square-pink-45.jpg"],     stock: 1, sw: ["#f2b8c6", "#f3a3b8"] } ] },
  { id: "square-milan",   name: "Square Milan",   price: 33.90, colors: [
      { c: "Black",    img: "p/square-milan-black.jpg?v=2", gallery: ["p/square-milan-black.jpg?v=2", "p/square-milan-black-45.jpg"],    stock: 1, sw: ["#111111", "#3a3a3a"] },
      { c: "Brown",    img: "p/square-milan-brown.jpg?v=2", gallery: ["p/square-milan-brown.jpg?v=2", "p/square-milan-brown-45.jpg?v=2"],    stock: 0, sw: ["#8e3a18", "#3a3a3a"] } ] },
  { id: "oslo-runner", name: "Oslo Runner", price: 33.90, colors: [
      { c: "Black / Smoke", img: "p/oslo-runner-black.jpg", gallery: ["p/oslo-runner-black.jpg", "p/oslo-runner-black-45.jpg"], stock: 7, sw: ["#141414", "#3a3a3a"] },
      { c: "Turquoise / Blue Mirror", img: "p/oslo-runner-blue.jpg", gallery: ["p/oslo-runner-blue.jpg", "p/oslo-runner-blue-45.jpg"], stock: 2, sw: ["#1fa6b0", "#8fd3ef"] },
      { c: "Red / Rainbow Mirror", img: "p/oslo-runner-red.jpg", gallery: ["p/oslo-runner-red.jpg", "p/oslo-runner-red-45.jpg"], stock: 2, sw: ["#c8161c", "#e0508a"] },
      { c: "Silver / Pink", img: "p/oslo-runner-silver.jpg", gallery: ["p/oslo-runner-silver.jpg", "p/oslo-runner-silver-45.jpg"], stock: 1, sw: ["#e6e6e3", "#f2c4cc"] } ] },
  // 28 dic 2026 — London (su Shopify "London Glass"). Stock dall'inventario del 27/11. Cloud: solo 3/4. Skin (1 pezzo) non inserito.
  { id: "london", name: "London", price: 29.90, colors: [
      { c: "Maculate Light", img: "p/london-maculate-light.jpg", gallery: ["p/london-maculate-light.jpg", "p/london-maculate-light-45.jpg", "p/london-maculate-light-side.jpg"], stock: 2, sw: ["#6b3a14", "#7f8a7a"] },
      { c: "Maculate", img: "p/london-maculate.jpg", gallery: ["p/london-maculate.jpg", "p/london-maculate-45.jpg"], stock: 1, sw: ["#3a1c10", "#a5663c"] },
      { c: "Orange", img: "p/london-orange.jpg", gallery: ["p/london-orange.jpg", "p/london-orange-45.jpg"], stock: 2, sw: ["#f58432", "#fbd2c8"] },
      { c: "Purple", img: "p/london-purple.jpg", gallery: ["p/london-purple.jpg", "p/london-purple-45.jpg"], stock: 2, sw: ["#dcbce8", "#d9a3b8"] },
      { c: "Cloud", img: "p/london-cloud-45.jpg", stock: 2, sw: ["#d3e2f1", "#5fb0e0"] } ] },
  { id: "main-oslo", name: "Main Oslo", price: 32.90, colors: [
      { c: "Black / Smoke", img: "p/main-oslo-black.jpg", gallery: ["p/main-oslo-black.jpg", "p/main-oslo-black-45.jpg"], stock: 1, sw: ["#141414", "#3a3a3a"] },
      { c: "Brown", img: "p/main-oslo-brown.jpg", gallery: ["p/main-oslo-brown.jpg", "p/main-oslo-brown-45.jpg"], stock: 1, sw: ["#8a6040", "#7a4a24"] },
      { c: "Black / Yellow", img: "p/main-oslo-yellow.jpg", gallery: ["p/main-oslo-yellow.jpg", "p/main-oslo-yellow-45.jpg"], stock: 2, sw: ["#141414", "#f0b020"] } ] },
  { id: "oslo-leonore", name: "Oslo Leonore", price: 29.90, colors: [
      { c: "Black / Smoke", img: "p/oslo-leonore-black.jpg", gallery: ["p/oslo-leonore-black.jpg", "p/oslo-leonore-black-45.jpg"], stock: 2, sw: ["#141414", "#3a3a3a"] },
      { c: "Grey / Brown", img: "p/oslo-leonore-grey.jpg", gallery: ["p/oslo-leonore-grey.jpg", "p/oslo-leonore-grey-45.jpg"], stock: 2, sw: ["#77726c", "#7a4a24"] },
      { c: "Green / Brown", img: "p/oslo-leonore-green-45.jpg", stock: 2, sw: ["#6f7a5e", "#7a4a24"] },
      { c: "Black / Orange", img: "p/oslo-leonore-warm.jpg", stock: 2, sw: ["#141414", "#f0a020"] },
      { c: "Brown", img: "p/oslo-leonore-brown.jpg", stock: 2, sw: ["#9a4e22", "#7a4a24"] },
      { c: "Beige / Gradient", img: "p/oslo-leonore-beige.jpg", stock: 1, sw: ["#a8998a", "#8a6a50"] } ] },
  // 13 dic 2026 — Antwerpen (da Shopify), online.
  { id: "antwerpen", name: "Antwerpen", price: 36.90, colors: [
      { c: "Black / Brown", img: "p/antwerpen-black.jpg", gallery: ["p/antwerpen-black.jpg", "p/antwerpen-black-45.jpg"], stock: 3, sw: ["#2b2b2d", "#6b4a3a"] },
      { c: "Brown / Brown", img: "p/antwerpen-brown.jpg", gallery: ["p/antwerpen-brown.jpg", "p/antwerpen-brown-45.jpg"], stock: 3, sw: ["#7a3f28", "#c99a7a"] },
      { c: "Caramel / Green", img: "p/antwerpen-caramel.jpg", gallery: ["p/antwerpen-caramel.jpg", "p/antwerpen-caramel-45.jpg"], stock: 3, sw: ["#a8702e", "#4f5f48"] } ] },
  // 13 dic 2026 — Nogy Square (da Shopify): frontali generati, 3/4 di Shopify.
  { id: "nogy-square", name: "Nogy Square", price: 39.00, colors: [
      { c: "Black / Smoke", img: "p/nogy-square-smoke.jpg?v=2", gallery: ["p/nogy-square-smoke.jpg?v=2", "p/nogy-square-smoke-45.jpg?v=2", "p/nogy-square-smoke-folded.jpg"], stock: 3, sw: ["#141414", "#3a3d40"] },
      { c: "Black / Brown", img: "p/nogy-square-brown.jpg", gallery: ["p/nogy-square-brown.jpg", "p/nogy-square-brown-45.jpg?v=2"], stock: 2, sw: ["#141414", "#8a5a34"] } ] },
  // 28 dic 2026 — Overale Square (da Shopify): frontali e 3/4 di Shopify. Stock dall'inventario del 27/11.
  { id: "overale-square", name: "Overale Square", price: 33.90, colors: [
      { c: "Black / Brown", img: "p/overale-square-black.jpg", gallery: ["p/overale-square-black.jpg", "p/overale-square-black-45.jpg"], stock: 2, sw: ["#141414", "#a8823c"] },
      { c: "Brown / Brown", img: "p/overale-square-brown.jpg", gallery: ["p/overale-square-brown.jpg", "p/overale-square-brown-45.jpg"], stock: 2, sw: ["#7a4f42", "#a8823c"] } ] },
  // 13 dic 2026 — modelli ripresi dal vecchio Shopify (solo i colori disponibili con foto frontale).
  { id: "belgrade", name: "Belgrade", price: 26.90, colors: [   // 19/12: foto rifatte in alta risoluzione, di nuovo online
      { c: "Black / Smoke", img: "p/belgrade-black.jpg", gallery: ["p/belgrade-black.jpg", "p/belgrade-black-45.jpg"], stock: 2, sw: ["#141414", "#3a3d40"] },
      { c: "Grey / Smoke", img: "p/belgrade-grey.jpg", gallery: ["p/belgrade-grey.jpg", "p/belgrade-grey-45.jpg"], stock: 2, sw: ["#8f8b86", "#3a3d40"] } ] },
  { id: "brixton-x", name: "Brixton X", price: 29.90, colors: [
      { c: "Black / Smoke", img: "p/brixton-x-black.jpg", gallery: ["p/brixton-x-black.jpg", "p/brixton-x-black-45.jpg"], stock: 1, sw: ["#141414", "#3a3d40"] },
      { c: "Brown / Brown", img: "p/brixton-x-brown.jpg", gallery: ["p/brixton-x-brown.jpg", "p/brixton-x-brown-45.jpg"], stock: 1, sw: ["#5a3a28", "#7a4a24"] },
      { c: "Silver / Smoke", img: "p/brixton-x-silver.jpg", gallery: ["p/brixton-x-silver.jpg", "p/brixton-x-silver-45.jpg"], stock: 2, sw: ["#d8d4cc", "#3a3d40"] } ] },
  { id: "round-coyote-90", name: "Round Coyote 90", price: 33.90, colors: [
      { c: "Black / Smoke", img: "p/round-coyote-90-black.jpg", gallery: ["p/round-coyote-90-black.jpg", "p/round-coyote-90-black-45.jpg", "p/round-coyote-90-black-folded.jpg"], stock: 2, sw: ["#141414", "#3a3d40"] },
      { c: "Brown / Light Blue", img: "p/round-coyote-90-brown.jpg", gallery: ["p/round-coyote-90-brown.jpg", "p/round-coyote-90-brown-45.jpg", "p/round-coyote-90-brown-folded.jpg"], stock: 2, sw: ["#8a5a34", "#bfe0f2"] },
      { c: "Tortoise / Brown", img: "p/round-coyote-90-maculate.jpg", gallery: ["p/round-coyote-90-maculate.jpg", "p/round-coyote-90-maculate-45.jpg", "p/round-coyote-90-maculate-folded.jpg"], stock: 3, sw: ["#6b3a1c", "#8a4f24"] } ] },
  // 18 dic 2026 — Moscow, Nice FW, Nice TR (da Shopify, frontali nuovi). Stock dal backup Shopify del 24/11.
  { id: "moscow", name: "Moscow", price: 19.90, colors: [
      { c: "Dull Grey", img: "p/moscow-dull.jpg", gallery: ["p/moscow-dull.jpg", "p/moscow-dull-45.jpg"], stock: 4, sw: ["#9a9ca0", "#3a3d40"] },
      { c: "Black / Yellow", img: "p/moscow-yellow.jpg", gallery: ["p/moscow-yellow.jpg", "p/moscow-yellow-45.jpg"], stock: 3, sw: ["#1a1a1a", "#d9901a"] },
      { c: "Cream / Brown", img: "p/moscow-cream.jpg", gallery: ["p/moscow-cream.jpg", "p/moscow-cream-45.jpg"], stock: 2, sw: ["#e6dfcc", "#8a4f24"] },
      { c: "Chrome / Silver Mirror", img: "p/moscow-chrome.jpg", gallery: ["p/moscow-chrome.jpg", "p/moscow-chrome-45.jpg"], stock: 1, sw: ["#d4d6d8", "#c9ccd0"] },
      { c: "Light Blue / Smoke", img: "p/moscow-lightblue.jpg", gallery: ["p/moscow-lightblue.jpg", "p/moscow-lightblue-45.jpg"], stock: 1, sw: ["#3fc3dc", "#3a3d40"] } ] },
  { id: "nice-fw", name: "Nice FW", price: 29.90, colors: [
      { c: "Black / Smoke", img: "p/nice-fw-black.jpg", gallery: ["p/nice-fw-black.jpg", "p/nice-fw-black-45.jpg"], stock: 4, sw: ["#141414", "#3a3a3a"] },
      { c: "Black / Clear", img: "p/nice-fw-clear.jpg", gallery: ["p/nice-fw-clear.jpg", "p/nice-fw-clear-45.jpg"], stock: 0, sw: ["#141414", "#e8e4dc"] } ] },
  { id: "nice-tr", name: "Nice TR", price: 29.90, colors: [
      { c: "Black / Smoke", img: "p/nice-tr-black.jpg", gallery: ["p/nice-tr-black.jpg", "p/nice-tr-black-45.jpg"], stock: 3, sw: ["#141414", "#d9dadc"] },
      { c: "Black / Clear", img: "p/nice-tr-clear.jpg", gallery: ["p/nice-tr-clear.jpg", "p/nice-tr-clear-45.jpg"], stock: 2, sw: ["#141414", "#eef0f2"] },
      { c: "Brown / Brown", img: "p/nice-tr-brown.jpg", gallery: ["p/nice-tr-brown.jpg", "p/nice-tr-brown-45.jpg"], stock: 0, sw: ["#5a2e1c", "#8a4f24"] } ] },
  { id: "gotham-slim", name: "Gotham Slim", price: 29.90, colors: [
      { c: "Black / Smoke", img: "p/gotham-slim-black.jpg", gallery: ["p/gotham-slim-black.jpg", "p/gotham-slim-black-45.jpg"], stock: 1, sw: ["#141414", "#3a3a3a"] },
      { c: "Silver / Silver Mirror", img: "p/gotham-slim-silver.jpg", gallery: ["p/gotham-slim-silver.jpg", "p/gotham-slim-silver-45.jpg"], stock: 2, sw: ["#bdbfc2", "#c9ccd0"] },
      { c: "Bronze / Silver Mirror", img: "p/gotham-slim-bronze.jpg", gallery: ["p/gotham-slim-bronze.jpg", "p/gotham-slim-bronze-45.jpg"], stock: 3, sw: ["#6e6560", "#c9ccd0"] } ] },
  { id: "gotham-square", name: "Gotham Square", price: 39.90, colors: [
      { c: "Black / Smoke", img: "p/gotham-square-black.jpg", gallery: ["p/gotham-square-black.jpg", "p/gotham-square-black-45.jpg"], stock: 3, sw: ["#141414", "#3a3a3a"] },
      { c: "Black / Silver Mirror", img: "p/gotham-square-blackmirror-45.jpg", stock: 1, sw: ["#141414", "#c9ccd0"] },
      { c: "Silver / Silver Mirror", img: "p/gotham-square-silvermirror.jpg", gallery: ["p/gotham-square-silvermirror.jpg", "p/gotham-square-silvermirror-45.jpg"], stock: 3, sw: ["#d9dadc", "#c9ccd0"] },
      { c: "Silver / Smoke", img: "p/gotham-square-silverblack.jpg", gallery: ["p/gotham-square-silverblack.jpg", "p/gotham-square-silverblack-45.jpg"], stock: 2, sw: ["#d9dadc", "#3a3a3a"] } ] },
  { id: "tron-26", name: "Tron 26", price: 33.90, colors: [
      { c: "Black / Smoke", img: "p/tron-26-black.jpg?v=2", gallery: ["p/tron-26-black.jpg?v=2", "p/tron-26-black-45.jpg"], stock: 2, sw: ["#121212", "#3a3a3a"] },
      { c: "Brown / Smoke", img: "p/tron-26-brown.jpg?v=2", gallery: ["p/tron-26-brown.jpg?v=2", "p/tron-26-brown-45.jpg"], stock: 2, sw: ["#4a3226", "#3a3a3a"] },
      { c: "Orange / Smoke", img: "p/tron-26-orange.jpg?v=2", gallery: ["p/tron-26-orange.jpg?v=2", "p/tron-26-orange-45.jpg"], stock: 2, sw: ["#e0401e", "#3a3a3a"] },
      { c: "Transparent / Smoke", img: "p/tron-26-clear.jpg?v=2", gallery: ["p/tron-26-clear.jpg?v=2", "p/tron-26-clear-45.jpg"], stock: 2, sw: ["#e6eaee", "#3a3a3a"] } ] },
  { id: "goth-berlin", name: "Goth Berlin", price: 33.90, colors: [
      { c: "Black / Smoke", img: "p/goth-berlin-black.jpg?v=2", gallery: ["p/goth-berlin-black.jpg?v=2", "p/goth-berlin-black-45.jpg"], stock: 2, sw: ["#121212", "#3a3a3a"] },
      { c: "Silver / Silver Mirror", img: "p/goth-berlin-silver.jpg?v=2", gallery: ["p/goth-berlin-silver.jpg?v=2", "p/goth-berlin-silver-45.jpg?v=2"], stock: 2, sw: ["#c9cbce", "#a9adb1"] },
      { c: "Orange / Gold Mirror", img: "p/goth-berlin-orange.jpg?v=2", gallery: ["p/goth-berlin-orange.jpg?v=2", "p/goth-berlin-orange-45.jpg"], stock: 2, sw: ["#e0601e", "#d6c21e"] },
      { c: "Red / Smoke", img: "p/goth-berlin-red.jpg?v=2", gallery: ["p/goth-berlin-red.jpg?v=2", "p/goth-berlin-red-45.jpg?v=2"], stock: 1, sw: ["#b3121c", "#3a3a3a"] } ] },
  { id: "nose-26", name: "Nose 26", price: 33.90, colors: [
      { c: "Black / Smoke", img: "p/nose-26-black.jpg", gallery: ["p/nose-26-black.jpg", "p/nose-26-black-45.jpg"], stock: 1, sw: ["#141414", "#4a4f56"] },
      { c: "Brown", img: "p/nose-26-brown.jpg", gallery: ["p/nose-26-brown.jpg", "p/nose-26-brown-45.jpg"], stock: 2, sw: ["#6b3f1f", "#8a5a2b"] } ] },
  { id: "racing-foam", name: "Racing Foam", price: 34.90, colors: [
      { c: "Black / Smoke", img: "p/racing-foam-black.jpg", gallery: ["p/racing-foam-black.jpg", "p/racing-foam-black-45.jpg"], stock: 0, sw: ["#141414", "#3a3a3a"] },
      { c: "Black / Yellow", img: "p/racing-foam-yellow.jpg", gallery: ["p/racing-foam-yellow.jpg", "p/racing-foam-light-45.jpg"], stock: 2, sw: ["#141414", "#e0c060"] },
      { c: "Black / Rainbow Mirror", img: "p/racing-foam-rainbow.jpg", gallery: ["p/racing-foam-rainbow.jpg", "p/racing-foam-rainbow-45.jpg"], stock: 1, sw: ["#141414", "#f07a5a"] },
      { c: "Lime / Rainbow Mirror", img: "p/racing-foam-lime.jpg", gallery: ["p/racing-foam-lime.jpg", "p/racing-foam-lime-45.jpg"], stock: 2, sw: ["#b5e61e", "#2aa0a0"] } ] },
  { id: "virginia-square", name: "Virginia Square", price: 45.90, colors: [
      { c: "Black / Smoke", img: "p/virginia-square-black.jpg?v=2", gallery: ["p/virginia-square-black.jpg?v=2", "p/virginia-square-black-45.jpg"], stock: 2, sw: ["#141414", "#3a3a3a"] },
      { c: "Silver / Clear", img: "p/virginia-square-silver.jpg?v=2", gallery: ["p/virginia-square-silver.jpg?v=2", "p/virginia-square-silver-45.jpg"], stock: 2, sw: ["#c9cbce", "#e6ebd6"] },
      { c: "Black / Amber", img: "p/virginia-square-amber.jpg?v=2", gallery: ["p/virginia-square-amber.jpg?v=2", "p/virginia-square-amber-45.jpg"], stock: 2, sw: ["#141414", "#b07a2a"] } ] },
  { id: "round-berlin",   name: "Round Berlin",   price: 39.90, colors: [
      { c: "Silver / Silver Mirror", img: "p/round-berlin-silver.jpg",       gallery: ["p/round-berlin-silver.jpg", "p/round-berlin-silver-45.jpg"],             stock: 1, sw: ["#c9cbcd", "#a9adb1"] },
      { c: "Red / Brown",            img: "p/round-berlin-red.jpg",          gallery: ["p/round-berlin-red.jpg", "p/round-berlin-red-45.jpg"],                   stock: 1, sw: ["#8e1c1c", "#d9a88e"] },
      { c: "Black / Silver Mirror",  img: "p/round-berlin-black-mirror.jpg", gallery: ["p/round-berlin-black-mirror.jpg", "p/round-berlin-black-mirror-45.jpg"], stock: 1, sw: ["#111111", "#bfc2c5"] },
      { c: "Black / Smoke",          img: "p/round-berlin-black.jpg",        gallery: ["p/round-berlin-black.jpg", "p/round-berlin-black-45.jpg"],               stock: 1, sw: ["#111111", "#3a3a3a"] } ] },
  { id: "oregon-mountains", name: "Oregon Mountains", price: 33.90, colors: [
      { c: "Black / Ice Blue Mirror", img: "p/oregon-black-icemirror.jpg", gallery: ["p/oregon-black-icemirror.jpg", "p/oregon-black-icemirror-45.jpg"], stock: 1, sw: ["#141414", "#5cc8f0"] },
      { c: "Black / Orange",          img: "p/oregon-black-orange.jpg",    gallery: ["p/oregon-black-orange.jpg", "p/oregon-black-orange-45.jpg"],       stock: 3, sw: ["#141414", "#f0603a"] },
      { c: "Black / Smoke",           img: "p/oregon-black-smoke.jpg",     gallery: ["p/oregon-black-smoke.jpg", "p/oregon-black-smoke-45.jpg"],         stock: 1, sw: ["#141414", "#3a3a3a"] },
      { c: "Black / Blue",            img: "p/oregon-black-blue-45.jpg",   stock: 0, sw: ["#141414", "#1f5fd6"] } ] },
  { id: "oregon-wood",    name: "Oregon Mountains – Wood Grains", price: 33.90, colors: [
      { c: "Camo / Orange", img: "p/oregon-wood-orange.jpg", gallery: ["p/oregon-wood-orange.jpg", "p/oregon-wood-orange-45.jpg"], stock: 2, sw: ["#8a7a62", "#f0541e"] },
      { c: "Camo / Blue",   img: "p/oregon-wood-blue.jpg", gallery: ["p/oregon-wood-blue.jpg", "p/oregon-wood-blue-45.jpg"],   stock: 1, sw: ["#8a7a62", "#1f6fd6"] },
      { c: "Camo / Yellow", img: "p/oregon-wood-yellow.jpg", gallery: ["p/oregon-wood-yellow.jpg", "p/oregon-wood-yellow-45.jpg"], stock: 3, sw: ["#8a7a62", "#d6d21e"] },
      { c: "Camo / Smoke",  img: "p/oregon-wood-smoke.jpg", gallery: ["p/oregon-wood-smoke.jpg", "p/oregon-wood-smoke-45.jpg"],  stock: 1, sw: ["#8a7a62", "#3a3a3a"] } ] },
  { id: "milan-xl",       name: "Milan XL",       price: 27.90, was: 33.90, colors: [
      { c: null, img: "p/milan-xl-front.jpg?v=4", gallery: ["p/milan-xl-front.jpg?v=4", "p/milan-xl-45.jpg?v=2", "p/milan-xl-back.jpg"], stock: 3 } ] },
  { id: "berlin-mask",    name: "Berlin Mask",    price: 25.90, was: 33.90, colors: [
      { c: "Black",  img: "p/berlin-mask-black.jpg",  stock: 1, sw: ["#141414", "#2b2b2b"] },
      { c: "Silver", img: "p/berlin-mask-silver.jpg", gallery: ["p/berlin-mask-silver.jpg", "p/berlin-mask-silver-45.jpg"], stock: 1, sw: ["#d8dadc", "#a9adb1"] },
      { c: "Brown",  img: "p/berlin-mask-brown.jpg", gallery: ["p/berlin-mask-brown.jpg", "p/berlin-mask-brown-45.jpg"],  stock: 0, sw: ["#7a4a24", "#8a5a2b"] } ] },
  { id: "zurich",         name: "Zurich",         price: 29.90, colors: [
      { c: "Black",             img: "p/zurich-black.jpg?v=2",        gallery: ["p/zurich-black.jpg?v=2", "p/zurich-black-45.jpg?v=2", "p/zurich-black-back.jpg?v=2"], stock: 1, sw: ["#141414", "#3a3a3a"] },
      { c: "Black / Clear",     img: "p/zurich-black-clear.jpg?v=2",  gallery: ["p/zurich-black-clear.jpg?v=2", "p/zurich-black-clear-45.jpg"], stock: 1, sw: ["#141414", "#e6e0d6"] },
      { c: "Olive",             img: "p/zurich-green.jpg?v=2",        gallery: ["p/zurich-green.jpg?v=2", "p/zurich-green-45.jpg"], stock: 1, sw: ["#5f5a3a", "#3a3a3a"] },
      { c: "Silver / Clear",    img: "p/zurich-silver-clear.jpg?v=2", gallery: ["p/zurich-silver-clear.jpg?v=2", "p/zurich-silver-clear-45.jpg"], stock: 1, sw: ["#d4d6d8", "#e6e0d6"] } ] },
  { id: "spidey",         name: "Spidey",         price: 29.90, colors: [
      { c: "Black",        img: "p/spidey-black.jpg", gallery: ["p/spidey-black.jpg", "p/spidey-black-45.jpg", "p/spidey-black-side.jpg"], stock: 1, sw: ["#111111", "#3a3a3a"] },
      { c: "Sand",         img: "p/spidey-sand.jpg",  gallery: ["p/spidey-sand.jpg", "p/spidey-sand-45.jpg"],  stock: 1, sw: ["#cfccc3", "#e4e1da"] },
      { c: "Petrol Green", img: "p/spidey-green.jpg", gallery: ["p/spidey-green.jpg", "p/spidey-green-45.jpg"], stock: 1, sw: ["#5a7a2e", "#3a3a3a"] },
      { c: "Cream",        img: "p/spidey-cream.jpg", gallery: ["p/spidey-cream.jpg", "p/spidey-cream-45.jpg"], stock: 1, sw: ["#efe6cf", "#d9a99a"] } ] },
  { id: "undulance",      name: "Undulance",      price: 29.90, colors: [
      { c: "Black", img: "p/undulance-black.jpg", gallery: ["p/undulance-black.jpg", "p/undulance-black-45.jpg"], stock: 2, sw: ["#111111", "#3a3a3a"] },
      { c: "Black / Brown", img: "p/undulance-black-brown.jpg", gallery: ["p/undulance-black-brown.jpg", "p/undulance-black-brown-45.jpg"], stock: 3, sw: ["#111111", "#7a4a24"] },
      { c: "Orange", img: "p/undulance-orange.jpg", gallery: ["p/undulance-orange.jpg", "p/undulance-orange-45.jpg"], stock: 1, sw: ["#c2521c", "#3f5a45"] },
      { c: "Silver / Silver Mirror", img: "p/undulance-mirror.jpg", gallery: ["p/undulance-mirror.jpg", "p/undulance-mirror-45.jpg"], stock: 5, sw: ["#c9cbce", "#b9bcc0"] },
      { c: "Dark Grey", img: "p/undulance-darkgrey.jpg", gallery: ["p/undulance-darkgrey.jpg", "p/undulance-darkgrey-45.jpg"], stock: 3, sw: ["#5d5f63", "#3a3a3a"] },
      { c: "Black / Red", img: "p/undulance-red.jpg", gallery: ["p/undulance-red.jpg", "p/undulance-red-45.jpg"], stock: 1, sw: ["#111111", "#e8241e"] } ] },
  { id: "square-miami",    name: "Square Miami",    price: 33.90, colors: [
      { c: "Black",  img: "p/squaremiami-black.jpg", gallery: ["p/squaremiami-black.jpg", "p/squaremiami-black-45.jpg"], stock: 1, sw: ["#141414", "#3a3a3a"] },
      { c: "Blue",   img: "p/squaremiami-blue.jpg",  gallery: ["p/squaremiami-blue.jpg", "p/squaremiami-blue-45.jpg"],  stock: 1, sw: ["#1f8fe0", "#3d5ea8"] },
      { c: "Silver", img: "p/squaremiami-silver-mirror.jpg", gallery: ["p/squaremiami-silver-mirror.jpg", "p/squaremiami-silver-mirror-45.jpg", "p/squaremiami-silver-mirror-back.jpg"], stock: 1, sw: ["#d4d6d8", "#b9bcc0"] } ] },
  { id: "round-miami",    name: "Round Miami",    price: 33.90, colors: [
      { c: "Black",  img: "p/roundmiami-black.jpg", gallery: ["p/roundmiami-black.jpg", "p/roundmiami-black-45.jpg", "p/roundmiami-black-back.jpg"], stock: 0, sw: ["#141414", "#3a3a3a"] },
      { c: "Blue",   img: "p/roundmiami-blue.jpg",  gallery: ["p/roundmiami-blue.jpg", "p/roundmiami-blue-45.jpg"],  stock: 1, sw: ["#1f8fe0", "#3d5ea8"] },
      { c: "Silver", img: "p/roundmiami-silver-mirror.jpg", gallery: ["p/roundmiami-silver-mirror.jpg", "p/roundmiami-silver-mirror-45.jpg"], stock: 1, sw: ["#d4d6d8", "#b9bcc0"] } ] },
  { id: "tokyo-wide",     name: "Tokyo Wide",     price: 39.90, colors: [
      { c: "Black / Grey",  img: "p/tokyowide-black.jpg", gallery: ["p/tokyowide-black.jpg", "p/tokyowide-black-45.jpg"], stock: 1, sw: ["#141414", "#3a3a3a"] },
      { c: "Black / Brown", img: "p/tokyowide-brown.jpg", gallery: ["p/tokyowide-brown.jpg", "p/tokyowide-brown-45.jpg"], stock: 1, sw: ["#141414", "#9a5a2a"] } ] },
  { id: "brixton-main",   name: "Brixton Main",   price: 29.90, colors: [
      { c: "Black", img: "p/brixtonmain-black.jpg", gallery: ["p/brixtonmain-black.jpg", "p/brixtonmain-black-45.jpg"], stock: 3, sw: ["#111111", "#3a3a3a"] },
      { c: "Brown", img: "p/brixtonmain-brown.jpg", gallery: ["p/brixtonmain-brown.jpg", "p/brixtonmain-brown-45.jpg"], stock: 1, sw: ["#5e5250", "#a0703e"] } ] },
  { id: "venice-x",       name: "Venice X",       price: 29.90, colors: [
      { c: "Black / Yellow Lens", img: "p/venicex-yellow.jpg",       stock: 3, sw: ["#111111", "#f2b53a"] },
      { c: "Red",                 img: "p/venicex-red.jpg",          stock: 3, sw: ["#e8321e", "#ff4a2a"] },
      { c: "Black / Brown Lens",  img: "p/venicex-brown.jpg",        stock: 2, sw: ["#111111", "#7a4214"] },
      { c: "Black / Light Lens",  img: "p/venicex-light.jpg",        stock: 2, sw: ["#111111", "#c08c62"] },
      { c: "Maculate",            img: "p/venicex-maculate.jpg",     stock: 1, sw: ["#6b3a14", "#c46a22"] },
      { c: "Dark Maculate",       img: "p/venicex-darkmaculate.jpg", stock: 3, sw: ["#2a1608", "#7a4214"] } ] },
  { id: "wien",           name: "Wien",           price: 32.90, colors: [
      { c: "Grey / Clear",  img: "p/wien-clear.jpg",  gallery: ["p/wien-clear.jpg", "p/wien-clear-45.jpg"],   stock: 4, sw: ["#6b6d70", "#e8e8e4"] },
      { c: "Purple / Pink", img: "p/wien-purple.jpg", gallery: ["p/wien-purple.jpg", "p/wien-purple-45.jpg"], stock: 1, sw: ["#b49ae6", "#f4a6d0"] },
      { c: "Black",         img: "p/wien-black.jpg",  gallery: ["p/wien-black.jpg", "p/wien-black-45.jpg"],   stock: 2, sw: ["#141414", "#3a3d44"] } ] },
  { id: "virginia-x",     name: "Virginia X",     price: 33.90, colors: [
      { c: "Silver / Clear", img: "p/virginiax-clear.jpg?v=2", stock: 1, sw: ["#c9c9c6", "#eef0f0"] },
      { c: "Silver / Pink",  img: "p/virginiax-pink.jpg?v=2",  stock: 0, sw: ["#c9c9c6", "#f2b8c6"] } ] },
  { id: "alien-berlin", name: "Alien Berlin", price: 39.90, colors: [
      { c: "Black / Smoke", img: "p/alien-berlin-black.jpg", gallery: ["p/alien-berlin-black.jpg", "p/alien-berlin-black-45.jpg"], stock: 0, sw: ["#141414", "#3a3a3a"] },
      { c: "Black / Yellow", img: "p/alien-berlin-yellow.jpg?v=3", gallery: ["p/alien-berlin-yellow.jpg?v=3", "p/alien-berlin-yellow-45.jpg"], stock: 1, sw: ["#141414", "#c9a24a"] },
      { c: "Mirror Grey", img: "p/alien-berlin-mirror.jpg", gallery: ["p/alien-berlin-mirror.jpg", "p/alien-berlin-mirror-45.jpg"], stock: 3, sw: ["#c9cbce", "#b9bcc0"] },
      { c: "Wood 26", img: "p/alien-berlin-wood.jpg", gallery: ["p/alien-berlin-wood.jpg", "p/alien-berlin-maculate-45.jpg"], stock: 3, sw: ["#8a7564", "#4fc0a0"] },
      { c: "White", img: "p/alien-berlin-white.jpg", gallery: ["p/alien-berlin-white.jpg", "p/alien-berlin-white-45.jpg"], stock: 2, sw: ["#f2f2f2", "#3a3a3a"] },
      { c: "Black / Brown", img: "p/alien-berlin-brown.jpg", gallery: ["p/alien-berlin-brown.jpg", "p/alien-berlin-brown-45.jpg"], stock: 0, sw: ["#141414", "#7a4a24"] } ] },
  { id: "bones-2",        name: "Bones 2",        price: 33.90, colors: [{ c: null, img: "p/bones-2.jpg", stock: 1 }] },
  { id: "bruxelles-base", name: "Bruxelles Base", price: 29.90, colors: [
      { c: "Black", img: "p/bruxelles-base-black.jpg", gallery: ["p/bruxelles-base-black.jpg", "p/bruxelles-base-black-45.jpg"], stock: 3, sw: ["#141414", "#3a3a3a"] },
      { c: "Gold / Brown", img: "p/bruxelles-base-gold.jpg", gallery: ["p/bruxelles-base-gold.jpg", "p/bruxelles-base-gold-45.jpg"], stock: 2, sw: ["#d9cfae", "#7a4a24"] } ] },
  { id: "virginia",       name: "Virginia",       price: 33.90, fit: "p/virginia-fit.jpg", colors: [
      { c: "Gold / Brown",    img: "p/virginia-gold.jpg", gallery: ["p/virginia-gold.jpg", "p/virginia-gold-45.jpg"],     stock: 1, sw: ["#c8a96b", "#7a4f2a"] },
      { c: "Black / Green",   img: "p/virginia-black.jpg", gallery: ["p/virginia-black.jpg", "p/virginia-black-45.jpg"],    stock: 1, sw: ["#1a1a1a", "#3f5a45"] },
      { c: "Gunmetal / Grey", img: "p/virginia-gunmetal.jpg", gallery: ["p/virginia-gunmetal.jpg", "p/virginia-gunmetal-45.jpg"], stock: 1, sw: ["#5d5f63", "#2e2f32"] } ] },
  { id: "square-rider",   name: "Square Rider",   price: 33.90, colors: [
      { c: "Black", img: "p/square-rider-black.jpg", gallery: ["p/square-rider-black.jpg", "p/square-rider-black-45.jpg"], stock: 0, sw: ["#121212", "#3a3a3a"] },
      { c: "Caramel", img: "p/square-rider-caramel.jpg", gallery: ["p/square-rider-caramel.jpg", "p/square-rider-caramel-45.jpg"], stock: 3, sw: ["#8b4a24", "#4a5a48"] },
      { c: "White", img: "p/square-rider-white-45.jpg", stock: 1, sw: ["#f2f0ea", "#3a3a3a"] } ] },
  { id: "main-milan",     name: "Main Milan",     price: 33.90, colors: [
      { c: "Red",        img: "p/main-milan-red.jpg",  stock: 1, sw: ["#b3121c", "#2f2f2f"] },
      { c: "Grey",       img: "p/main-milan-grey.jpg", stock: 1, sw: ["#9b989a", "#d9d9d9"] },
      { c: "Aquamarine", img: "p/main-milan-aqua.jpg", stock: 1, sw: ["#b9d1c6", "#c9a79a"] } ] },
  { id: "tron",           name: "Tron",           price: 33.90, colors: [{ c: null, img: "p/tron-front.jpg", gallery: ["p/tron-front.jpg", "p/cycle.jpg"], stock: 1 }] },
  { id: "disco-cycle",    name: "Disco Cycle",    price: 19.90, was: 24.90, colors: [
      { c: "Black", img: "p/disco-cycle-black.jpg", gallery: ["p/disco-cycle-black.jpg", "p/disco-cycle-black-45.jpg"], stock: 0, sw: ["#141414", "#3b4a4e"] },
      { c: "Black / Silver Mirror", img: "p/disco-cycle-mirror-45.jpg", stock: 1, sw: ["#141414", "#b9bcc0"] },
      { c: "Brown", img: "p/disco-cycle-brown-45.jpg", stock: 2, sw: ["#4a2e18", "#7a4a24"] },
      { c: "Pink", img: "p/disco-cycle-pink-45.jpg", stock: 3, sw: ["#e8476a", "#f6b6c2"] },
      { c: "Purple / Blue", img: "p/disco-cycle-cold-45.jpg", stock: 3, sw: ["#a03ab8", "#4f82e6"] } ] },
  { id: "london-rider",   name: "London Rider",   price: 29.90, colors: [
      { c: "Black / Smoke", img: "p/london-rider-black.jpg", gallery: ["p/london-rider-black.jpg", "p/london-rider-black-45.jpg"], stock: 3, sw: ["#141414", "#3a3a3a"] },
      { c: "Dark Brown / Orange", img: "p/london-rider-black-brown-45.jpg", stock: 1, sw: ["#2e1c16", "#b5662a"] },
      { c: "Coffee / Pink", img: "p/london-rider-coffee-45.jpg", stock: 1, sw: ["#c2934f", "#eed3c6"] },
      { c: "Bronze / Smoke", img: "p/london-rider-bronze-45.jpg", stock: 0, sw: ["#7d706b", "#3a3a3a"] } ] }
];
// ANTEPRIMA: i modelli con preview: true (e le liveColors) si vedono solo aprendo il sito con ?preview=1 (resta attiva nella sessione; ?preview=0 la spegne).
var PREVIEW = (function(){ try { var q = location.search;
  if (/[?&]preview=1/.test(q)) sessionStorage.setItem("ussess_preview", "1");
  if (/[?&]preview=0/.test(q)) sessionStorage.removeItem("ussess_preview");
  return sessionStorage.getItem("ussess_preview") === "1"; } catch(e){ return /[?&]preview=1/.test(location.search); } })();
PRODUCTS = PRODUCTS.filter(function(p){ return PREVIEW || !p.preview; });
PRODUCTS.forEach(function(p){ if (!PREVIEW && p.liveColors) p.colors = p.liveColors; });
if (PREVIEW) document.addEventListener("DOMContentLoaded", function(){ var b = document.createElement("a"); b.href = "?preview=0"; b.className = "preview-badge"; b.textContent = "ANTEPRIMA \u00b7 esci"; document.body.appendChild(b); });
// FOTO FIT — galleria "Made for all of USS" in home. id = modello indossato (vuoto = non ancora assegnato).
// Il primo fit di ogni modello diventa anche il bottone "Fit" sulla sua scheda nel catalogo.
var FITS = [
  { img: "c/fit/fit-01.jpg", id: "alien-berlin" },
  { img: "c/fit/fit-02.jpg", id: "virginia" },
  { img: "c/fit/fit-03.jpg", id: "square-miami", name: "Square Miami" },
  { img: "c/fit/fit-04.jpg?v=2", id: "round-berlin", name: "Round Berlin" },
  { img: "c/fit/fit-05.jpg", id: "undulance" },
  { img: "c/fit/fit-06.jpg", id: "", name: "Nose XS" },
  { img: "c/fit/fit-07.jpg", id: "", name: "Nose XS" },
  { img: "c/fit/fit-08.jpg", id: "square-rider", name: "Venice Rider" },
  { g: "spikes", img: "c/fit/fit-09.jpg", id: "", name: "Over Ale" },
  { img: "c/fit/fit-10.jpg", id: "square-rider", name: "Venice Rider" },
  // 7 dic 2026 — nuove foto, online. full = foto intera verticale (si apre a schermo intero nella scheda prodotto).
  { img: "c/fit/fit-12.jpg", full: "c/fit/fit-12-full.jpg", id: "gotham-square" },
  { img: "c/fit/fit-13.jpg?v=3", full: "c/fit/fit-13-full.jpg", id: "alien-berlin", name: "Alien Berlin White" },
  // 9 dic 2026 — campagna Oslo Runner (Alaia, Nina, Alberto), online.
  { g: "studio", img: "c/fit/fit-14.jpg", full: "c/fit/fit-14-full.jpg", id: "oslo-runner", name: "Oslo Runner Black" },
  { g: "studio", img: "c/fit/fit-15.jpg", full: "c/fit/fit-15-full.jpg", id: "oslo-runner", name: "Oslo Runner Turquoise" },
  { g: "studio", img: "c/fit/fit-16.jpg", full: "c/fit/fit-16-full.jpg", id: "oslo-runner", name: "Oslo Runner Red" },
  { g: "studio", img: "c/fit/fit-17.jpg", full: "c/fit/fit-17-full.jpg", id: "oslo-runner", name: "Oslo Runner Black" },
  // 9 dic 2026 — foto fit riconosciute. Con preview: true quelle dei modelli ancora in anteprima.
  { g: "wall", img: "c/fit/fit-19.jpg", full: "c/fit/fit-19-full.jpg", id: "tron" },
  { g: "wall", img: "c/fit/fit-20.jpg", full: "c/fit/fit-20-full.jpg", id: "berlin-mask", name: "Berlin Mask Black" },
  { img: "c/fit/fit-23.jpg", full: "c/fit/fit-23-full.jpg", id: "wien", name: "Wien Grey / Clear" },
  { g: "bob", img: "c/fit/fit-25.jpg", full: "c/fit/fit-25-full.jpg", id: "venice-x", name: "Venice X Black / Yellow" },
  { g: "bob", img: "c/fit/fit-26.jpg", full: "c/fit/fit-26-full.jpg", id: "venice-x", name: "Venice X Black / Brown" },
  // fit-27: il ragazzo indossa gli XXL (non ancora sul sito): solo anteprima; quando gli XXL vanno online, mettere id del modello e togliere preview.
  { g: "wall", img: "c/fit/fit-27.jpg", full: "c/fit/fit-27-full.jpg", name: "XXL", preview: true },
  { g: "hood", img: "c/fit/fit-28.jpg", full: "c/fit/fit-28-full.jpg", id: "nose-26" },
  { g: "hood", img: "c/fit/fit-29.jpg", full: "c/fit/fit-29-full.jpg", id: "nose-26" },
  { g: "bob", img: "c/fit/fit-18.jpg", full: "c/fit/fit-18-full.jpg", id: "oslo-leonore", name: "Oslo Leonore Brown" },
  { g: "shaved", img: "c/fit/fit-21.jpg", full: "c/fit/fit-21-full.jpg", id: "virginia-square", name: "Virginia Square Silver" },
  { g: "shaved", img: "c/fit/fit-22.jpg", full: "c/fit/fit-22-full.jpg", id: "virginia-square", name: "Virginia Square Silver" },
  { img: "c/fit/fit-24.jpg", full: "c/fit/fit-24-full.jpg", id: "goth-berlin", name: "Goth Berlin Black" },
  // 13 dic 2026 — frame vintage (flash, grana 7%), espansi con Firefly. In anteprima finché non si conferma il modello: poi mettere id/name e togliere preview.
  { img: "c/fit/fit-30.jpg", full: "c/fit/fit-30-full.jpg", id: "nogy-square", name: "Nogy Square" },
  { img: "c/fit/fit-31.jpg", full: "c/fit/fit-31-full.jpg", id: "undulance", name: "Undulance" },
  { img: "c/fit/fit-32.jpg", full: "c/fit/fit-32-full.jpg", id: "antwerpen", name: "Antwerpen" },
  // 25 dic 2026 — nuove foto fit. Con preview: true quelle dei modelli ancora in anteprima.
  { g: "beach", img: "c/fit/fit-33.jpg", full: "c/fit/fit-33-full.jpg", id: "tokyo-26" },
  { g: "beach", img: "c/fit/fit-34.jpg", full: "c/fit/fit-34-full.jpg", id: "tokyo" },
  { g: "beach", img: "c/fit/fit-35.jpg", full: "c/fit/fit-35-full.jpg", id: "tokyo" },
  { g: "beach", img: "c/fit/fit-36.jpg", full: "c/fit/fit-36-full.jpg", id: "racing-foam" },
  { g: "bob", img: "c/fit/fit-37.jpg", full: "c/fit/fit-37-full.jpg", id: "virginia-x" },
  { img: "c/fit/fit-38.jpg", full: "c/fit/fit-38-full.jpg", id: "jewi-square" },
  { img: "c/fit/fit-39.jpg", full: "c/fit/fit-39-full.jpg", id: "gotham-square" },
  { img: "c/fit/fit-40.jpg", full: "c/fit/fit-40-full.jpg", id: "oslo-leonore" },
  { g: "paris", img: "c/fit/fit-41.jpg", full: "c/fit/fit-41-full.jpg", id: "jewi-square" },
  { g: "paris", img: "c/fit/fit-42.jpg", full: "c/fit/fit-42-full.jpg", id: "jewi-square" },
  { g: "spikes", img: "c/fit/fit-43.jpg", full: "c/fit/fit-43-full.jpg", id: "tron" },
  { g: "paris", img: "c/fit/fit-44.jpg", full: "c/fit/fit-44-full.jpg", id: "oslo-leonore" },
  { g: "paris", img: "c/fit/fit-45.jpg", full: "c/fit/fit-45-full.jpg", id: "jewi-square" },
  // 25 dic 2026 — secondo gruppo. fit-46 riconosciuta il 28 dic: Overale Square Brown.
  { img: "c/fit/fit-46.jpg", full: "c/fit/fit-46-full.jpg", id: "overale-square", name: "Overale Square Brown" },
  { g: "beach", img: "c/fit/fit-47.jpg", full: "c/fit/fit-47-full.jpg", id: "racing-foam" },
  { g: "pool", img: "c/fit/fit-48.jpg", full: "c/fit/fit-48-full.jpg", id: "venice-x" },
  { g: "pool", img: "c/fit/fit-49.jpg", full: "c/fit/fit-49-full.jpg", id: "venice-x" },
  { img: "c/fit/fit-50.jpg", full: "c/fit/fit-50-full.jpg", id: "tokyo-x" },
  { g: "beach", img: "c/fit/fit-51.jpg", full: "c/fit/fit-51-full.jpg", id: "tokyo" },
  { g: "beach", img: "c/fit/fit-52.jpg", full: "c/fit/fit-52-full.jpg", id: "tokyo-26" },
  { g: "beach", img: "c/fit/fit-53.jpg", full: "c/fit/fit-53-full.jpg", id: "tokyo" },
  { g: "beach", img: "c/fit/fit-54.jpg", full: "c/fit/fit-54-full.jpg", id: "tokyo" },
  // 28 dic 2026 — Main Oslo (online) e London, ex London Glass (online). full = taglio 1:1 per la scheda prodotto.
  { img: "c/fit/fit-55.jpg", full: "c/fit/fit-55-full.jpg", id: "main-oslo", name: "Main Oslo Black" },
  { img: "c/fit/fit-56.jpg", full: "c/fit/fit-56-full.jpg", id: "main-oslo", name: "Main Oslo Black / Yellow" },
  { img: "c/fit/fit-57.jpg", full: "c/fit/fit-57-full.jpg", id: "london", name: "London Orange" },
  { img: "c/fit/fit-58.jpg", full: "c/fit/fit-58-full.jpg", id: "london", name: "London Maculate" }
];
FITS = FITS.filter(function(f){ return PREVIEW || !f.preview; });   // le foto con preview: true si vedono solo con ?preview=1
FITS.forEach(function(f){ var p = f.id && product(f.id); if (p && !p.fit) p.fit = f.img; });
// SOSPESI: { id: "berlin-base", name: "Berlin Base", price: 19.90, was: 24.90, colors: [{ c: null, img: "p/berlin-base.jpg", stock: 1 }] }  (tolto il 27/11/2026)
// SOSPESI: { id: "bones", name: "Bones", price: null, colors: [{ c: null, img: "p/bones.jpg", stock: 0 }] }
var COLS = (window.matchMedia && matchMedia("(max-width:719px)").matches) ? 2 : 3; // 2 colonne su telefono
var VISIBLE = COLS === 2 ? 6 : 3; // quanti modelli a vista prima del "+"

// Spedizione: gratis in Italia; in Europa gratis da europeFreeFrom in su, altrimenti costa "europe" (euro). null = non ancora definito.
var SHIPPING = { italy: 0, europe: 11.90, europeFreeFrom: 59.99, world: 29.90, worldFreeFrom: 200 };

// true = negozio aperto (carrello e PayPal). false = solo vetrina: prodotti e prezzi, niente acquisto.
var SHOP_OPEN = true;

// Statistiche visite: token di Cloudflare Web Analytics (gratuito, senza cookie). Vuoto = disattivato.
var ANALYTICS = { cloudflareToken: "82007593d7064f9091ef8c5b37b64bcf" };

// Effetto 3D dei prodotti (oscillazione lenta). false = foto ferme.
var SWING = false;
/* ========================== */

var KEY = "ussess_cart_v2";
var memCart = [];
function readCart(){ try { var v = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? cleanCart(v) : []; } catch(e){ return memCart; } }
// Sicurezza: accetta dal carrello salvato solo id di prodotti esistenti e numeri interi (niente testo/HTML iniettato).
function cleanCart(v){ return v.filter(function(i){ return i && typeof i.id === "string" && product(i.id); })
  .map(function(i){ return { id: i.id, ci: Math.max(0, parseInt(i.ci, 10) || 0), qty: Math.min(99, Math.max(1, parseInt(i.qty, 10) || 1)) }; }); }
function writeCart(c){ memCart = c; try { localStorage.setItem(KEY, JSON.stringify(c)); } catch(e){} updateBadge(); }
function product(id){ if (id==="ow-square-miami") id="square-miami"; if (id==="tokyo-volt") id="tokyo"; if (id==="tokyo-25") id="tokyo-26"; for (var i=0;i<PRODUCTS.length;i++) if (PRODUCTS[i].id===id) return PRODUCTS[i]; return null; }
function color(p, ci){ return p.colors[ci] || null; }
function eur(n){ return n==null ? "\u2014" : "\u20AC " + (Math.round(n*100)/100).toFixed(2).replace(".", ","); }
function count(){ return readCart().reduce(function(s,i){ return s+i.qty; }, 0); }
function inCart(id, ci){ var q = 0; readCart().forEach(function(i){ if (i.id===id && i.ci===ci) q += i.qty; }); return q; }
function left(p, ci){ var v = color(p, ci); return v ? Math.max(0, v.stock - inCart(p.id, ci)) : 0; }
function soldOut(p){ return p.colors.every(function(v){ return v.stock <= 0; }); }
function itemName(p, ci){ var v = color(p, ci); return p.name + (v && v.c ? " \u2014 " + v.c : ""); }

function addToCart(id, ci){
  var p = product(id); if (!p || left(p, ci) <= 0) return false;
  var c = readCart(), f = null;
  c.forEach(function(i){ if (i.id===id && i.ci===ci) f=i; });
  if (f) f.qty++; else c.push({ id:id, ci:ci, qty:1 });
  writeCart(c);
  track("AddToCart", { content_ids: [cid(p, ci)], content_type: "product", content_name: itemName(p, ci), value: p.price, contents: [{ id: cid(p, ci), quantity: 1, item_price: p.price }] });
  return true;
}
function updateBadge(){
  var b = document.getElementById("badge"); if (!b) return;
  var n = count(); b.textContent = n; b.hidden = n===0;
}

/* menu */
function openMenu(){ document.getElementById("drawer").classList.add("open"); document.getElementById("overlay").classList.add("show"); }
function closeMenu(){ document.getElementById("drawer").classList.remove("open"); document.getElementById("overlay").classList.remove("show"); }

/* ---------- CATALOGO (home) ---------- */
function firstAvail(p){ for (var k=0;k<p.colors.length;k++) if (p.colors[k].stock > 0) return k; return 0; }
// Colore mostrato sulla scheda del catalogo: il primo (in ordine, il nero davanti) che ha la foto frontale, anche se esaurito.
function hasFront(v){ return !/-45\.jpg/.test(v.img); }
function cardColor(p){ for (var k=0;k<p.colors.length;k++) if (hasFront(p.colors[k])) return k; return firstAvail(p); }
function thumbHTML(p, ci){
  var v = p.colors[ci], h = "";
  var fitb = p.fit ? '<button type="button" class="fitbtn" aria-label="'+T("fit.aria")+'">Fit</button>' : '';
  if (v.gallery && v.gallery.length > 1) {
    h += '<div class="thumb gal"><div class="gal-track">';
    v.gallery.forEach(function(src, k){ h += '<img src="'+src+'" alt="'+itemName(p, ci)+' '+(k+1)+'/'+v.gallery.length+'" loading="lazy" draggable="false">'; });
    h += '</div><div class="gal-dots">';
    v.gallery.forEach(function(src, k){ h += '<button type="button" class="'+(k===0?'on':'')+'" data-k="'+k+'" aria-label="'+(k+1)+'/'+v.gallery.length+'"></button>'; });
    return h + '</div>' + fitb + '</div>';
  }
  return '<div class="thumb"><img src="'+v.img+'" alt="'+itemName(p, ci)+'" loading="lazy">' + fitb + '</div>';
}
function cardHTML(p){
  var ci = cardColor(p), v = p.colors[ci], h = "";
  h += thumbHTML(p, ci);
  h += '<div class="swatches">';
  if (p.colors.length > 1) {
    p.colors.forEach(function(x, k){
      h += '<button type="button" class="sw'+(k===ci?' on':'')+(x.stock<=0?' out':'')+'" data-ci="'+k+'" aria-label="'+x.c+'" title="'+x.c+'" style="--f:'+x.sw[0]+';--l:'+x.sw[1]+'"></button>';
    });
  }
  h += '</div>';
  h += '<div class="meta"><span class="name">'+p.name+'</span>' +
       '<span class="cname">'+(p.colors.length > 1 ? v.c : '&nbsp;')+'</span>' +
       '<span class="price">'+(p.was ? '<s>'+eur(p.was)+'</s> ' : '')+'<b>'+eur(p.price)+'</b></span></div>';
  if (SHOP_OPEN) h += '<button class="add" type="button" data-id="'+p.id+'">'+T("add.short")+'<span class="long">'+T("add.long")+'</span></button>';
  else if (soldOut(p)) h += '<span class="soldout">'+T("soldout")+'</span>';
  return h;
}
function setColor(card, p, ci){
  var v = p.colors[ci]; card.setAttribute("data-ci", ci); card.classList.remove("fit-on");
  var th = card.querySelector(".thumb"); th.insertAdjacentHTML("afterend", thumbHTML(p, ci)); th.parentNode.removeChild(th);
  card.querySelectorAll(".sw").forEach(function(s){ s.classList.toggle("on", +s.getAttribute("data-ci")===ci); });
  var cn = card.querySelector(".cname"); if (cn) cn.textContent = v.c;
  var fb = card.querySelector(".fitbtn"); if (fb) fb.classList.remove("on");
  refreshAdd(card, p);
}
function refreshAdd(card, p){
  var b = card.querySelector(".add"); if (!b) return;
  var ci = +card.getAttribute("data-ci"), ok = left(p, ci) > 0;
  b.disabled = !ok;
  b.innerHTML = ok ? T("add.short")+'<span class="long">'+T("add.long")+'</span>' : (color(p, ci).stock <= 0 ? T("soldout") : T("incart"));
}
function renderCatalog(){
  var grid = document.getElementById("grid"); if (!grid) return;
  if (SWING) document.documentElement.classList.add("swing");
  var more = document.createElement("div"); more.id = "more"; more.hidden = true; more.style.display = "contents";
  PRODUCTS.forEach(function(p, i){
    var a = document.createElement("article"); a.className = "card"; a.setAttribute("data-id", p.id); a.setAttribute("data-ci", cardColor(p));
    a.style.setProperty("--d", (-(i * 1.3) % 7) + "s");
    a.innerHTML = cardHTML(p);
    (i < VISIBLE ? grid : more).appendChild(a);
    refreshAdd(a, p);
  });
  grid.appendChild(more);
  var all = grid.querySelectorAll(".card"), last = all[all.length-1], n = all.length;
  if (n > VISIBLE && n % COLS === 1) last.classList.add("solo");
  grid.addEventListener("scroll", function(e){
    var tr = e.target; if (!tr.classList || !tr.classList.contains("gal-track")) return;
    var k = Math.round(tr.scrollLeft / tr.clientWidth);
    tr.parentNode.querySelectorAll(".gal-dots button").forEach(function(d, i){ d.classList.toggle("on", i === k); });
  }, true);
  grid.addEventListener("click", function(e){
    var card = e.target.closest(".card"); if (!card) return;
    var p = product(card.getAttribute("data-id"));
    var sw = e.target.closest(".sw"); if (sw) { setColor(card, p, +sw.getAttribute("data-ci")); return; }
    var tr = card.querySelector(".gal-track");
    var dot = e.target.closest(".gal-dots button");
    if (tr && dot) { tr.scrollTo({ left: tr.clientWidth * +dot.getAttribute("data-k"), behavior: "smooth" }); return; }
    var fb = e.target.closest(".fitbtn");
    if (fb) { var on = !card.classList.contains("fit-on"); card.classList.toggle("fit-on", on); fb.classList.toggle("on", on);
      var img = card.querySelector(".thumb img"), ci = +card.getAttribute("data-ci");
      img.src = on ? p.fit : p.colors[ci].img; return; }
    /* foto o nome del modello: apre la pagina prodotto sul colore scelto */
    if (!fb && (e.target.closest(".thumb") || e.target.closest(".name"))) { location.href = pdURL(p.id, +card.getAttribute("data-ci") || 0); return; }
    var b = e.target.closest(".add"); if (!b || b.disabled) return;
    if (addToCart(p.id, +card.getAttribute("data-ci"))) {
      b.classList.add("done"); b.textContent = T("add.done");
      setTimeout(function(){ b.classList.remove("done"); refreshAdd(card, p); }, 1400);
    }
  });
  if (!SHOP_OPEN) { var w = document.querySelector(".more-wrap");
    if (w) w.insertAdjacentHTML("afterend", '<p class="vetrina-note">'+T("shop.soon")+' <a href="contatti.html">'+T("nav.contact")+'</a></p>'); }
  var btn = document.getElementById("moreBtn"), lbl = document.getElementById("moreLabel");
  if (PRODUCTS.length <= VISIBLE && btn) { btn.parentNode.hidden = true; }
  if (btn) btn.addEventListener("click", function(){
    var open = more.hidden; more.hidden = !open; grid.classList.toggle("collapsed", !open);
    btn.textContent = open ? "\u2212" : "+"; lbl.textContent = open ? T("home.showLess") : T("home.showAll");
  });
  initFilters(grid, more);
}

/* ---------- FIT: Made for all of USS ---------- */
function renderFits(){
  var st = document.getElementById("fitStrip"); if (!st) return; var FL = mixFits(FITS);
  var n = FL.length, cur = 0, timer = null, visible = false, paused = false;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  st.className = "fit-sel"; st.removeAttribute("tabindex");
  st.innerHTML = '<div class="fs-stage">' + FL.map(function(f, i){
    var p = f.id ? product(f.id) : null;
    var cap = p ? '<a class="fit-tag" href="product.html?id='+p.id+'"><i></i>'+(f.name || p.name)+'</a>' : (f.name ? '<span class="fit-tag"><i></i>'+f.name+'</span>' : '');
    return '<figure data-i="'+i+'"><img src="'+f.img+'" width="1400" height="1007" loading="'+(i<3||i===n-1?'eager':'lazy')+'" decoding="async" alt="USSESS fit '+(i+1)+(f.name?' — '+f.name:(p?' — '+p.name:''))+'">'+cap+'</figure>';
  }).join("") + '</div>' +
  '<button type="button" class="fs-arr fs-prev" aria-label="'+T("camp.prev")+'"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>' +
  '<button type="button" class="fs-arr fs-next" aria-label="'+T("camp.next")+'"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>';
  var figs = [].slice.call(st.querySelectorAll("figure"));
  function draw(){
    figs.forEach(function(f, i){
      var o = ((i - cur) % n + n) % n; if (o > n/2) o -= n;   // giro circolare: -1 sinistra, 0 centro, +1 destra
      f.style.setProperty("--o", o); f.className = o === 0 ? "on" : (Math.abs(o) === 1 ? "side" : "off");
      f.setAttribute("aria-hidden", o === 0 ? "false" : "true");
    });
  }
  function go(d){ cur = ((cur + d) % n + n) % n; draw(); }
  // swipe automatico ogni 3 secondi: si ferma mentre la persona tocca o passa sopra, e quando la sezione non è sullo schermo
  function tick(){ clearTimeout(timer); if (reduce || paused || !visible) return; timer = setTimeout(function(){ go(1); tick(); }, 3000); }
  function user(d){ go(d); tick(); }
  st.querySelector(".fs-prev").addEventListener("click", function(){ user(-1); });
  st.querySelector(".fs-next").addEventListener("click", function(){ user(1); });
  st.addEventListener("click", function(e){ var f = e.target.closest("figure.side"); if (!f) return; e.preventDefault(); user(+f.style.getPropertyValue("--o")); });
  st.addEventListener("keydown", function(e){ if (e.key === "ArrowLeft") user(-1); if (e.key === "ArrowRight") user(1); });
  st.addEventListener("mouseenter", function(){ paused = true; tick(); });
  st.addEventListener("mouseleave", function(){ paused = false; tick(); });
  var x0 = null;
  st.addEventListener("touchstart", function(e){ x0 = e.touches[0].clientX; paused = true; tick(); }, { passive: true });
  st.addEventListener("touchend", function(e){ paused = false; if (x0 === null) { tick(); return; } var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) user(dx < 0 ? 1 : -1); else tick(); });
  if ("IntersectionObserver" in window) new IntersectionObserver(function(es){ visible = es[0].isIntersecting; tick(); }, { threshold: .4 }).observe(st);
  else { visible = true; }
  draw(); tick();
  // effetto glitch sul titolo
  var m = document.getElementById("fitsTitle"); if (m) m.setAttribute("data-text", m.textContent);
}

/* Foto fit mescolate a ogni visita. Stesso occhiale o stesso gruppo (g = stessa persona o stesso shooting) restano ad almeno 4 posti di distanza. */
function mixFits(src){
  var a = src.slice(), n = a.length, k, r, x;
  for (k = n - 1; k > 0; k--) { r = Math.floor(Math.random() * (k + 1)); x = a[k]; a[k] = a[r]; a[r] = x; }
  function same(p, q){ var m = p.id || p.name; return (m && m === (q.id || q.name)) || (p.g && p.g === q.g); }
  function cost(){ var c = 0; for (var i = 0; i < n; i++) for (var d = 1; d <= 3 && d < n; d++) if (same(a[i], a[(i + d) % n])) c += d === 1 ? 20 : 4 - d; return c; }
  var best = cost();
  for (var t = 0; t < 6000 && best > 0; t++) {   // scambia due foto a caso e tiene lo scambio solo se l'ordine non peggiora
    k = Math.floor(Math.random() * n); r = Math.floor(Math.random() * n);
    x = a[k]; a[k] = a[r]; a[r] = x; var c = cost();
    if (c <= best) best = c; else { x = a[k]; a[k] = a[r]; a[r] = x; }
  }
  return a;
}

/* ---------- FILTRI CATALOGO ---------- */
// Famiglia colore dei modelli con un solo colore (c: null). Per i modelli con più colori si ricava dal nome del colore.
var TONE = { "milan-xl": "brown", "alien-berlin": "black", "bones-2": "silver", "bruxelles-base": "black",
             "berlin-base": "black", "tron": "silver", "disco-cycle": "black", "london-rider": "black" };
var FAMS = [["black","#141414"],["silver","#c9cbce"],["brown","#6b3f1f"],["blue","#1f6fd0"],["green","#4f6b3a"],
            ["gold","#c8a96b"],["red","#b3121c"],["orange","#c2521c"],["pink","#f2b8c6"],["cream","#efe6cf"]];
function famOf(p, v){
  if (!v.c) return TONE[p.id] || null;
  var n = v.c.split("/")[0].toLowerCase();
  if (/black/.test(n)) return "black"; if (/silver|grey|gray|gunmetal/.test(n)) return "silver";
  if (/brown|tortoise|caramel|coffee|maculate|wood/.test(n)) return "brown"; if (/blue|cloud/.test(n)) return "blue";
  if (/green|olive|aqua/.test(n)) return "green"; if (/gold/.test(n)) return "gold"; if (/red/.test(n)) return "red";
  if (/orange/.test(n)) return "orange"; if (/pink|purple|lilac/.test(n)) return "pink"; if (/cream|sand|white|beige/.test(n)) return "cream";
  return null;
}
function bucketOf(x){ return x < 25 ? "p1" : (x <= 30 ? "p2" : "p3"); }
/* Categorie del menu Shop (una per modello). Modelli non elencati: compaiono solo in "Tutti gli occhiali". */
var CATS = [["sport","Sport"],["cateye","Cat-eye"],["square","Square"],["oval","Oval"]];
var CAT = {
  sport:  ["tokyo-26","tokyo","tokyo-x","oslo-runner","racing-foam","oregon-mountains","oregon-wood","zurich","spidey","wien","alien-berlin",
           "disco-cycle","london-rider","tron-26","gotham-square","goth-berlin","nose-26","tron","bones-2","berlin-mask","undulance","round-miami","moscow","nice-fw","nice-tr"],
  cateye: ["london","milan-xl","brixton-main","venice-x","virginia-x","virginia","oslo-leonore","gotham-slim"],
  square: ["overale-square","brixton-x","jewi-square","square-milan","nogy-square","square-miami","square-rider","bruxelles-base","virginia-square"],
  oval:   ["belgrade","round-coyote-90","main-oslo","antwerpen","tokyo-wide","main-milan","round-berlin"]
};
function catOf(id){ for (var k in CAT) if (CAT[k].indexOf(id) >= 0) return k; return ""; }
var FILT = { sort: "", fam: {}, price: {}, cat: (function(){ var m = /[?&]cat=([a-z]+)/.exec(location.search); return m && CAT[m[1]] ? m[1] : ""; })() };
function nActive(){ return (FILT.sort ? 1 : 0) + (FILT.cat ? 1 : 0) + Object.keys(FILT.fam).length + Object.keys(FILT.price).length; }
function initFilters(grid, more){
  var fbtn = document.getElementById("fbtn"), panel = document.getElementById("fpanel"); if (!fbtn || !panel) return;
  var cards = [].slice.call(grid.querySelectorAll(".card")), wrap = document.querySelector(".more-wrap");
  var fams = {}, bks = {};
  PRODUCTS.forEach(function(p){ bks[bucketOf(p.price)] = 1; p.colors.forEach(function(v){ var f = famOf(p, v); if (f) fams[f] = 1; }); });
  function chip(group, val, label, dot){ return '<button type="button" class="chip" data-g="'+group+'" data-v="'+val+'">' +
    (dot ? '<i style="background:'+dot+'"></i>' : '') + label + '</button>'; }
  var h = '<div class="fgroup"><span class="flabel">Shop</span><div class="chips">' + chip("cat", "", T("cat.all"));
  CATS.forEach(function(c){ h += chip("cat", c[0], c[1]); });
  h += '</div></div>';
  h += '<div class="fgroup"><span class="flabel">'+T("f.sort")+'</span><div class="chips">' +
    chip("sort", "", T("f.featured")) + chip("sort", "asc", T("f.priceAsc")) + chip("sort", "desc", T("f.priceDesc")) + '</div></div>';
  h += '<div class="fgroup"><span class="flabel">'+T("f.color")+'</span><div class="chips">';
  FAMS.forEach(function(f){ if (fams[f[0]]) h += chip("fam", f[0], T("c."+f[0]), f[1]); });
  h += '</div></div><div class="fgroup"><span class="flabel">'+T("f.price")+'</span><div class="chips">';
  ["p1","p2","p3"].forEach(function(b){ if (bks[b]) h += chip("price", b, T("f."+b)); });
  h += '</div></div><div class="ffoot"><span id="fres"></span><button type="button" class="freset" id="freset">'+T("f.reset")+'</button></div>';
  panel.innerHTML = h;
  var empty = document.createElement("p"); empty.className = "fempty"; empty.hidden = true; empty.textContent = T("f.none");
  grid.parentNode.insertBefore(empty, grid.nextSibling);

  function open(on){ panel.hidden = !on; fbtn.setAttribute("aria-expanded", on ? "true" : "false"); fbtn.classList.toggle("open", on); }
  fbtn.addEventListener("click", function(){ open(panel.hidden); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !panel.hidden) open(false); });
  panel.addEventListener("click", function(e){
    if (e.target.closest("#freset")) { FILT = { sort: "", fam: {}, price: {}, cat: "" }; apply(); return; }
    var c = e.target.closest(".chip"); if (!c) return;
    var g = c.getAttribute("data-g"), v = c.getAttribute("data-v");
    if (g === "sort") FILT.sort = v;
    else if (g === "cat") FILT.cat = v;
    else { if (FILT[g][v]) delete FILT[g][v]; else FILT[g][v] = 1; }
    apply();
  });

  function setSolo(list){
    cards.forEach(function(c){ c.classList.remove("solo"); });
    var n = list.length; if (n > 1 && n % COLS === 1) list[n-1].classList.add("solo");
  }
  function apply(){
    panel.querySelectorAll(".chip").forEach(function(c){
      var g = c.getAttribute("data-g"), v = c.getAttribute("data-v");
      c.classList.toggle("on", g === "sort" || g === "cat" ? FILT[g] === v : !!FILT[g][v]);
    });
    var h2 = document.querySelector("#shop h2"); if (h2) h2.textContent = FILT.cat ? CATS.filter(function(c){ return c[0] === FILT.cat; })[0][1] : T("home.catalog");
    try { var u = new URL(location.href); if (FILT.cat) u.searchParams.set("cat", FILT.cat); else u.searchParams.delete("cat"); history.replaceState(null, "", u); } catch (e) {}
    var famOn = Object.keys(FILT.fam).length, priceOn = Object.keys(FILT.price).length, n = nActive();
    var fc = document.getElementById("fcount"); fc.hidden = !n; fc.textContent = n;
    if (!n) {   // nessun filtro: catalogo come all'inizio (3 modelli + "Mostra tutto")
      cards.forEach(function(c, i){ c.hidden = false; (i < VISIBLE ? grid : more).appendChild(c); });
      grid.appendChild(more); grid.classList.toggle("collapsed", more.hidden);
      if (wrap) wrap.hidden = PRODUCTS.length <= VISIBLE; empty.hidden = true;
      setSolo(cards);
      document.getElementById("fres").textContent = T("home.models", { n: PRODUCTS.length });
      return;
    }
    var list = cards.filter(function(c){
      var p = product(c.getAttribute("data-id"));
      if (FILT.cat && catOf(p.id) !== FILT.cat) return false;
      if (priceOn && !FILT.price[bucketOf(p.price)]) return false;
      if (famOn && !p.colors.some(function(v){ return FILT.fam[famOf(p, v)]; })) return false;
      return true;
    });
    if (FILT.sort) list.sort(function(a, b){ var d = product(a.getAttribute("data-id")).price - product(b.getAttribute("data-id")).price;
      return FILT.sort === "asc" ? d : -d; });
    cards.forEach(function(c){ c.hidden = list.indexOf(c) < 0; grid.insertBefore(c, more); });
    list.forEach(function(c){ grid.insertBefore(c, more); });
    grid.classList.remove("collapsed"); if (wrap) wrap.hidden = true;
    if (famOn) list.forEach(function(c){   // mostra il colore filtrato (meglio se disponibile)
      var p = product(c.getAttribute("data-id")), cur = +c.getAttribute("data-ci"), best = -1;
      p.colors.forEach(function(v, k){ if (FILT.fam[famOf(p, v)] && (best < 0 || (p.colors[best].stock <= 0 && v.stock > 0))) best = k; });
      if (best >= 0 && best !== cur && !(FILT.fam[famOf(p, p.colors[cur])] && p.colors[cur].stock > 0)) setColor(c, p, best);
    });
    setSolo(list); empty.hidden = list.length > 0;
    document.getElementById("fres").textContent = T("home.models", { n: list.length });
  }
  apply();
}

/* banda loghi in movimento */
function ticker(){
  var t = document.getElementById("ticker"); if (!t) return;
  var u = "", k; for (k = 0; k < 7; k++) u += '<img src="u-black.png" alt="" class="' + (k === 0 || k === 6 ? "" : "mid") + '" style="transform:translateZ(' + ((k - 3) * 0.6) + 'px)">';
  var one = "", i; for (i = 0; i < 10; i++) one += '<img class="lg" src="logo-black.png" alt=""><span class="u3d-wrap"><span class="u3d">' + u + '</span></span>';
  t.innerHTML = '<div class="ticker-set">' + one + '</div><div class="ticker-set">' + one + '</div>';
}

/* logo in alto: render 3D che gira */
function logo3d(){
  var img = document.querySelector(".logo-link .logo-img"); if (!img) return;
  var w = document.createElement("span"); w.className = "logo3d-wrap";
  var h = '<span class="logo3d">', k;
  for (k = 0; k < 7; k++) h += '<img src="logo.png" alt="' + (k === 0 ? "USSESS" : "") + '" class="' + (k === 0 || k === 6 ? "" : "mid") + '" style="transform:translateZ(' + ((k - 3) * 0.55) + 'px)">';
  w.innerHTML = h + "</span>";
  img.parentNode.replaceChild(w, img);
}

/* statistiche visite (Cloudflare Web Analytics, senza cookie) */
function analytics(){
  if (!ANALYTICS.cloudflareToken || location.protocol === "file:") return;
  var s = document.createElement("script"); s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: ANALYTICS.cloudflareToken }));
  document.head.appendChild(s);
}

/* video hero: rispetta chi ha ridotto le animazioni */
function heroVideo(){
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  ["heroVideo","bwVideo"].forEach(function(id){
    var v = document.getElementById(id); if (!v) return;
    /* se il video AI non c'è ancora, ripiega sul video b/n */
    if (id === "heroVideo") {
      var fallback = function(){ if (v.getAttribute("src") !== "hero.mp4") { v.setAttribute("poster","hero-poster.jpg"); v.src = "hero.mp4"; if (!reduce) v.play().catch(function(){}); } };
      v.addEventListener("error", fallback, true);
      if (v.error) fallback();
    }
    if (reduce) { v.removeAttribute("autoplay"); v.pause(); return; }
    var p = v.play(); if (p && p.catch) p.catch(function(){});
  });
}

/* ---------- CODICI SCONTO ----------
   I codici non sono scritti in chiaro: c'è solo l'impronta SHA-256 di "ussess:" + CODICE (in maiuscolo).
   pct = sconto in % solo sugli occhiali (non sulla spedizione). until = scadenza (millisecondi), null = senza scadenza.
   Per aggiungerne uno: node -e "console.log(require('crypto').createHash('sha256').update('ussess:CODICE').digest('hex'))" */
var PROMOS = [
  { h: "df5ff3a7e05645b1b09c239b20f2d345fdaf8592da44ac0829794c9ac1e02b8f", pct: 10, until: null },
  { h: "fef55b959709ae24fea17096e3f9dcee8d0ce31425e724016b16109740dca659", pct: 15, until: null },
  { h: "afca5d22ebc7293582d02af437f99a1ad053a0b1b23cdd4c1fcb59422900c10f", pct: 10, until: null },   // ringraziamento recensioni, solo via email
  { h: "607c3a5337a650fa32f14c2f28cc41d930d5eb44609c05b8b57c368bd41ffa44", pct: 25, until: 1801436400000 }   // fino al 31/01/2027
];
var PKEY = "ussess_promo_v1", memPromo = null;
function readPromo(){ var v; try { v = JSON.parse(localStorage.getItem(PKEY) || "null"); } catch(e){ v = memPromo; }
  if (!v) return null; var p = PROMOS.filter(function(x){ return x.h === v.h; })[0];
  if (!p || (p.until && Date.now() > p.until)) return null; return { code: v.code, pct: p.pct }; }
function writePromo(v){ memPromo = v; try { if (v) localStorage.setItem(PKEY, JSON.stringify(v)); else localStorage.removeItem(PKEY); } catch(e){} }
function sha256hex(s){ return crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)).then(function(b){
  return Array.prototype.map.call(new Uint8Array(b), function(x){ return ("0" + x.toString(16)).slice(-2); }).join(""); }); }
function promoClicks(){
  var inp = document.getElementById("promo"), btn = document.getElementById("promoBtn"), msg = document.getElementById("promoMsg");
  if (!inp || !btn) return;
  function apply(){
    var code = inp.value.trim().toUpperCase(); if (!code) return;
    if (!window.crypto || !crypto.subtle) { msg.textContent = T("cart.promoBad"); return; }
    sha256hex("ussess:" + code).then(function(h){
      var p = PROMOS.filter(function(x){ return x.h === h; })[0];
      if (!p || (p.until && Date.now() > p.until)) { msg.textContent = T("cart.promoBad"); return; }
      writePromo({ h: h, code: code }); inp.value = ""; renderCart();
    });
  }
  btn.addEventListener("click", apply);
  inp.addEventListener("keydown", function(e){ if (e.key === "Enter") { e.preventDefault(); apply(); } });
  msg.addEventListener("click", function(e){ if (e.target.closest("[data-a=promo-rm]")) { writePromo(null); renderCart(); } });
}

/* ---------- CARRELLO ---------- */
function renderCart(){
  var box = document.getElementById("items"); if (!box) return;
  var c = readCart().filter(function(i){ var p = product(i.id); return p && color(p, i.ci); });
  // non superare lo stock disponibile
  c.forEach(function(i){ var v = color(product(i.id), i.ci); i.qty = Math.min(i.qty, Math.max(0, v.stock)); });
  c = c.filter(function(i){ return i.qty > 0; });
  box.innerHTML = "";
  var total = 0, missing = false, n = 0;
  c.forEach(function(i){
    var p = product(i.id), v = color(p, i.ci); n += i.qty;
    if (p.price == null) missing = true; else total += p.price * i.qty;
    var full = i.qty >= v.stock;
    var row = document.createElement("div"); row.className = "item";
    row.innerHTML = '<div class="thumb"><img src="'+v.img+'" alt="'+itemName(p, i.ci)+'"></div>' +
      '<div class="info"><div class="nm">'+p.name+'</div><div class="vr">'+(v.c || T("cart.sunglasses"))+'</div>' +
      '<div class="qty"><button type="button" data-a="dec" data-id="'+p.id+'" data-ci="'+i.ci+'" aria-label="'+T("cart.dec")+'">&minus;</button><span>'+i.qty+'</span>' +
      '<button type="button" data-a="inc" data-id="'+p.id+'" data-ci="'+i.ci+'" aria-label="'+T("cart.inc")+'"'+(full?' disabled':'')+'>+</button></div>' +
      (full ? '<div class="last">'+T("cart.last")+'</div>' : '') + '</div>' +
      '<div class="right"><div class="pr">'+(p.price==null ? "\u2014" : eur(p.price*i.qty))+'</div>' +
      '<button class="rm" type="button" data-a="rm" data-id="'+p.id+'" data-ci="'+i.ci+'">'+T("cart.remove")+'</button></div>';
    box.appendChild(row);
  });
  var empty = c.length === 0;
  document.getElementById("empty").hidden = !empty;
  document.getElementById("summary").hidden = empty;
  document.getElementById("pay").hidden = empty;
  document.getElementById("sub").textContent = n + " " + (n===1 ? T("cart.item") : T("cart.items"));
  var promo = readPromo(), disc = (!missing && promo) ? Math.round(total * promo.pct) / 100 : 0;
  var dr = document.getElementById("discRow"), pm = document.getElementById("promoMsg");
  if (dr) { dr.hidden = !disc; document.getElementById("disc").textContent = "\u2212" + eur(disc); document.getElementById("discLbl").textContent = T("cart.discount") + (promo ? " " + promo.code : ""); }
  if (pm) pm.innerHTML = promo ? T("cart.promoOk", { c: promo.code, p: promo.pct }) + ' <button type="button" class="promo-rm" data-a="promo-rm">' + T("cart.remove") + '</button>' : "";
  var dest = readDest(), sel = document.getElementById("dest"); if (sel) sel.value = dest;
  var cn = document.getElementById("customsNote"); if (cn) cn.hidden = dest !== "world";
  var ship = null;
  if (!missing) ship = dest === "it" ? SHIPPING.italy : dest === "world" ? (total - disc >= SHIPPING.worldFreeFrom ? 0 : SHIPPING.world) : (total - disc >= SHIPPING.europeFreeFrom ? 0 : SHIPPING.europe);
  var shipMissing = !missing && ship == null;
  document.getElementById("ship").textContent = missing ? "\u2014" : (ship == null ? T("cart.tbd") : (ship === 0 ? T("cart.free") : eur(ship)));
  document.getElementById("subtotal").textContent = missing ? "\u2014" : eur(total);
  document.getElementById("total").textContent = (missing || shipMissing) ? "\u2014" : eur(total - disc + ship);
  setupPay(empty ? null : { total: total, disc: disc, ship: ship || 0, missing: missing || shipMissing, items: c });
}
var DKEY = "ussess_dest_v1", memDest = "it";
function readDest(){ try { return localStorage.getItem(DKEY) || "it"; } catch(e){ return memDest; } }
function cartClicks(){
  var box = document.getElementById("items"); if (!box) return;
  var sel = document.getElementById("dest");
  if (sel) sel.addEventListener("change", function(){ memDest = sel.value; try { localStorage.setItem(DKEY, sel.value); } catch(e){} renderCart(); });
  box.addEventListener("click", function(e){
    var b = e.target.closest("button[data-a]"); if (!b) return;
    var id = b.getAttribute("data-id"), ci = +b.getAttribute("data-ci"), a = b.getAttribute("data-a"), c = readCart();
    c = c.map(function(i){ if (i.id===id && i.ci===ci){ var v = color(product(id), ci);
           if (a==="inc") i.qty = Math.min(v.stock, i.qty+1); if (a==="dec") i.qty = Math.max(1, i.qty-1); } return i; })
         .filter(function(i){ return !(a==="rm" && i.id===id && i.ci===ci); });
    writeCart(c); renderCart();
  });
}

/* ---------- PAYPAL ---------- */
var sdkState = "idle", lastOrder = null;
function payNote(t){ var n = document.getElementById("payNote"); if (n) n.textContent = t; }
function setupPay(order){
  var slot = document.getElementById("paypal-buttons"); if (!slot) return;
  lastOrder = order;
  slot.innerHTML = "";
  if (!order) return;
  if (order.missing){ payNote(T("pay.missing")); return; }
  if (!PAYPAL.clientId){ payNote(T("pay.soon")); return; }
  payNote(T("pay.secure"));
  loadSdk(function(){ renderButtons(order); });
}
function loadSdk(cb){
  if (window.paypal) return cb();
  if (sdkState === "loading") return;
  sdkState = "loading";
  var s = document.createElement("script");
  s.src = "https://www.paypal.com/sdk/js?client-id=" + encodeURIComponent(PAYPAL.clientId) + "&currency=" + PAYPAL.currency + "&intent=capture&locale=" + ({ it: "it_IT", en: "en_GB", nl: "nl_NL", fr: "fr_FR" }[LANG] || "it_IT");
  s.onload = function(){ sdkState = "ready"; if (lastOrder && !lastOrder.missing) renderButtons(lastOrder); };
  s.onerror = function(){ sdkState = "error"; payNote(T("pay.preview")); };
  document.head.appendChild(s);
}
function renderButtons(order){
  if (!window.paypal) return;
  var items = order.items.map(function(i){ var p = product(i.id);
    return { name: itemName(p, i.ci), quantity: String(i.qty), unit_amount: { currency_code: PAYPAL.currency, value: p.price.toFixed(2) } }; });
  var dsc = order.disc || 0, sub = order.total.toFixed(2), shp = order.ship.toFixed(2), tot = (order.total - dsc + order.ship).toFixed(2);
  var brk = { item_total: { currency_code: PAYPAL.currency, value: sub }, shipping: { currency_code: PAYPAL.currency, value: shp } };
  if (dsc > 0) brk.discount = { currency_code: PAYPAL.currency, value: dsc.toFixed(2) };
  window.paypal.Buttons({
    style: { layout: "vertical", color: "white", shape: "rect", label: "paypal" },
    createOrder: function(d, actions){
      track("InitiateCheckout", { content_ids: order.items.map(function(i){ return cid(product(i.id), i.ci); }), content_type: "product", contents: contentsOf(order.items), num_items: order.items.reduce(function(s,i){ return s+i.qty; }, 0), value: +tot });
      return actions.order.create({ purchase_units: [{ description: "USSESS Eyewear", items: items,
        amount: { currency_code: PAYPAL.currency, value: tot, breakdown: brk } }] });
    },
    onApprove: function(d, actions){
      return actions.order.capture().then(function(det){
        track("Purchase", { content_ids: order.items.map(function(i){ return cid(product(i.id), i.ci); }), content_type: "product", contents: contentsOf(order.items), num_items: order.items.reduce(function(s,i){ return s+i.qty; }, 0), value: +tot }, det && det.id ? { eventID: "pp_" + det.id } : {});
        writeCart([]); writePromo(null);
        document.querySelector(".page").innerHTML = '<h1>'+T("thanks.title")+'</h1><p class="sub">'+T("thanks.sub")+'</p>' +
          '<p>'+T("thanks.code")+': <strong>' + (det && det.id ? det.id : "") + '</strong></p><p><a class="btn" href="index.html">'+T("cart.back")+'</a></p>';
      });
    },
    onError: function(){ payNote(T("pay.error")); }
  }).render("#paypal-buttons");
}

function copyText(id, btn){
  var t = document.getElementById(id).textContent.trim();
  function ok(){ btn.textContent = T("contact.copied"); setTimeout(function(){ btn.textContent = T("contact.copy"); }, 1400); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function(){ sel(id); });
  else sel(id);
}
function sel(id){ var r = document.createRange(); r.selectNodeContents(document.getElementById(id)); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }

/* ---------- META PIXEL (solo con consenso) ----------
   Pixel "USSESS META" del portafoglio Ussess. Si carica SOLO se il visitatore accetta il banner (GDPR).
   ID contenuto = id modello + "_" + indice colore (es. "main-oslo_0"): lo stesso usato nel catalogo Meta (catalog.csv). */
var META = { pixelId: "469748202730008" };
var CKEY = "ussess_consent_v1";
function consent(){ try { return localStorage.getItem(CKEY); } catch(e){ return null; } }
function setConsent(v){ try { localStorage.setItem(CKEY, v); } catch(e){} }
var pixelOn = false;
function loadPixel(){
  if (pixelOn || !META.pixelId || location.protocol === "file:") return;
  pixelOn = true;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', META.pixelId);
  fbq('track', 'PageView');
  pendingEv.splice(0).forEach(function(a){ fbq('track', a[0], a[1], a[2]); });
}
var pendingEv = [];
// track: invia l'evento se c'è il consenso; se il pixel non è ancora caricato lo mette in coda
function track(name, params, opts){
  var c = consent(); if (c === "no") return;
  params = params || {}; params.currency = "EUR";
  // scelta non ancora fatta: l'evento resta in attesa e parte solo se il visitatore accetta
  if (c !== "yes") { pendingEv.push([name, params, opts || {}]); return; }
  if (!pixelOn) { pendingEv.push([name, params, opts || {}]); loadPixel(); return; }
  fbq('track', name, params, opts || {});
}
function cid(p, ci){ return p.id + "_" + ci; }
function contentsOf(items){ return items.map(function(i){ var p = product(i.id); return { id: cid(p, i.ci), quantity: i.qty, item_price: p.price }; }); }
function cookieBanner(){
  if (!META.pixelId || consent() || document.getElementById("ck")) return;
  var d = document.createElement("div"); d.id = "ck"; d.className = "ck"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Cookie");
  d.innerHTML = '<p>' + T("ck.text") + ' <a href="policy.html#cookie">' + T("ck.more") + '</a></p>' +
    '<div class="ck-b"><button type="button" class="ck-yes">' + T("ck.yes") + '</button><button type="button" class="ck-no">' + T("ck.no") + '</button></div>';
  document.body.appendChild(d);
  d.querySelector(".ck-yes").onclick = function(){ setConsent("yes"); d.remove(); loadPixel(); };
  d.querySelector(".ck-no").onclick = function(){ setConsent("no"); pendingEv.length = 0; d.remove(); };
}
// riapre il banner (link "gestisci i cookie" nella policy); se il pixel era attivo, ricarica la pagina per spegnerlo
function cookiePrefs(){ var was = consent(); try { localStorage.removeItem(CKEY); } catch(e){}
  if (was === "yes" && pixelOn) { setConsent("no"); location.reload(); return; } cookieBanner(); }
/* BANDA PROMO IN ALTO (scorre): codice WELCOME10, tocca per copiare */
var PROMO_CODE = "WELCOME10";
function promoBar(){
  var h = document.querySelector(".site-header"); if (!h || document.querySelector(".promo-bar")) return;
  var b = document.createElement("button"); b.type = "button"; b.className = "promo-bar"; b.setAttribute("aria-label", T("promo.text") + ". " + T("promo.copy"));
  var item = '<span class="pb-item">' + T("promo.text").replace(PROMO_CODE, '<b>' + PROMO_CODE + '</b>') + '</span><span class="pb-dot" aria-hidden="true"></span>';
  var set = '<span class="pb-set" aria-hidden="true">' + item + item + item + item + '</span>';
  b.innerHTML = '<span class="pb-track">' + set + set + '</span>';
  b.addEventListener("click", function(){
    var done = function(){ var t = document.createElement("div"); t.className = "pb-toast"; t.textContent = T("promo.copied"); document.body.appendChild(t); setTimeout(function(){ t.remove(); }, 2200); };
    try { navigator.clipboard.writeText(PROMO_CODE).then(done, done); } catch(e){ done(); }
  });
  h.parentNode.insertBefore(b, h); document.body.classList.add("has-promo");
}
function pixelStart(){ if (consent() === "yes") loadPixel(); else cookieBanner(); }

document.addEventListener("DOMContentLoaded", function(){
  promoBar(); updateBadge(); logo3d(); ticker(); renderCatalog(); renderFits(); heroVideo(); renderCart(); cartClicks(); promoClicks(); analytics(); pixelStart();
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
});

/* Campaign strip */
(function(){
  var s = document.getElementById("campStrip"); if (!s) return;
  var prev = document.getElementById("campPrev"), next = document.getElementById("campNext"),
      prog = document.getElementById("campProg"), cnt = document.getElementById("campCount"), figs = s.querySelectorAll("figure");
  function pad(n){ return (n < 10 ? "0" : "") + n; }
  function upd(){
    var max = s.scrollWidth - s.clientWidth, x = s.scrollLeft;
    prog.style.width = (max > 0 ? Math.max(8, x / max * 100) : 100) + "%";
    var idx = 0; for (var i = 0; i < figs.length; i++){ if (figs[i].offsetLeft - s.offsetLeft <= x + 40) idx = i; }
    if (x >= max - 4) idx = figs.length - 1;
    cnt.textContent = pad(idx + 1) + " / " + pad(figs.length);
    prev.disabled = x <= 4; next.disabled = x >= max - 4;
  }
  function go(d){ s.scrollBy({ left: d * s.clientWidth * 0.8, behavior: "smooth" }); }
  prev.addEventListener("click", function(){ go(-1); }); next.addEventListener("click", function(){ go(1); });
  s.addEventListener("keydown", function(e){ if (e.key === "ArrowRight"){ go(1); e.preventDefault(); } if (e.key === "ArrowLeft"){ go(-1); e.preventDefault(); } });
  s.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd);
  s.querySelectorAll("img").forEach(function(im){ im.addEventListener("load", upd); });
  upd();
  document.querySelectorAll("[data-goto]").forEach(function(a){
    a.addEventListener("click", function(e){
      var card = document.querySelector('.card[data-id="' + a.getAttribute("data-goto") + '"]'); if (!card) return;
      e.preventDefault();
      var mb = document.getElementById("moreBtn");
      if (card.offsetParent === null && mb && mb.offsetParent !== null) mb.click();
      setTimeout(function(){ card.scrollIntoView({ behavior: "smooth", block: "center" }); card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash"); }, 60);
    });
  });
})();

/* ---------- PIT STOP: tag "lens references" sulle foto ---------- */
// Foto della campagna -> occhiale indossato. x/y = posizione del tag in % (lontano dal soggetto). ci = colore.
var TAGS = {
  "01": [{ id: "brixton-main", ci: 1, x: 80, y: 70 }],
  "02": [{ id: "brixton-main", ci: 1, x: 16, y: 80 }],
  "03": [{ id: "brixton-main", ci: 0, x: 16, y: 74 }],
  "04": [{ id: "square-milan", ci: 1, x: 20, y: 46 }],
  "05": [{ id: "square-milan", ci: 1, x: 78, y: 80 }],
  "06": [{ id: "square-milan", ci: 1, x: 70, y: 24 }],
  "07": [{ id: "virginia-x",   ci: 0, x: 24, y: 84 }],
  "10": [{ id: "virginia-x",   ci: 0, x: 82, y: 86 }],
  "12": [{ id: "wien",         ci: 0, x: 22, y: 90 }, { id: "virginia-x", ci: 0, x: 80, y: 92 }],
  "13": [{ id: "venice-x",     ci: 0, x: 74, y: 88 }],
  "14": [{ id: "venice-x",     ci: 1, x: 72, y: 90 }],
  "15": [{ id: "venice-x",     ci: 0, x: 86, y: 86 }],
  "16": [{ id: "venice-x",     ci: 0, x: 76, y: 90 }],
  "17": [{ id: "virginia-x",   ci: 0, x: 82, y: 82 }]
};
var LB_IDS = ["brixton-main", "square-milan", "venice-x", "wien", "virginia-x"];
// Ogni modello online ha la sua pagina /products/<id>/ (generata da tools/seo.js); product.html?id= resta valido per i vecchi link e per l'anteprima.
function pdURL(id, ci){ var p = product(id); return p && !p.preview ? "products/" + encodeURIComponent(p.id) + "/" + (ci ? "?c=" + ci : "") : "product.html?id=" + encodeURIComponent(id) + (ci ? "&c=" + ci : ""); }
var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 7.5-6.2 1.6L10 19z"/></svg>';
function tagFigures(root){
  (root || document).querySelectorAll("img[src*='pitstop-']").forEach(function(img){
    var m = img.getAttribute("src").match(/pitstop-(\d\d)\.jpg/); if (!m || !TAGS[m[1]]) return;
    var fig = img.parentNode; if (fig.classList.contains("tg")) return;
    fig.classList.add("tg");
    TAGS[m[1]].forEach(function(t){
      var p = product(t.id); if (!p) return;
      var a = document.createElement("a");
      a.className = "ptag" + (t.x < 50 ? " flip" : ""); a.href = pdURL(t.id, t.ci);
      a.style.left = t.x + "%"; a.style.top = t.y + "%";
      a.innerHTML = '<i class="pt-ar">' + ARROW + '</i><span>' + p.name + '</span>';
      fig.appendChild(a);
    });
    // touch: primo tocco mostra i tag, il secondo (sul tag) apre il prodotto
    fig.addEventListener("click", function(e){
      if (e.target.closest(".ptag")) return;
      if (window.matchMedia("(hover:none)").matches) fig.classList.toggle("show-tags");
    });
  });
}

/* ---------- PAGINA PRODOTTO ---------- */
/* foto fit di un prodotto: p.fit (stringa o lista) + foto della galleria FITS collegate al modello */
function fitsOf(p){
  function big(src){ for (var i = 0; i < FITS.length; i++) if (FITS[i].img === src && FITS[i].full) return FITS[i].full; return src; }
  var out = [].concat(p.fit || []).map(big);
  FITS.forEach(function(f){ var s = f.full || f.img; if (f.id === p.id && out.indexOf(s) < 0) out.push(s); });
  return out;
}
/* anteprima a schermo intero delle foto fit */
function fitBox(list, k){
  var box = document.createElement("div"); box.className = "pd-lb"; box.setAttribute("role", "dialog");
  function show(){ box.innerHTML = '<img src="' + list[k] + '" alt="Fit ' + (k + 1) + '/' + list.length + '">' +
    '<button type="button" class="pd-lb-x" aria-label="' + T("menu.close") + '">×</button>' +
    (list.length > 1 ? '<button type="button" class="pd-lb-a prev" aria-label="‹">‹</button><button type="button" class="pd-lb-a next" aria-label="›">›</button><span class="pd-lb-n">' + (k + 1) + ' / ' + list.length + '</span>' : ''); }
  function close(){ document.removeEventListener("keydown", key); box.remove(); document.body.style.overflow = ""; }
  function step(d){ k = (k + d + list.length) % list.length; show(); }
  function key(e){ if (e.key === "Escape") close(); else if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1); }
  box.addEventListener("click", function(e){ var a = e.target.closest(".pd-lb-a"); if (a) { step(a.classList.contains("next") ? 1 : -1); return; } if (e.target.tagName !== "IMG") close(); });
  var x0 = null; box.addEventListener("touchstart", function(e){ x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function(e){ if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40 && list.length > 1) step(dx < 0 ? 1 : -1); x0 = null; });
  document.addEventListener("keydown", key); show(); document.body.appendChild(box); document.body.style.overflow = "hidden";
}
/* Scheda tecnica (pagina prodotto). mat = materiale, fin = finitura, polar = lenti polarizzate, cat = categoria, acc = accessori.
   Tutte le lenti sono UV400. Valori tradotti in i18n.js (mat.*, fin.*, cat.*, acc.*). Mai scrivere "plastica". */
var SPECS = {
  "oregon-mountains": { mat: "pu", polar: true },
  "oregon-wood":      { mat: "pu", fin: "matte", polar: true },
  "tokyo-wide":       { mat: "metal", polar: true },
  "tron":             { polar: true },
  "zurich":           { mat: "acetate", acc: "zurich" },
  "alien-berlin":     { mat: "acetate", cat: "avant" },
  "virginia-x":       { mat: "steel" },
  "london-rider":     { acc: "london" },
  "bones":            { mat: "acetate", fin: "matte" },
  "bones-2":          { mat: "acetate", fin: "matte" },
  "venice-x":         { mat: "acetate" },
  "bruxelles-base":   { mat: "metal", acc: "metal" },
  "milan-xl":         { mat: "acetate" },
  "berlin-mask":      { fin: "enamel" },
  "wien":             { fin: "enamel", cat: "cycling" },
  "round-berlin":     { mat: "pu", fin: "enamel", cat: "avant" },
  "square-milan":     { mat: "acetate" },
  "goth-berlin":      { mat: "tpu" },
  "tokyo-x":          { polar: true, cat: "cycling" },
  "nose-26":          { mat: "pu" },
  "racing-foam":      { polar: true, cat: "cycling", acc: "foam" },
  "virginia-square":  { mat: "metal", polar: true },
  "tokyo-26":         { polar: true, cat: "cycling", size: "small" },
  "oslo-runner":      { polar: true, cat: "cycling", acc: "volt" },
  "gotham-slim":      { cat: "avant" },
  "gotham-square":    { cat: "avant" },
  "tokyo":            { mat: "metal", polar: true, cat: "cycling", acc: "volt" },
  "tron-26":          { mat: "acetate", fin: "matte" }
};
function specHTML(id){
  var x = SPECS[id] || {}, rows = [];
  if (x.mat) rows.push([T("spec.mat"), T("mat." + x.mat)]);
  if (x.fin) rows.push([T("spec.fin"), T("fin." + x.fin)]);
  rows.push([T("spec.lens"), (x.polar ? T("lens.polar") + " · " : "") + "UV400"]);
  if (x.size) rows.push([T("spec.size"), T("size." + x.size)]);
  if (x.cat) rows.push([T("spec.cat"), T("cat." + x.cat)]);
  if (x.acc) rows.push([T("spec.acc"), T("acc." + x.acc)]);
  return '<dl class="pd-spec">' + rows.map(function(r){ return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join("") + '</dl>';
}
function renderProduct(){
  var root = document.getElementById("pd"); if (!root) return;
  var q = new URLSearchParams(location.search), p = product(window.PRODUCT_ID || q.get("id"));
  if (!p) { root.innerHTML = '<p class="pd-miss">' + T("pd.missing") + ' <a href="index.html#shop">Shop</a></p>'; return; }
  var ci = Math.min(Math.max(+q.get("c") || 0, 0), p.colors.length - 1);
  document.title = (window.PRODUCT_TITLES && window.PRODUCT_TITLES[LANG]) || (p.name + " — " + T("title.product") + " | USSESS");
  if (!window.PRODUCT_ID && !p.preview) { var cl = document.createElement("link"); cl.rel = "canonical"; cl.href = "https://ussess.com/products/" + p.id + "/"; document.head.appendChild(cl); }
  track("ViewContent", { content_ids: [cid(p, ci)], content_type: "product", content_name: itemName(p, ci), value: p.price });
  var seen = [];
  Object.keys(TAGS).forEach(function(k){ TAGS[k].forEach(function(t){ if (t.id === p.id && seen.indexOf(k) < 0) seen.push(k); }); });
  function draw(){
    var v = p.colors[ci], gal = v.gallery || [v.img], h = "";
    var fits = fitsOf(p);
    h += '<div class="pd-left"><div class="pd-car"><div class="pd-track">' + gal.map(function(s, k){ return '<figure><img src="' + s + '" alt="' + itemName(p, ci) + ' ' + (k + 1) + '/' + gal.length + '"' + (k ? ' loading="lazy"' : '') + ' draggable="false"></figure>'; }).join("") + '</div>';
    if (gal.length > 1) {
      h += '<button type="button" class="pd-arr prev" aria-label="‹" hidden>‹</button><button type="button" class="pd-arr next" aria-label="›">›</button>';
      h += '<div class="pd-dots">' + gal.map(function(s, k){ return '<button type="button" class="' + (k === 0 ? 'on' : '') + '" data-k="' + k + '" aria-label="' + (k + 1) + '/' + gal.length + '"></button>'; }).join("") + '</div>';
    }
    h += '</div>';
    if (fits.length) h += '<div class="pd-fits"><span class="pd-fits-h">Fit</span><div class="pd-fits-g">' + fits.map(function(s, k){ return '<button type="button" class="pd-fit" data-f="' + k + '"><img src="' + s + '" alt="' + p.name + ' — fit ' + (k + 1) + '" loading="lazy"></button>'; }).join("") + '</div></div>';
    h += '</div>';
    h += '<aside class="pd-info"><div class="pd-sticky">';
    h += '<a class="pd-crumb" href="index.html#shop">Shop</a>';
    h += '<h1 class="pd-name">' + p.name + '</h1>';
    h += '<div class="pd-price">' + (p.was ? '<s>' + eur(p.was) + '</s> ' : '') + eur(p.price) + '</div>';
    if (v.c) {
      h += '<div class="pd-color"><span>' + T("pd.color") + '</span> <b>' + v.c + '</b></div>';
      if (p.colors.length > 1) h += '<div class="swatches pd-sw">' + p.colors.map(function(x, k){
        return '<button type="button" class="sw' + (k === ci ? ' on' : '') + (x.stock <= 0 ? ' out' : '') + '" data-ci="' + k + '" aria-label="' + x.c + '" title="' + x.c + '" style="--f:' + x.sw[0] + ';--l:' + x.sw[1] + '"></button>'; }).join("") + '</div>';
    }
    var ok = left(p, ci) > 0;
    if (SHOP_OPEN) h += '<button class="pd-add" type="button"' + (ok ? '' : ' disabled') + '>' + (ok ? T("add.short") + T("add.long") : (v.stock <= 0 ? T("soldout") : T("incart"))) + '</button>';
    h += '<ul class="pd-notes"><li>' + T("cart.shipNote") + '</li><li>' + T("cart.returns") + '</li></ul>';
    var d = T("pd." + p.id); if (d !== "pd." + p.id) h += '<p class="pd-desc">' + d + '</p>';
    h += specHTML(p.id);
    h += '<div class="pd-box"><span>' + T("box.h") + '</span><p>' + T("box.t") + '</p></div>';
    if (seen.length) {
      h += '<div class="pd-seen"><div class="pd-seen-h"><span>Campaign lens references</span><a href="pitstop.html">Pit Stop ↗</a></div><div class="pd-seen-g">' +
        seen.map(function(k){ return '<a href="pitstop.html"><img src="c/gaex/pitstop-' + k + '.jpg" alt="Pit Stop — ' + p.name + '" loading="lazy"></a>'; }).join("") + '</div></div>';
    }
    h += '</div></aside>';
    root.innerHTML = h;
    var tr = root.querySelector(".pd-track");
    if (tr) tr.addEventListener("scroll", function(){ syncCar(root); }, { passive: true });
  }
  function syncCar(r){
    var tr = r.querySelector(".pd-track"); if (!tr) return;
    var n = tr.children.length, k = Math.round(tr.scrollLeft / tr.clientWidth);
    r.querySelectorAll(".pd-dots button").forEach(function(d, i){ d.classList.toggle("on", i === k); });
    var pv = r.querySelector(".pd-arr.prev"), nx = r.querySelector(".pd-arr.next");
    if (pv) pv.hidden = k <= 0; if (nx) nx.hidden = k >= n - 1;
  }
  function goSlide(k){ var tr = root.querySelector(".pd-track"); if (tr) tr.scrollTo({ left: tr.clientWidth * k, behavior: "smooth" }); }
  draw();
  root.addEventListener("click", function(e){
    var tr = root.querySelector(".pd-track"), cur = tr ? Math.round(tr.scrollLeft / tr.clientWidth) : 0;
    var dot = e.target.closest(".pd-dots button"); if (dot) { goSlide(+dot.getAttribute("data-k")); return; }
    var ar = e.target.closest(".pd-arr"); if (ar) { goSlide(cur + (ar.classList.contains("next") ? 1 : -1)); return; }
    var ft = e.target.closest(".pd-fit"); if (ft) { fitBox(fitsOf(p), +ft.getAttribute("data-f")); return; }
    var sw = e.target.closest(".sw");
    if (sw) { ci = +sw.getAttribute("data-ci"); draw(); history.replaceState(null, "", pdURL(p.id, ci)); return; }
    var b = e.target.closest(".pd-add");
    if (b && !b.disabled && addToCart(p.id, ci)) { b.textContent = T("add.done"); b.classList.add("done"); setTimeout(draw, 1400); }
  });
}

/* ---------- LOOKBOOK PIT STOP ---------- */
function lookbook(){
  var lb = document.getElementById("lb"); if (!lb) return;
  var vid = document.getElementById("lbVideo");
  if (vid) {
    var mob = window.matchMedia("(max-width:700px)").matches;
    vid.poster = "c/gaex/pitstop-poster-" + (mob ? "v" : "h") + ".jpg";
    vid.src = "c/gaex/pitstop-" + (mob ? "v" : "h") + ".mp4";
    var pb = document.getElementById("lbPause");
    if (pb) pb.addEventListener("click", function(){ if (vid.paused) { vid.play(); pb.classList.remove("off"); } else { vid.pause(); pb.classList.add("off"); } });
  }
  lb.querySelectorAll("[data-pid]").forEach(function(el){
    var p = product(el.getAttribute("data-pid")); if (!p) return;
    el.querySelectorAll(".lb-go").forEach(function(a){ a.href = pdURL(p.id, +(el.getAttribute("data-ci") || 0)); });
    var pr = el.querySelector(".lb-pr"); if (pr) pr.textContent = eur(p.price);
  });
}

document.addEventListener("DOMContentLoaded", function(){ tagFigures(document); renderProduct(); lookbook();
  if (/[?&]all=1/.test(location.search)) { var mb = document.getElementById("moreBtn"), g = document.getElementById("grid");
    if (mb && g && g.classList.contains("collapsed")) mb.click(); var s = document.getElementById("shop"); if (s) setTimeout(function(){ s.scrollIntoView(); }, 50); } });

/* ---------- RICERCA (lente nell'header, su tutte le pagine) ----------
   Un cliente trova un occhiale scrivendo il nome, un colore o uno stile (alieno, ciclista, rider, spider, maschera…), in IT/EN/NL/FR,
   anche con un errore di battitura. I tag NON si vedono sul sito: servono solo alla ricerca.
   Per un modello nuovo: aggiungi una riga in STAGS con gli stili che gli somigliano (chiavi di STYLE) e, se serve, parole libere. */
var STYLE = {
  wrap:     "avvolgente avvolgenti wraparound wrap fascia curvo curvi omhullend enveloppant",
  sport:    "sport sportivo sportivi sporty running corsa runner trail sportbril",
  cycling:  "ciclista ciclisti ciclismo bici bicicletta bike biker cycling cycle cyclist mtb fiets fietsen wielrennen velo cyclisme cycliste",
  rider:    "rider riders moto motociclista motorbike biker racing racer corsa",
  alien:    "alieno alieni aliena alien aliens extraterrestre ufo space spazio spaziale buitenaards galattico",
  future:   "futuristico futuristici futuristic futuristisch futuriste cyber cyberpunk techno tech rave matrix robot",
  y2k:      "y2k 2000 duemila millennium 00s",
  shield:   "maschera mascherina mask masker masque shield visiera visor monolente monolens scudo",
  oval:     "ovale ovali oval ovaal slim sottile sottili stretto stretti narrow piccolo small 90s novanta",
  cateye:   "cat eye cateye gatto felino kattenoog papillon",
  square:   "quadrato quadrati squadrato rettangolare rettangolari square rectangle rectangular vierkant carre",
  round:    "tondo tondi rotondo rotondi round rond",
  metal:    "metallo metallico metallici metal metallic wire filo metaal metal",
  chunky:   "spesso spessi chunky bold oversize oversized grande grandi xl dik epais",
  spider:   "spider ragno ragni ragnatela spin araignee",
  wave:     "onda onde ondulato ondulati wave wavy liquido liquid golf vague",
  camo:     "mimetico camo camouflage militare army legno wood hout bois",
  goth:     "goth gotico dark scheletro ossa bones skeleton",
  balenciaga: "balenciaga", oakley: "oakley", gm: "gentle monster gentlemonster", prada: "prada"
};
var STAGS = {
  "tokyo-26": "wrap sport cycling y2k oval future oakley",
  "tokyo": "wrap sport cycling rider y2k future metal oakley",
  "tokyo-x": "wrap sport rider y2k future metal alien oakley",
  "jewi-square": "chunky square wrap future gm balenciaga",
  "square-milan": "chunky square wrap sport future balenciaga",
  "oslo-runner": "wrap sport cycling future y2k balenciaga",
  "london": "cateye oval chunky y2k",
  "main-oslo": "oval y2k", "oslo-leonore": "oval chunky cateye gm",
  "gotham-slim": "cateye wrap future", "gotham-square": "wrap sport future chunky y2k balenciaga",
  "tron-26": "wrap sport future alien y2k balenciaga", "goth-berlin": "wrap sport future chunky goth balenciaga",
  "nose-26": "shield wrap future alien balenciaga",
  "racing-foam": "sport cycling rider chunky y2k oakley",
  "virginia-square": "metal square oval",
  "round-berlin": "shield wrap future alien oval y2k balenciaga",
  "oregon-mountains": "sport cycling wrap chunky oakley", "oregon-wood": "sport cycling wrap chunky camo oakley",
  "milan-xl": "cateye chunky gm", "berlin-mask": "shield chunky future balenciaga",
  "zurich": "wrap sport chunky future rider", "spidey": "spider wrap sport future alien cycling",
  "undulance": "wave spider wrap future alien chunky gm balenciaga",
  "antwerpen": "oval y2k slim wrap future",
  "nogy-square": "square shield wrap future alien chunky balenciaga",
  "belgrade": "oval cateye slim y2k 90s",
  "brixton-x": "square future chunky gm",
  "round-coyote-90": "round oval 70s retro vintage",
  "moscow": "shield wrap chunky future alien y2k", "nice-fw": "wrap sport future y2k cyber cycling", "nice-tr": "wrap sport future y2k cyber cycling clear",
  "square-miami": "chunky square wrap sport rider", "round-miami": "chunky round wrap sport future",
  "tokyo-wide": "metal oval wrap y2k future",
  "brixton-main": "square chunky cateye", "venice-x": "oval cateye y2k",
  "wien": "metal shield wrap future y2k sport cycling", "virginia-x": "metal cateye oval y2k",
  "alien-berlin": "alien wrap future sport cycling y2k balenciaga",
  "bones-2": "shield chunky wrap future alien y2k goth balenciaga",
  "bruxelles-base": "metal square shield future", "virginia": "metal cateye oval",
  "square-rider": "rider wrap sport square chunky", "main-milan": "oval wrap y2k chunky",
  "tron": "metal wrap future alien y2k balenciaga", "disco-cycle": "cycling sport shield wrap oakley",
  "london-rider": "rider wrap sport chunky future"
};
/* parole dei colori (in inglese nel catalogo) → come le scrive un cliente */
var CSYN = { black:"nero neri zwart noir", smoke:"fume fumo", grey:"grigio grigi grijs gris", gray:"grigio grijs gris", silver:"argento argentato zilver argent",
  brown:"marrone marroni bruin marron", tortoise:"tartarugato havana", blue:"blu azzurro azzurri celeste blauw bleu", ice:"ghiaccio", green:"verde verdi groen vert",
  olive:"oliva", petrol:"petrolio", gold:"oro dorato goud or", red:"rosso rossi rood rouge", orange:"arancio arancione oranje", pink:"rosa roze rose",
  purple:"viola lilla paars violet", white:"bianco bianchi wit blanc", cream:"crema panna beige", sand:"sabbia beige", beige:"beige", yellow:"giallo gialli geel jaune",
  clear:"trasparente chiaro transparant", transparent:"trasparente transparant", light:"chiaro", mirror:"specchio specchiato specchiati spiegel miroir",
  rainbow:"arcobaleno iridescente regenboog", gradient:"sfumato sfumate", camo:"mimetico", wood:"legno hout bois", amber:"ambra", lime:"lime",
  turquoise:"turchese", aquamarine:"acquamarina", caramel:"caramello", maculate:"maculato leopardato animalier", gunmetal:"canna di fucile", bronze:"bronzo", chrome:"cromato" };
var SSTOP = { occhiali:1, occhiale:1, da:1, di:1, sole:1, con:1, il:1, lo:1, la:1, gli:1, le:1, i:1, e:1, per:1, sunglasses:1, glasses:1, the:1, with:1, and:1,
  zonnebril:1, zonnebrillen:1, bril:1, lunettes:1, soleil:1, de:1, et:1, lente:1, lenti:1, lens:1, lenses:1, montatura:1, frame:1, modello:1 };
function sNorm(s){ return String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g," ").trim(); }
function sWords(s){ var n = sNorm(s); return n ? n.split(" ") : []; }
function sLev(a, b){   // distanza di modifica, per perdonare un errore di battitura
  if (Math.abs(a.length - b.length) > 2) return 9;
  var p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j;
  for (i = 1; i <= a.length; i++){ var q = [i]; for (j = 1; j <= b.length; j++) q[j] = Math.min(p[j]+1, q[j-1]+1, p[j-1]+(a[i-1]===b[j-1]?0:1)); p = q; }
  return p[b.length];
}
function sHit(tok, words){   // 2 = la parola inizia così, 1 = quasi uguale (errore di battitura), 0 = niente
  var best = 0;
  for (var i = 0; i < words.length; i++){ var w = words[i];
    if (w.indexOf(tok) === 0) return 2;
    if (tok.length >= 4 && w.length >= 4){ var lim = tok.length >= 7 ? 2 : 1;
      if (sLev(tok, w) <= lim || (w.length > tok.length && sLev(tok, w.slice(0, tok.length)) <= lim - (tok.length < 7 ? 0 : 1))) best = 1; }
  }
  return best;
}
var SINDEX = null;
function sIndex(){
  if (SINDEX) return SINDEX;
  SINDEX = PRODUCTS.map(function(p){
    var tags = String(STAGS[p.id] || "").split(" "), tw = [];
    tags.forEach(function(t){ tw = tw.concat(sWords(STYLE[t] || t)); });
    var cols = p.colors.map(function(v, k){
      var cw = sWords(v.c || ""), ex = [];
      cw.forEach(function(w){ if (CSYN[w]) ex = ex.concat(sWords(CSYN[w])); });
      var f = famOf(p, v); if (f) ex = ex.concat(sWords(T("c."+f)));
      return cw.concat(ex);
    });
    return { p: p, name: sWords(p.name + " " + p.id), tags: tw, cols: cols };
  });
  return SINDEX;
}
function sSearch(q){
  var toks = sWords(q).filter(function(t){ return !SSTOP[t]; });
  if (!toks.length) return { list: [], loose: false };
  function run(all){
    var out = [];
    sIndex().forEach(function(e){
      var score = 0, miss = 0, colHits = e.cols.map(function(){ return 0; });
      toks.forEach(function(t){
        var n = sHit(t, e.name), g = sHit(t, e.tags), c = 0;
        e.cols.forEach(function(cw, k){ var h = sHit(t, cw); if (h) { colHits[k] += h; c = Math.max(c, h); } });
        if (!n && !g && !c) { miss++; return; }
        score += n * 6 + g * 3 + c * 2;
      });
      if (all ? miss : miss === toks.length) return;
      var nm = sNorm(e.p.name); if (nm.indexOf(sNorm(q)) === 0) score += 20;
      var ci = -1, best = 0;   // colore da mostrare: quello cercato, meglio se disponibile
      colHits.forEach(function(h, k){ var v = h * 10 + (e.p.colors[k].stock > 0 ? 1 : 0); if (h && v > best) { best = v; ci = k; } });
      out.push({ p: e.p, ci: ci, score: score - miss * 5 });
    });
    return out.sort(function(a, b){ return b.score - a.score; });
  }
  var list = run(true);
  return list.length ? { list: list, loose: false } : { list: run(false), loose: true };
}
function searchUI(){
  var header = document.querySelector(".site-header"), menu = header && header.querySelector(".ibtn");
  if (!menu || document.getElementById("sbtn")) return;
  var left = document.createElement("div"); left.className = "h-left";
  menu.parentNode.insertBefore(left, menu); left.appendChild(menu);
  left.insertAdjacentHTML("beforeend", '<button class="ibtn" id="sbtn" type="button" aria-label="'+T("s.open")+'" aria-expanded="false" aria-controls="spanel">' +
    '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg></button>');
  var box = document.createElement("div"); box.className = "spanel"; box.id = "spanel"; box.hidden = true;
  box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", T("s.open"));
  box.innerHTML = '<div class="s-bar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>' +
    '<input id="sq" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="'+T("s.ph")+'" aria-label="'+T("s.open")+'">' +
    '<button type="button" class="s-x" id="sx" aria-label="'+T("s.close")+'">&times;</button></div>' +
    '<div class="s-body"><div class="s-sugg" id="ssugg"></div><p class="s-msg" id="smsg" aria-live="polite"></p><div class="s-res" id="sres"></div></div>';
  document.body.appendChild(box);
  var btn = document.getElementById("sbtn"), inp = document.getElementById("sq"), res = document.getElementById("sres"),
      msg = document.getElementById("smsg"), sug = document.getElementById("ssugg");
  sug.innerHTML = '<span class="flabel">'+T("s.try")+'</span><div class="chips">' + T("s.sugg").split(",").map(function(w){
    return '<button type="button" class="chip" data-q="'+w.trim()+'">'+w.trim()+'</button>'; }).join("") + '</div>';
  function open(on){
    box.hidden = !on; btn.setAttribute("aria-expanded", on ? "true" : "false");
    document.documentElement.classList.toggle("s-open", on);
    if (on) { setTimeout(function(){ inp.focus(); }, 30); draw(); } else btn.focus();
  }
  function card(r){
    var p = r.p, ci = r.ci >= 0 ? r.ci : cardColor(p);
    if (r.ci < 0 && p.colors[ci].stock <= 0) for (var k = 0; k < p.colors.length; k++) if (p.colors[k].stock > 0 && hasFront(p.colors[k])) { ci = k; break; }
    var v = p.colors[ci], out = v.stock <= 0;
    return '<a class="s-item'+(out?' out':'')+'" href="'+pdURL(p.id, ci)+'"><span class="s-img"><img src="'+v.img+'" alt="" loading="lazy"></span>' +
      '<span class="s-txt"><b>'+p.name+'</b>' + (v.c && p.colors.length > 1 ? '<span>'+v.c+'</span>' : '') +
      '<span class="s-price">'+(out ? T("soldout") : eur(p.price))+'</span></span></a>';
  }
  function draw(){
    var q = inp.value, r = sSearch(q), has = !!sNorm(q);
    sug.hidden = has;
    if (!has) { msg.textContent = ""; res.innerHTML = ""; return; }
    if (!r.list.length) { msg.textContent = T("s.none", { q: q.trim() }); res.innerHTML = ""; sug.hidden = false; return; }
    msg.textContent = r.loose ? T("s.loose") : T("home.models", { n: r.list.length });
    res.innerHTML = r.list.map(card).join("");
  }
  inp.addEventListener("input", draw);
  inp.addEventListener("keydown", function(e){ if (e.key === "Enter") { var a = res.querySelector("a"); if (a) location.href = a.href; } });
  sug.addEventListener("click", function(e){ var c = e.target.closest("[data-q]"); if (!c) return; inp.value = c.getAttribute("data-q"); draw(); inp.focus(); });
  btn.addEventListener("click", function(){ open(box.hidden); });
  document.getElementById("sx").addEventListener("click", function(){ open(false); });
  box.addEventListener("click", function(e){ if (e.target === box) open(false); });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && !box.hidden) open(false);
    if (e.key === "/" && box.hidden && !/input|textarea|select/i.test((document.activeElement||{}).tagName||"")) { e.preventDefault(); open(true); }
  });
}
document.addEventListener("DOMContentLoaded", searchUI);
