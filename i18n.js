/* USSESS — traduzioni (IT / EN / NL / FR) e selettore lingua.
   Va caricato PRIMA di app.js. Per aggiungere una lingua: copia il blocco "en" in STR e in POLICY, traduci, aggiungi il codice in LANGS. */

var LANGS = [
  { code: "it", label: "IT", name: "Italiano" },
  { code: "en", label: "EN", name: "English" },
  { code: "nl", label: "NL", name: "Nederlands" },
  { code: "fr", label: "FR", name: "Français" }
];
var LKEY = "ussess_lang_v1";

var STR = {
  it: {
    "promo.text": "−10% sul tuo primo ordine · codice WELCOME10", "promo.copy": "Tocca per copiare", "promo.copied": "Codice WELCOME10 copiato",
    "camp.t": "Campagna", "camp.disc": "Scopri di più", "camp.refs": "Occhiali della campagna", "fits.join": "Indossi USSESS? Questa galleria è anche tua.", "fits.send": "Mandaci la tua foto",
    "menu.open": "Apri menu", "menu.close": "Chiudi menu", "nav.shop": "Shop", "nav.cart": "Carrello", "nav.contact": "Contatti", "nav.policy": "Resi e policy", "nav.campaign": "Campagna", "camp.kicker": "Ultima campagna", "camp.worn": "Nella campagna", "camp.prev": "Indietro", "camp.next": "Avanti", "camp.text": "Un diner americano, un telefono dorato, una piscina sotto il sole. Pit Stop è la nuova campagna Ussess, fotografata da Gaex Guarin.", "camp.hover": "Passa sulle foto (o toccale) per scoprire gli occhiali.", "lb.p1": "Ussess presenta Pit Stop, la campagna fotografata da Gaex Guarin.", "lb.p2": "Una sosta in un diner americano: booth rossi, tende veneziane, un telefono dorato che continua a squillare. Poi il sole e il blu della piscina. Cinque modelli raccontano la stagione: Brixton Main, Square Milan, Venice X, Wien e Virginia X.", "lb.camp": "Pit Stop passa dalle cromature e dalla pelle rossa di un diner alla luce piena di una piscina d'estate. Ogni foto nasconde un occhiale: passaci sopra per scoprirlo.", "pd.brixton-main": "Cat-eye geometrica in acetato con rivetti dorati.", "pd.square-milan": "Acetato squadrato a più strati, dal profilo deciso.", "pd.venice-x": "Ovale sottile e avvolgente in acetato, spirito Y2K.", "pd.wien": "Maschera sportiva a lente unica con finitura smaltata e linea aerodinamica, dalla nostra linea ciclismo.", "pd.virginia-x": "Cat-eye sottile in acciaio, leggerissimo, con dettagli incisi al laser: una delle nostre montature più preziose.", "pd.oregon-mountains": "Sportivo avvolgente con montatura nera in PU e lenti polarizzate.", "pd.oregon-wood": "Sportivo avvolgente con montatura opaca mimetica effetto legno e lenti polarizzate: tra i nostri modelli di qualità più alta.", "pd.tokyo-wide": "Montatura larga in metallo con lenti polarizzate.", "pd.zurich": "Montatura in acetato con accessorio laterale catarifrangente in 3M, che cattura la luce.", "pd.alien-berlin": "Forma avant-garde in acetato, per chi cerca un occhiale fuori dagli schemi.", "pd.london-rider": "Occhiale dotato di accessori: dettaglio stilistico sul lato e terminali in gomma sulle aste.", "pd.bones-2": "Montatura in acetato con finitura opaca.", "pd.bones": "Montatura in acetato con finitura opaca.", "pd.bruxelles-base": "Interamente in metallo, con accessori in metallo: linea pulita e solida.", "pd.milan-xl": "Cat-eye oversize in acetato.", "pd.berlin-mask": "Maschera avvolgente a lente unica con finitura smaltata.", "pd.berlin-base": "Essenziale e di nicchia: la forma sportiva Berlin nella sua versione più pulita, a un prezzo accessibile.", "pd.tron": "Lenti polarizzate per una visione nitida e senza riflessi.", "spec.mat": "Materiale", "spec.fin": "Finitura", "spec.lens": "Lenti", "spec.cat": "Categoria", "spec.acc": "Accessori", "mat.acetate": "Acetato", "mat.metal": "Metallo", "mat.steel": "Acciaio", "mat.pu": "PU", "fin.matte": "Opaca", "fin.enamel": "Smaltata", "lens.polar": "Polarizzate", "cat.cycling": "Ciclismo", "cat.avant": "Avant-garde", "acc.zurich": "Barretta laterale catarifrangente 3M", "acc.london": "Dettaglio laterale e terminali in gomma", "acc.metal": "Dettagli in metallo", "box.h": "Nella confezione", "box.t": "Custodia morbida, panno per la pulizia delle lenti e packaging personalizzato USSESS.", "pd.round-berlin": "Oversize sul viso, dalle linee dinamiche e avvolgenti: un occhiale avant-garde in PU con finitura smaltata.", "pd.tron-26": "Forma avvolgente dalle linee fluide, con aperture sulle aste: il nostro Tron nella versione 2026, in acetato opaco.", "pd.goth-berlin": "Oversize e avvolgente, con nervature incise sui lati: un occhiale sportivo dal carattere deciso.", "pd.tokyo-x": "Ovale sportivo e avvolgente con lenti polarizzate, dallo spirito anni 2000.", "pd.nose-26": "Maschera a lente unica, ampia e avvolgente, in PU: leggera sul viso.", "pd.racing-foam": "Occhiale sportivo con lenti polarizzate e imbottitura in foam removibile: aderisce al viso e si usa anche senza.", "pd.virginia-square": "Montatura rettangolare sottile e leggera, con lenti polarizzate.", "mat.tpu": "TPU", "acc.foam": "Imbottitura in foam removibile", "pd.tokyo": "Montatura in metallo dal profilo sottile e deciso, con lenti polarizzate e inserti in gomma sulle aste.", "acc.volt": "Inserti in gomma sulle aste", "pd.tokyo-26": "La versione compatta del Tokyo: montatura leggera e avvolgente, pensata per visi piccoli, con lenti polarizzate.", "spec.size": "Misura", "size.small": "Small · per visi piccoli", "pd.oslo-runner": "Sportivo e avvolgente, con lenti polarizzate e inserti in gomma sulle aste che lo tengono fermo anche in movimento.", "pd.gotham-slim": "Profilo sottile e spigoloso, dalle linee taglienti: un occhiale avant-garde leggero sul viso.", "pd.gotham-square": "Montatura avvolgente dalle forme scolpite, con incisioni sulle aste: linee futuristiche e carattere deciso.", "pd.main-oslo": "Ovale sottile dalle linee anni '90, leggero e facile da portare tutti i giorni.", "pd.oslo-leonore": "Montatura avvolgente dal profilo morbido e pieno: comoda, versatile, da portare ogni giorno.", "pd.color": "Colore", "pd.missing": "Prodotto non trovato.", "title.pitstop": "Pit Stop · USSESS",
    "foot.returns": "Resi e rimborsi", "foot.shipping": "Spedizioni", "foot.privacy": "Privacy", "foot.terms": "Termini", "foot.rights": "Tutti i diritti riservati",
    "lang.choose": "Lingua",
    "home.catalog": "Catalogo", "cat.all": "Tutti gli occhiali", "home.models": "{n} modelli", "home.showAll": "Mostra tutto", "home.showLess": "Mostra meno", "home.moreAria": "Mostra tutto il catalogo",
    "f.filter": "Filtra", "f.sort": "Ordina", "f.featured": "In evidenza", "f.priceAsc": "Prezzo più basso", "f.priceDesc": "Prezzo più alto", "f.color": "Colore", "f.price": "Prezzo", "f.p1": "Fino a 25 €", "f.p2": "25–30 €", "f.p3": "Oltre 30 €", "f.reset": "Azzera", "f.none": "Nessun modello con questi filtri.", "f.close": "Chiudi filtri", "s.open": "Cerca", "s.close": "Chiudi ricerca", "s.ph": "Cerca: nome, colore, stile…", "s.try": "Prova con", "s.sugg": "Alieno, Ciclista, Rider, Spider, Maschera, Ovale, Metallo, Specchiato", "s.none": "Nessun occhiale trovato per «{q}». Prova con uno stile o un colore.", "s.loose": "Nessun risultato esatto: forse cercavi uno di questi.", "c.black": "Nero", "c.silver": "Argento", "c.brown": "Marrone", "c.blue": "Blu", "c.green": "Verde", "c.gold": "Oro", "c.red": "Rosso", "c.orange": "Arancio", "c.pink": "Rosa", "c.cream": "Crema",
    "add.short": "Aggiungi", "add.long": " al carrello", "add.done": "Aggiunto ✓", "soldout": "Esaurito", "incart": "Nel carrello", "fit.aria": "Foto indossata",
    "shop.soon": "Shop online in arrivo. Per ordinare scrivici:",
    "cart.title": "Carrello", "cart.item": "articolo", "cart.items": "articoli", "cart.empty": "Il carrello è vuoto.", "cart.back": "Torna al catalogo",
    "cart.subtotal": "Subtotale", "cart.deliver": "Consegna in", "cart.italy": "Italia", "cart.eu": "Altro paese europeo", "cart.shipping": "Spedizione",
    "cart.shipNote": "Gratuita in Italia. Europa 11,90 €, gratuita sopra 59,99 €. Resto del mondo 29,90 €, gratuita sopra 200 €.", "cart.world": "Resto del mondo", "cart.customs": "Fuori dall'Unione Europea eventuali dazi e tasse doganali sono a carico tuo.", "cart.total": "Totale", "cart.returns": "Reso entro 14 giorni", "cart.conditions": "Condizioni",
    "cart.sunglasses": "Occhiali da sole", "cart.dec": "Diminuisci", "cart.inc": "Aumenta", "cart.last": "Ultimo pezzo", "cart.remove": "Rimuovi",
    "cart.tbd": "da definire", "cart.promoPh": "Codice sconto", "cart.apply": "Applica", "cart.discount": "Sconto", "cart.promoOk": "Codice {c} applicato: −{p}% sugli occhiali.", "cart.promoBad": "Codice non valido o scaduto.", "cart.free": "Gratuita",
    "pay.missing": "Il pagamento si attiva quando prezzi e spedizione sono definiti.", "pay.soon": "Pagamento con PayPal in attivazione.",
    "pay.secure": "Pagamento sicuro con PayPal o carta.", "pay.preview": "PayPal non si carica in questa anteprima: funziona sul sito online.",
    "pay.error": "Qualcosa non è andato a buon fine con il pagamento. Riprova o scrivici dalla pagina Contatti.",
    "thanks.title": "Grazie.", "thanks.sub": "Ordine ricevuto. Riceverai la conferma via email da PayPal.", "thanks.code": "Codice ordine",
    "ck.text": "Usiamo cookie e tecnologie simili per personalizzare la tua esperienza, mostrarti annunci e fare analisi. Per questi scopi li usiamo solo con il tuo consenso.", "ck.yes": "Accetta", "ck.no": "Rifiuta", "ck.more": "Per ulteriori info visita la nostra informativa privacy.", "ck.manage": "Gestisci i cookie",
    "contact.title": "Contatti", "contact.sub": "Per ordini, resi o collaborazioni.", "contact.copy": "Copia", "contact.copied": "Copiato", "contact.open": "Apri",
    "contact.reply": "Rispondiamo entro 2 giorni lavorativi.",
    "title.home": "USSESS Eyewear — Occhiali da sole", "title.product": "Occhiali da sole", "title.cart": "Carrello · USSESS", "title.contact": "Contatti · USSESS", "title.policy": "Resi e policy · USSESS"
  },
  en: {
    "promo.text": "−10% on your first order · code WELCOME10", "promo.copy": "Tap to copy", "promo.copied": "Code WELCOME10 copied",
    "camp.t": "Campaign", "camp.disc": "Discover more", "camp.refs": "Campaign lens references", "fits.join": "Wearing USSESS? This gallery is yours too.", "fits.send": "Send us your photo",
    "menu.open": "Open menu", "menu.close": "Close menu", "nav.shop": "Shop", "nav.cart": "Cart", "nav.contact": "Contact", "nav.policy": "Returns & policy", "nav.campaign": "Campaign", "camp.kicker": "Latest campaign", "camp.worn": "Worn in the campaign", "camp.prev": "Previous", "camp.next": "Next", "camp.text": "An American diner, a golden phone, a pool in the sun. Pit Stop is the new Ussess campaign, photographed by Gaex Guarin.", "camp.hover": "Hover over (or tap) the photos to discover the frames.", "lb.p1": "Ussess presents Pit Stop, a campaign photographed by Gaex Guarin.", "lb.p2": "A stop at an American diner: red booths, venetian blinds, a golden phone that keeps ringing. Then sunlight and the blue of the pool. Five frames tell the season: Brixton Main, Square Milan, Venice X, Wien and Virginia X.", "lb.camp": "Pit Stop moves from the chrome and red leather of a diner to the full light of a summer pool. Every photo hides a frame: hover over it to find out.", "pd.brixton-main": "Geometric acetate cat-eye with gold rivets.", "pd.square-milan": "Layered square acetate with a bold profile.", "pd.venice-x": "Slim wraparound oval in acetate with a Y2K spirit.", "pd.wien": "Single-lens sport shield with an enamelled finish and an aerodynamic line, from our cycling range.", "pd.virginia-x": "Slim steel cat-eye, ultra light, with laser-engraved details: one of our most precious frames.", "pd.oregon-mountains": "Wraparound sport frame in black PU with polarized lenses.", "pd.oregon-wood": "Wraparound sport frame in matte wood-grain camo with polarized lenses: one of our highest-quality models.", "pd.tokyo-wide": "Wide metal frame with polarized lenses.", "pd.zurich": "Acetate frame with a reflective 3M side accessory that catches the light.", "pd.alien-berlin": "Avant-garde shape in acetate, for those who want something out of the ordinary.", "pd.london-rider": "Equipped with accessories: a stylistic side detail and rubber temple tips.", "pd.bones-2": "Acetate frame with a matte finish.", "pd.bones": "Acetate frame with a matte finish.", "pd.bruxelles-base": "Made entirely of metal, with metal accessories: a clean, solid line.", "pd.milan-xl": "Oversized acetate cat-eye.", "pd.berlin-mask": "Wraparound single-lens mask with an enamelled finish.", "pd.berlin-base": "Essential and niche: the sporty Berlin shape in its cleanest version, at an accessible price.", "pd.tron": "Polarized lenses for sharp, glare-free vision.", "spec.mat": "Material", "spec.fin": "Finish", "spec.lens": "Lenses", "spec.cat": "Category", "spec.acc": "Accessories", "mat.acetate": "Acetate", "mat.metal": "Metal", "mat.steel": "Steel", "mat.pu": "PU", "fin.matte": "Matte", "fin.enamel": "Enamelled", "lens.polar": "Polarized", "cat.cycling": "Cycling", "cat.avant": "Avant-garde", "acc.zurich": "Reflective 3M side bar", "acc.london": "Side detail and rubber temple tips", "acc.metal": "Metal details", "box.h": "In the box", "box.t": "Soft pouch, lens cleaning cloth and custom USSESS packaging.", "pd.round-berlin": "Oversized on the face, with dynamic wraparound lines: an avant-garde frame in PU with an enamelled finish.", "pd.tron-26": "A wraparound shape with fluid lines and cut-outs on the temples: our Tron in its 2026 version, in matte acetate.", "pd.goth-berlin": "Oversized and wraparound, with engraved ribbing on the sides: a sporty frame with a bold character.", "pd.tokyo-x": "A sporty wraparound oval with polarized lenses and a Y2K spirit.", "pd.nose-26": "A wide, wraparound single-lens shield in PU, light on the face.", "pd.racing-foam": "A sporty frame with polarized lenses and removable foam padding: it hugs the face and can be worn without it too.", "pd.virginia-square": "A slim, lightweight rectangular frame with polarized lenses.", "mat.tpu": "TPU", "acc.foam": "Removable foam padding", "pd.tokyo": "A slim, bold metal frame with polarized lenses and rubber inserts on the temples.", "acc.volt": "Rubber inserts on the temples", "pd.tokyo-26": "The compact version of the Tokyo: a light, wraparound frame designed for smaller faces, with polarized lenses.", "spec.size": "Size", "size.small": "Small · for smaller faces", "pd.oslo-runner": "Sporty and wraparound, with polarized lenses and rubber inserts on the temples that keep it in place on the move.", "pd.gotham-slim": "A slim, angular profile with sharp lines: an avant-garde frame that feels light on the face.", "pd.gotham-square": "A wraparound frame with sculpted shapes and engraved temples: futuristic lines and a bold character.", "pd.main-oslo": "A slim oval with '90s lines, light and easy to wear every day.", "pd.oslo-leonore": "A wraparound frame with a soft, full profile: comfortable, versatile and made for every day.", "pd.color": "Colour", "pd.missing": "Product not found.", "title.pitstop": "Pit Stop · USSESS",
    "foot.returns": "Returns & refunds", "foot.shipping": "Shipping", "foot.privacy": "Privacy", "foot.terms": "Terms", "foot.rights": "All rights reserved",
    "lang.choose": "Language",
    "home.catalog": "Catalogue", "cat.all": "All sunglasses", "home.models": "{n} models", "home.showAll": "Show all", "home.showLess": "Show less", "home.moreAria": "Show the full catalogue",
    "f.filter": "Filter", "f.sort": "Sort", "f.featured": "Featured", "f.priceAsc": "Price: low to high", "f.priceDesc": "Price: high to low", "f.color": "Colour", "f.price": "Price", "f.p1": "Up to €25", "f.p2": "€25–30", "f.p3": "Over €30", "f.reset": "Clear all", "f.none": "No models match these filters.", "f.close": "Close filters", "s.open": "Search", "s.close": "Close search", "s.ph": "Search: name, colour, style…", "s.try": "Try", "s.sugg": "Alien, Cycling, Rider, Spider, Shield, Oval, Metal, Mirror", "s.none": "No sunglasses found for “{q}”. Try a style or a colour.", "s.loose": "No exact match: maybe you were looking for one of these.", "c.black": "Black", "c.silver": "Silver", "c.brown": "Brown", "c.blue": "Blue", "c.green": "Green", "c.gold": "Gold", "c.red": "Red", "c.orange": "Orange", "c.pink": "Pink", "c.cream": "Cream",
    "add.short": "Add", "add.long": " to cart", "add.done": "Added ✓", "soldout": "Sold out", "incart": "In cart", "fit.aria": "Worn photo",
    "shop.soon": "Online shop coming soon. To order, write to us:",
    "cart.title": "Cart", "cart.item": "item", "cart.items": "items", "cart.empty": "Your cart is empty.", "cart.back": "Back to the catalogue",
    "cart.subtotal": "Subtotal", "cart.deliver": "Deliver to", "cart.italy": "Italy", "cart.eu": "Other European country", "cart.shipping": "Shipping",
    "cart.shipNote": "Free in Italy. Europe €11.90, free over €59.99. Rest of the world €29.90, free over €200.", "cart.world": "Rest of the world", "cart.customs": "Outside the European Union, any customs duties and import taxes are paid by you.", "cart.total": "Total", "cart.returns": "14-day returns", "cart.conditions": "Conditions",
    "cart.sunglasses": "Sunglasses", "cart.dec": "Decrease", "cart.inc": "Increase", "cart.last": "Last piece", "cart.remove": "Remove",
    "cart.tbd": "to be confirmed", "cart.promoPh": "Discount code", "cart.apply": "Apply", "cart.discount": "Discount", "cart.promoOk": "Code {c} applied: −{p}% on sunglasses.", "cart.promoBad": "Invalid or expired code.", "cart.free": "Free",
    "pay.missing": "Payment opens once prices and shipping are set.", "pay.soon": "PayPal payment coming soon.",
    "pay.secure": "Secure payment with PayPal or card.", "pay.preview": "PayPal doesn't load in this preview: it works on the live site.",
    "pay.error": "Something went wrong with the payment. Please try again or write to us from the Contact page.",
    "thanks.title": "Thank you.", "thanks.sub": "Order received. PayPal will email you the confirmation.", "thanks.code": "Order number",
    "ck.text": "We use cookies and similar technologies to personalise your experience, show you ads and run analytics. We only use them for these purposes with your consent.", "ck.yes": "Accept", "ck.no": "Decline", "ck.more": "For more info, see our privacy policy.", "ck.manage": "Manage cookies",
    "contact.title": "Contact", "contact.sub": "For orders, returns or collaborations.", "contact.copy": "Copy", "contact.copied": "Copied", "contact.open": "Open",
    "contact.reply": "We reply within 2 working days.",
    "title.home": "USSESS Eyewear — Sunglasses", "title.product": "Sunglasses", "title.cart": "Cart · USSESS", "title.contact": "Contact · USSESS", "title.policy": "Returns & policy · USSESS"
  },
  nl: {
    "promo.text": "−10% op je eerste bestelling · code WELCOME10", "promo.copy": "Tik om te kopiëren", "promo.copied": "Code WELCOME10 gekopieerd",
    "camp.t": "Campagne", "camp.disc": "Ontdek meer", "camp.refs": "Monturen uit de campagne", "fits.join": "Draag je USSESS? Deze galerij is ook van jou.", "fits.send": "Stuur ons je foto",
    "menu.open": "Menu openen", "menu.close": "Menu sluiten", "nav.shop": "Shop", "nav.cart": "Winkelmand", "nav.contact": "Contact", "nav.policy": "Retour & voorwaarden", "nav.campaign": "Campagne", "camp.kicker": "Laatste campagne", "camp.worn": "Gedragen in de campagne", "camp.prev": "Vorige", "camp.next": "Volgende", "camp.text": "Een Amerikaanse diner, een gouden telefoon, een zwembad in de zon. Pit Stop is de nieuwe Ussess-campagne, gefotografeerd door Gaex Guarin.", "camp.hover": "Beweeg over de foto's (of tik erop) om de monturen te ontdekken.", "lb.p1": "Ussess presenteert Pit Stop, een campagne gefotografeerd door Gaex Guarin.", "lb.p2": "Een tussenstop in een Amerikaanse diner: rode banken, jaloezieën, een gouden telefoon die blijft rinkelen. Daarna zon en het blauw van het zwembad. Vijf monturen vertellen het seizoen: Brixton Main, Square Milan, Venice X, Wien en Virginia X.", "lb.camp": "Pit Stop gaat van het chroom en rode leer van een diner naar het volle licht van een zomers zwembad. Elke foto verbergt een montuur: beweeg erover om het te ontdekken.", "pd.brixton-main": "Geometrisch cat-eye montuur in acetaat met gouden klinknagels.", "pd.square-milan": "Gelaagd vierkant acetaat met een uitgesproken profiel.", "pd.venice-x": "Smal, omhullend ovaal montuur in acetaat met een Y2K-vibe.", "pd.wien": "Sportieve shield met één glas, gelakte afwerking en een aerodynamische lijn, uit onze wielerlijn.", "pd.virginia-x": "Slank cat-eye montuur in staal, extra licht, met lasergegraveerde details: een van onze meest verfijnde monturen.", "pd.oregon-mountains": "Omhullend sportmontuur in zwart PU met gepolariseerde glazen.", "pd.oregon-wood": "Omhullend sportmontuur in matte camouflage met houtnerf en gepolariseerde glazen: een van onze modellen van de hoogste kwaliteit.", "pd.tokyo-wide": "Breed metalen montuur met gepolariseerde glazen.", "pd.zurich": "Montuur in acetaat met een reflecterend 3M-accessoire aan de zijkant dat het licht vangt.", "pd.alien-berlin": "Avant-gardistische vorm in acetaat, voor wie iets buiten de gebaande paden zoekt.", "pd.london-rider": "Uitgerust met accessoires: een stijlvol detail aan de zijkant en rubberen veereinden.", "pd.bones-2": "Acetaat montuur met matte afwerking.", "pd.bones": "Acetaat montuur met matte afwerking.", "pd.bruxelles-base": "Volledig in metaal, met metalen accessoires: een strakke, stevige lijn.", "pd.milan-xl": "Oversized cat-eye in acetaat.", "pd.berlin-mask": "Omhullend masker met één glas en gelakte afwerking.", "pd.berlin-base": "Essentieel en niche: de sportieve Berlin-vorm in zijn puurste versie, voor een toegankelijke prijs.", "pd.tron": "Gepolariseerde glazen voor scherp zicht zonder schittering.", "spec.mat": "Materiaal", "spec.fin": "Afwerking", "spec.lens": "Glazen", "spec.cat": "Categorie", "spec.acc": "Accessoires", "mat.acetate": "Acetaat", "mat.metal": "Metaal", "mat.steel": "Staal", "mat.pu": "PU", "fin.matte": "Mat", "fin.enamel": "Gelakt", "lens.polar": "Gepolariseerd", "cat.cycling": "Wielrennen", "cat.avant": "Avant-garde", "acc.zurich": "Reflecterende 3M-zijstrook", "acc.london": "Zijdetail en rubberen veereinden", "acc.metal": "Metalen details", "box.h": "In de doos", "box.t": "Zachte hoes, poetsdoekje voor de glazen en verpakking op maat van USSESS.", "pd.round-berlin": "Oversized op het gezicht, met dynamische, omhullende lijnen: een avant-garde montuur in PU met gelakte afwerking.", "pd.tron-26": "Omhullende vorm met vloeiende lijnen en uitsparingen in de veren: onze Tron in de versie van 2026, in mat acetaat.", "pd.goth-berlin": "Oversized en omhullend, met gegraveerde ribbels aan de zijkant: een sportief montuur met een uitgesproken karakter.", "pd.tokyo-x": "Sportief, omhullend ovaal met gepolariseerde glazen en een Y2K-vibe.", "pd.nose-26": "Breed, omhullend masker met één glas in PU, licht op het gezicht.", "pd.racing-foam": "Sportief montuur met gepolariseerde glazen en afneembare foam-vulling: sluit goed aan op het gezicht en kan ook zonder gedragen worden.", "pd.virginia-square": "Slank en licht rechthoekig montuur met gepolariseerde glazen.", "mat.tpu": "TPU", "acc.foam": "Afneembare foam-vulling", "pd.tokyo": "Slank, uitgesproken metalen montuur met gepolariseerde glazen en rubberen inzetstukken op de veren.", "acc.volt": "Rubberen inzetstukken op de veren", "pd.tokyo-26": "De compacte versie van de Tokyo: een licht, omhullend montuur voor smallere gezichten, met gepolariseerde glazen.", "spec.size": "Maat", "size.small": "Small · voor smallere gezichten", "pd.oslo-runner": "Sportief en omhullend, met gepolariseerde glazen en rubberen inzetstukken op de veren die hem ook in beweging op zijn plaats houden.", "pd.gotham-slim": "Slank, hoekig profiel met scherpe lijnen: een avant-garde montuur dat licht aanvoelt.", "pd.gotham-square": "Omhullend montuur met gebeeldhouwde vormen en gegraveerde veren: futuristische lijnen en een uitgesproken karakter.", "pd.main-oslo": "Slank ovaal met lijnen uit de jaren '90, licht en makkelijk om elke dag te dragen.", "pd.oslo-leonore": "Omhullend montuur met een zacht, vol profiel: comfortabel, veelzijdig en voor elke dag.", "pd.color": "Kleur", "pd.missing": "Product niet gevonden.", "title.pitstop": "Pit Stop · USSESS",
    "foot.returns": "Retour & terugbetaling", "foot.shipping": "Verzending", "foot.privacy": "Privacy", "foot.terms": "Voorwaarden", "foot.rights": "Alle rechten voorbehouden",
    "lang.choose": "Taal",
    "home.catalog": "Catalogus", "cat.all": "Alle zonnebrillen", "home.models": "{n} modellen", "home.showAll": "Alles tonen", "home.showLess": "Minder tonen", "home.moreAria": "Toon de volledige catalogus",
    "f.filter": "Filteren", "f.sort": "Sorteren", "f.featured": "Uitgelicht", "f.priceAsc": "Prijs: laag naar hoog", "f.priceDesc": "Prijs: hoog naar laag", "f.color": "Kleur", "f.price": "Prijs", "f.p1": "Tot €25", "f.p2": "€25–30", "f.p3": "Boven €30", "f.reset": "Wissen", "f.none": "Geen modellen met deze filters.", "f.close": "Filters sluiten", "s.open": "Zoeken", "s.close": "Zoeken sluiten", "s.ph": "Zoek: naam, kleur, stijl…", "s.try": "Probeer", "s.sugg": "Alien, Fietsen, Rider, Spider, Masker, Ovaal, Metaal, Spiegel", "s.none": "Geen zonnebril gevonden voor “{q}”. Probeer een stijl of een kleur.", "s.loose": "Geen exacte match: misschien zoek je een van deze.", "c.black": "Zwart", "c.silver": "Zilver", "c.brown": "Bruin", "c.blue": "Blauw", "c.green": "Groen", "c.gold": "Goud", "c.red": "Rood", "c.orange": "Oranje", "c.pink": "Roze", "c.cream": "Crème",
    "add.short": "Toevoegen", "add.long": " aan winkelmand", "add.done": "Toegevoegd ✓", "soldout": "Uitverkocht", "incart": "In winkelmand", "fit.aria": "Gedragen foto",
    "shop.soon": "Onlineshop komt eraan. Bestellen? Schrijf ons:",
    "cart.title": "Winkelmand", "cart.item": "artikel", "cart.items": "artikelen", "cart.empty": "Je winkelmand is leeg.", "cart.back": "Terug naar de catalogus",
    "cart.subtotal": "Subtotaal", "cart.deliver": "Levering in", "cart.italy": "Italië", "cart.eu": "Ander Europees land", "cart.shipping": "Verzending",
    "cart.shipNote": "Gratis in Italië. Europa € 11,90, gratis vanaf € 59,99. Rest van de wereld € 29,90, gratis vanaf € 200.", "cart.world": "Rest van de wereld", "cart.customs": "Buiten de Europese Unie zijn eventuele invoerrechten en douanekosten voor jouw rekening.", "cart.total": "Totaal", "cart.returns": "14 dagen retour", "cart.conditions": "Voorwaarden",
    "cart.sunglasses": "Zonnebril", "cart.dec": "Minder", "cart.inc": "Meer", "cart.last": "Laatste stuk", "cart.remove": "Verwijderen",
    "cart.tbd": "nog te bepalen", "cart.promoPh": "Kortingscode", "cart.apply": "Toepassen", "cart.discount": "Korting", "cart.promoOk": "Code {c} toegepast: −{p}% op zonnebrillen.", "cart.promoBad": "Ongeldige of verlopen code.", "cart.free": "Gratis",
    "pay.missing": "Betalen kan zodra prijzen en verzending vastliggen.", "pay.soon": "Betalen met PayPal komt eraan.",
    "pay.secure": "Veilig betalen met PayPal of kaart.", "pay.preview": "PayPal laadt niet in deze preview: het werkt op de live site.",
    "pay.error": "Er ging iets mis met de betaling. Probeer opnieuw of schrijf ons via de pagina Contact.",
    "thanks.title": "Bedankt.", "thanks.sub": "Bestelling ontvangen. Je krijgt de bevestiging per e-mail van PayPal.", "thanks.code": "Bestelnummer",
    "ck.text": "We gebruiken cookies en vergelijkbare technologieën om je ervaring te personaliseren, advertenties te tonen en analyses uit te voeren. Voor deze doelen gebruiken we ze alleen met je toestemming.", "ck.yes": "Accepteren", "ck.no": "Weigeren", "ck.more": "Meer info in ons privacybeleid.", "ck.manage": "Cookies beheren",
    "contact.title": "Contact", "contact.sub": "Voor bestellingen, retouren of samenwerkingen.", "contact.copy": "Kopiëren", "contact.copied": "Gekopieerd", "contact.open": "Openen",
    "contact.reply": "We antwoorden binnen 2 werkdagen.",
    "title.home": "USSESS Eyewear — Zonnebrillen", "title.product": "Zonnebril", "title.cart": "Winkelmand · USSESS", "title.contact": "Contact · USSESS", "title.policy": "Retour & voorwaarden · USSESS"
  },
  fr: {
    "promo.text": "−10 % sur ta première commande · code WELCOME10", "promo.copy": "Touche pour copier", "promo.copied": "Code WELCOME10 copié",
    "camp.t": "Campagne", "camp.disc": "Découvrir plus", "camp.refs": "Montures de la campagne", "fits.join": "Tu portes USSESS ? Cette galerie est aussi la tienne.", "fits.send": "Envoie-nous ta photo",
    "menu.open": "Ouvrir le menu", "menu.close": "Fermer le menu", "nav.shop": "Shop", "nav.cart": "Panier", "nav.contact": "Contact", "nav.policy": "Retours & conditions", "nav.campaign": "Campagne", "camp.kicker": "Dernière campagne", "camp.worn": "Portés dans la campagne", "camp.prev": "Précédent", "camp.next": "Suivant", "camp.text": "Un diner américain, un téléphone doré, une piscine au soleil. Pit Stop est la nouvelle campagne Ussess, photographiée par Gaex Guarin.", "camp.hover": "Survolez (ou touchez) les photos pour découvrir les montures.", "lb.p1": "Ussess présente Pit Stop, une campagne photographiée par Gaex Guarin.", "lb.p2": "Une halte dans un diner américain : banquettes rouges, stores vénitiens, un téléphone doré qui n'arrête pas de sonner. Puis le soleil et le bleu de la piscine. Cinq montures racontent la saison : Brixton Main, Square Milan, Venice X, Wien et Virginia X.", "lb.camp": "Pit Stop passe du chrome et du cuir rouge d'un diner à la pleine lumière d'une piscine d'été. Chaque photo cache une monture : survolez-la pour la découvrir.", "pd.brixton-main": "Cat-eye géométrique en acétate, rivets dorés.", "pd.square-milan": "Acétate carré en couches, au profil affirmé.", "pd.venice-x": "Ovale fin et enveloppant en acétate, esprit Y2K.", "pd.wien": "Masque sport à verre unique, finition émaillée et ligne aérodynamique, de notre ligne cyclisme.", "pd.virginia-x": "Cat-eye fin en acier, ultra léger, avec détails gravés au laser : l'une de nos montures les plus précieuses.", "pd.oregon-mountains": "Monture sport enveloppante en PU noir, avec verres polarisés.", "pd.oregon-wood": "Monture sport enveloppante en camouflage effet bois mat, avec verres polarisés : l'un de nos modèles de plus haute qualité.", "pd.tokyo-wide": "Large monture en métal avec verres polarisés.", "pd.zurich": "Monture en acétate avec un accessoire latéral réfléchissant 3M qui capte la lumière.", "pd.alien-berlin": "Forme avant-gardiste en acétate, pour qui cherche une paire hors des sentiers battus.", "pd.london-rider": "Équipée d'accessoires : un détail stylistique sur le côté et des embouts de branches en caoutchouc.", "pd.bones-2": "Monture en acétate à finition mate.", "pd.bones": "Monture en acétate à finition mate.", "pd.bruxelles-base": "Entièrement en métal, avec accessoires en métal : une ligne nette et solide.", "pd.milan-xl": "Cat-eye oversize en acétate.", "pd.berlin-mask": "Masque enveloppant à verre unique, finition émaillée.", "pd.berlin-base": "Essentielle et de niche : la forme sport Berlin dans sa version la plus épurée, à un prix accessible.", "pd.tron": "Verres polarisés pour une vision nette, sans reflets.", "spec.mat": "Matière", "spec.fin": "Finition", "spec.lens": "Verres", "spec.cat": "Catégorie", "spec.acc": "Accessoires", "mat.acetate": "Acétate", "mat.metal": "Métal", "mat.steel": "Acier", "mat.pu": "PU", "fin.matte": "Mate", "fin.enamel": "Émaillée", "lens.polar": "Polarisés", "cat.cycling": "Cyclisme", "cat.avant": "Avant-garde", "acc.zurich": "Barrette latérale réfléchissante 3M", "acc.london": "Détail latéral et embouts en caoutchouc", "acc.metal": "Détails en métal", "box.h": "Dans la boîte", "box.t": "Étui souple, chiffonnette pour les verres et emballage personnalisé USSESS.", "pd.round-berlin": "Oversize sur le visage, aux lignes dynamiques et enveloppantes : une monture avant-garde en PU à finition émaillée.", "pd.tron-26": "Une forme enveloppante aux lignes fluides, avec des découpes sur les branches : notre Tron dans sa version 2026, en acétate mat.", "pd.goth-berlin": "Oversize et enveloppante, avec des nervures gravées sur les côtés : une monture sport au caractère affirmé.", "pd.tokyo-x": "Un ovale sport et enveloppant avec verres polarisés, esprit Y2K.", "pd.nose-26": "Un masque à verre unique, large et enveloppant, en PU, léger sur le visage.", "pd.racing-foam": "Une monture sport avec verres polarisés et rembourrage en mousse amovible : elle épouse le visage et se porte aussi sans.", "pd.virginia-square": "Une monture rectangulaire fine et légère, avec verres polarisés.", "mat.tpu": "TPU", "acc.foam": "Rembourrage en mousse amovible", "pd.tokyo": "Une monture en métal fine et affirmée, avec verres polarisés et inserts en caoutchouc sur les branches.", "acc.volt": "Inserts en caoutchouc sur les branches", "pd.tokyo-26": "La version compacte de la Tokyo : une monture légère et enveloppante, pensée pour les visages fins, avec verres polarisés.", "spec.size": "Taille", "size.small": "Small · pour visages fins", "pd.oslo-runner": "Sportive et enveloppante, avec verres polarisés et inserts en caoutchouc sur les branches qui la maintiennent même en mouvement.", "pd.gotham-slim": "Un profil fin et anguleux aux lignes tranchantes : une monture avant-garde, légère sur le visage.", "pd.gotham-square": "Une monture enveloppante aux formes sculptées, avec branches gravées : lignes futuristes et caractère affirmé.", "pd.main-oslo": "Un ovale fin aux lignes années 90, léger et facile à porter au quotidien.", "pd.oslo-leonore": "Une monture enveloppante au profil doux et plein : confortable, polyvalente, pour tous les jours.", "pd.color": "Couleur", "pd.missing": "Produit introuvable.", "title.pitstop": "Pit Stop · USSESS",
    "foot.returns": "Retours & remboursements", "foot.shipping": "Livraison", "foot.privacy": "Confidentialité", "foot.terms": "Conditions", "foot.rights": "Tous droits réservés",
    "lang.choose": "Langue",
    "home.catalog": "Catalogue", "cat.all": "Toutes les lunettes", "home.models": "{n} modèles", "home.showAll": "Tout afficher", "home.showLess": "Afficher moins", "home.moreAria": "Afficher tout le catalogue",
    "f.filter": "Filtrer", "f.sort": "Trier", "f.featured": "En vedette", "f.priceAsc": "Prix croissant", "f.priceDesc": "Prix décroissant", "f.color": "Couleur", "f.price": "Prix", "f.p1": "Jusqu'à 25 €", "f.p2": "25–30 €", "f.p3": "Plus de 30 €", "f.reset": "Effacer", "f.none": "Aucun modèle ne correspond à ces filtres.", "f.close": "Fermer les filtres", "s.open": "Rechercher", "s.close": "Fermer la recherche", "s.ph": "Rechercher : nom, couleur, style…", "s.try": "Essayez", "s.sugg": "Alien, Cyclisme, Rider, Spider, Masque, Ovale, Métal, Miroir", "s.none": "Aucune paire trouvée pour « {q} ». Essayez un style ou une couleur.", "s.loose": "Aucun résultat exact : vous cherchiez peut-être l’un de ceux-ci.", "c.black": "Noir", "c.silver": "Argent", "c.brown": "Marron", "c.blue": "Bleu", "c.green": "Vert", "c.gold": "Or", "c.red": "Rouge", "c.orange": "Orange", "c.pink": "Rose", "c.cream": "Crème",
    "add.short": "Ajouter", "add.long": " au panier", "add.done": "Ajouté ✓", "soldout": "Épuisé", "incart": "Dans le panier", "fit.aria": "Photo portée",
    "shop.soon": "Boutique en ligne bientôt disponible. Pour commander, écrivez-nous :",
    "cart.title": "Panier", "cart.item": "article", "cart.items": "articles", "cart.empty": "Votre panier est vide.", "cart.back": "Retour au catalogue",
    "cart.subtotal": "Sous-total", "cart.deliver": "Livraison en", "cart.italy": "Italie", "cart.eu": "Autre pays européen", "cart.shipping": "Livraison",
    "cart.shipNote": "Gratuite en Italie. Europe 11,90 €, gratuite dès 59,99 €. Reste du monde 29,90 €, gratuite dès 200 €.", "cart.world": "Reste du monde", "cart.customs": "Hors Union européenne, les éventuels droits de douane et taxes d'importation sont à ta charge.", "cart.total": "Total", "cart.returns": "Retour sous 14 jours", "cart.conditions": "Conditions",
    "cart.sunglasses": "Lunettes de soleil", "cart.dec": "Diminuer", "cart.inc": "Augmenter", "cart.last": "Dernière pièce", "cart.remove": "Retirer",
    "cart.tbd": "à définir", "cart.promoPh": "Code promo", "cart.apply": "Appliquer", "cart.discount": "Remise", "cart.promoOk": "Code {c} appliqué : −{p} % sur les lunettes.", "cart.promoBad": "Code invalide ou expiré.", "cart.free": "Gratuite",
    "pay.missing": "Le paiement s'active une fois les prix et la livraison définis.", "pay.soon": "Paiement PayPal bientôt disponible.",
    "pay.secure": "Paiement sécurisé par PayPal ou carte.", "pay.preview": "PayPal ne se charge pas dans cet aperçu : il fonctionne sur le site en ligne.",
    "pay.error": "Un problème est survenu avec le paiement. Réessayez ou écrivez-nous depuis la page Contact.",
    "thanks.title": "Merci.", "thanks.sub": "Commande reçue. PayPal vous enverra la confirmation par e-mail.", "thanks.code": "Numéro de commande",
    "ck.text": "Nous utilisons des cookies et des technologies similaires pour personnaliser votre expérience, vous montrer des publicités et réaliser des analyses. Nous ne les utilisons à ces fins qu'avec votre consentement.", "ck.yes": "Accepter", "ck.no": "Refuser", "ck.more": "Pour en savoir plus, consultez notre politique de confidentialité.", "ck.manage": "Gérer les cookies",
    "contact.title": "Contact", "contact.sub": "Pour les commandes, retours ou collaborations.", "contact.copy": "Copier", "contact.copied": "Copié", "contact.open": "Ouvrir",
    "contact.reply": "Nous répondons sous 2 jours ouvrables.",
    "title.home": "USSESS Eyewear — Lunettes de soleil", "title.product": "Lunettes de soleil", "title.cart": "Panier · USSESS", "title.contact": "Contact · USSESS", "title.policy": "Retours & conditions · USSESS"
  }
};

var MAIL = '<a href="mailto:info@ussess.com" style="text-decoration:underline">info@ussess.com</a>';

var POLICY = {
it: `<h1>Resi e policy</h1>
<p class="sub">Ultimo aggiornamento: 22 novembre 2026</p>
<ul class="toc">
  <li><a href="#spedizioni">Spedizioni</a></li><li><a href="#pagamenti">Pagamenti</a></li><li><a href="#resi">Resi e rimborsi</a></li><li><a href="#garanzia">Garanzia</a></li>
  <li><a href="#privacy">Privacy</a></li><li><a href="#cookie">Cookie</a></li><li><a href="#termini">Termini</a></li><li><a href="#reclami">Reclami</a></li>
</ul>
<h2 id="spedizioni">Spedizioni</h2>
<p>Spediamo in Italia, in Europa e nel resto del mondo. L'ordine parte entro 24/48h lavorative dal pagamento e arriva di solito in 2–4 giorni lavorativi in Italia e a partire da 5 giorni lavorativi nel resto d'Europa.</p>
<p>La spedizione è gratuita in Italia. Nel resto d'Europa costa 11,90 € ed è gratuita per ordini sopra 59,99 €. Nel resto del mondo costa 29,90 € ed è gratuita per ordini sopra 200 €. Fuori dall'Unione Europea eventuali dazi e tasse doganali sono a carico del cliente.</p>
<h2 id="pagamenti">Pagamenti</h2>
<p>Paghi con PayPal o con carta tramite PayPal. I dati della carta li gestisce PayPal: noi non li vediamo e non li conserviamo. I prezzi sono in euro, IVA inclusa.</p>
<h2 id="resi">Resi e rimborsi</h2>
<p>Hai <strong>14 giorni</strong> dalla consegna per recedere dall'acquisto senza dare spiegazioni.</p>
<ol>
  <li>Comunicacelo per email a ${MAIL}, indicando nome e numero d'ordine.</li>
  <li>Rispediscici il prodotto entro 14 giorni dalla comunicazione, integro e con la confezione originale. Il costo del reso è a carico del cliente.</li>
  <li>Ti rimborsiamo entro 14 giorni da quando riceviamo la tua comunicazione, con lo stesso metodo di pagamento, comprese le spese di spedizione standard dell'ordine. Possiamo attendere il rimborso finché il prodotto non ci arriva o finché non ci mandi la prova di spedizione.</li>
</ol>
<p>Se il prodotto torna usato oltre quanto serve per provarlo, possiamo trattenere una parte del rimborso pari alla perdita di valore.</p>
<h2 id="garanzia">Garanzia</h2>
<p>Tutti i prodotti hanno la garanzia legale di conformità di <strong>2 anni</strong> dalla consegna. Se un prodotto è difettoso scrivici con una foto del problema: lo ripariamo, lo sostituiamo o ti rimborsiamo.</p>
<h2 id="privacy">Privacy</h2>
<p>Titolare del trattamento: ussesseyewear, email ${MAIL}. In breve: usiamo solo i dati che servono a spedirti l'ordine e non li vendiamo a nessuno.</p>
<div class="pv">
  <section class="pv-b"><h3>Quali dati</h3><p>Nome, indirizzo di consegna, email ed eventualmente telefono, più i dettagli dell'ordine (prodotti, importi, data). Li riceviamo da PayPal quando paghi o direttamente da te quando ci scrivi. Non vediamo né conserviamo i dati della tua carta.</p></section>
  <section class="pv-b"><h3>Perché</h3><p>Per evadere e spedire l'ordine, gestire resi, garanzia e assistenza, e rispettare gli obblighi contabili e fiscali. La base giuridica è il contratto di vendita e gli obblighi di legge. Niente pubblicità né profilazione senza il tuo consenso.</p></section>
  <section class="pv-b"><h3>Con chi li condividiamo</h3><p>Solo con chi ci serve per completare l'ordine: PayPal per il pagamento, il corriere per la consegna (nome, indirizzo, telefono) ed eventualmente il commercialista per gli obblighi fiscali. Le email passano da Gmail. Alcuni di questi fornitori possono trattare dati fuori dall'UE con le garanzie previste dal GDPR. Non vendiamo né cediamo i tuoi dati.</p></section>
  <section class="pv-b"><h3>Per quanto tempo</h3><p>I dati degli ordini e delle fatture li conserviamo per il periodo richiesto dalla legge contabile e fiscale belga (oggi 7 anni). Le email senza ordine al massimo 2 anni dall'ultimo contatto. Il carrello resta solo nel tuo browser finché non lo svuoti. Scaduti questi termini, cancelliamo tutto.</p></section>
  <section class="pv-b"><h3>I tuoi diritti</h3><p>Puoi chiederci in qualsiasi momento di vedere, correggere, <strong>cancellare</strong> o ricevere in copia i tuoi dati, oppure di limitarne l'uso o di opporti. Scrivi a ${MAIL}: rispondiamo entro un mese e cancelliamo subito tutto ciò che la legge non ci obbliga a conservare. Puoi anche presentare reclamo all'Autorità per la protezione dei dati belga (dataprotectionauthority.be) o a quella del tuo paese.</p></section>
</div>
<h2 id="cookie">Cookie</h2>
<p>Il carrello e la lingua scelta restano salvati solo nel tuo browser (cookie tecnici, sempre attivi). Contiamo le visite in forma anonima e aggregata con Cloudflare Web Analytics, che non usa cookie.</p><p><strong>Cookie di marketing (Meta Pixel):</strong> solo se accetti nel banner, usiamo il Meta Pixel di Meta Platforms Ireland Ltd per misurare le nostre inserzioni su Facebook e Instagram (visite, prodotti visti, aggiunte al carrello, acquisti) e per mostrarti inserzioni pertinenti. Meta tratta questi dati secondo la propria informativa (facebook.com/privacy/policy). Se rifiuti, il pixel non viene caricato. Puoi cambiare scelta quando vuoi: <a href="#" onclick="cookiePrefs();return false">gestisci i cookie</a>.</p><p>Quando paghi, PayPal può usare i suoi cookie secondo la propria informativa.</p>
<h2 id="termini">Termini e condizioni</h2>
<ul>
  <li>Il contratto di vendita si conclude quando il pagamento va a buon fine e ricevi la conferma dell'ordine.</li>
  <li>Il prezzo valido è quello mostrato al momento dell'ordine, IVA inclusa. Le spese di spedizione sono indicate prima del pagamento.</li>
  <li>Se un prodotto non è più disponibile dopo il pagamento, ti avvisiamo e ti rimborsiamo per intero.</li>
  <li>Si applica la legge belga, senza togliere le tutele del paese in cui vivi come consumatore.</li>
</ul>
<h2 id="reclami">Reclami</h2>
<p>Per qualsiasi problema scrivici a ${MAIL}: cerchiamo sempre una soluzione diretta.</p>`,

en: `<h1>Returns &amp; policy</h1>
<p class="sub">Last updated: 22 November 2026</p>
<ul class="toc">
  <li><a href="#spedizioni">Shipping</a></li><li><a href="#pagamenti">Payments</a></li><li><a href="#resi">Returns</a></li><li><a href="#garanzia">Warranty</a></li>
  <li><a href="#privacy">Privacy</a></li><li><a href="#cookie">Cookies</a></li><li><a href="#termini">Terms</a></li><li><a href="#reclami">Complaints</a></li>
</ul>
<h2 id="spedizioni">Shipping</h2>
<p>We ship to Italy, across Europe and worldwide. Orders leave within 24–48 working hours of payment and usually arrive in 2–4 working days in Italy and from 5 working days in the rest of Europe.</p>
<p>Shipping is free in Italy. In the rest of Europe it costs €11.90 and is free for orders over €59.99. In the rest of the world it costs €29.90 and is free for orders over €200. Outside the European Union, any customs duties and import taxes are paid by the customer.</p>
<h2 id="pagamenti">Payments</h2>
<p>Pay with PayPal or by card through PayPal. Card details are handled by PayPal: we never see or store them. Prices are in euro, VAT included.</p>
<h2 id="resi">Returns &amp; refunds</h2>
<p>You have <strong>14 days</strong> from delivery to cancel your purchase without giving a reason.</p>
<ol>
  <li>Tell us by email at ${MAIL}, with your name and order number.</li>
  <li>Send the product back within 14 days of telling us, intact and in its original packaging. Return shipping is paid by the customer.</li>
  <li>We refund you within 14 days of receiving your request, using the same payment method, including the standard shipping cost of the order. We may wait to refund until the product reaches us or you send proof of shipment.</li>
</ol>
<p>If the product comes back used beyond what's needed to try it on, we may deduct the loss in value from the refund.</p>
<h2 id="garanzia">Warranty</h2>
<p>All products carry the <strong>2-year</strong> legal guarantee of conformity from delivery. If a product is faulty, write to us with a photo of the problem: we'll repair it, replace it or refund you.</p>
<h2 id="privacy">Privacy</h2>
<p>Data controller: ussesseyewear, email ${MAIL}. In short: we only use the data we need to ship your order, and we never sell it.</p>
<div class="pv">
  <section class="pv-b"><h3>What data</h3><p>Name, delivery address, email and, if you give it, phone number, plus your order details (products, amounts, date). We receive them from PayPal when you pay, or from you when you write to us. We never see or store your card details.</p></section>
  <section class="pv-b"><h3>Why</h3><p>To process and ship your order, handle returns, warranty and support, and meet our accounting and tax obligations. The legal basis is the sales contract and our legal obligations. No advertising or profiling without your consent.</p></section>
  <section class="pv-b"><h3>Who we share it with</h3><p>Only those we need to complete your order: PayPal for payment, the courier for delivery (name, address, phone) and, where needed, our accountant for tax obligations. Emails go through Gmail. Some of these providers may process data outside the EU with the safeguards required by the GDPR. We never sell or hand over your data.</p></section>
  <section class="pv-b"><h3>How long we keep it</h3><p>Order and invoice data are kept for the period required by Belgian accounting and tax law (currently 7 years). Emails without an order, at most 2 years after the last contact. Your cart stays only in your browser until you empty it. After that, everything is deleted.</p></section>
  <section class="pv-b"><h3>Your rights</h3><p>You can ask us at any time to see, correct, <strong>delete</strong> or receive a copy of your data, or to restrict or object to its use. Write to ${MAIL}: we reply within one month and immediately delete anything the law doesn't require us to keep. You can also lodge a complaint with the Belgian Data Protection Authority (dataprotectionauthority.be) or the authority in your country.</p></section>
</div>
<h2 id="cookie">Cookies</h2>
<p>Your cart and chosen language are saved only in your browser (technical cookies, always on). We count visits anonymously and in aggregate with Cloudflare Web Analytics, which uses no cookies.</p><p><strong>Marketing cookies (Meta Pixel):</strong> only if you accept in the banner, we use the Meta Pixel by Meta Platforms Ireland Ltd to measure our ads on Facebook and Instagram (visits, products viewed, add to cart, purchases) and to show you relevant ads. Meta processes this data under its own policy (facebook.com/privacy/policy). If you decline, the pixel is not loaded. You can change your choice at any time: <a href="#" onclick="cookiePrefs();return false">manage cookies</a>.</p><p>When you pay, PayPal may use its own cookies under its own policy.</p>
<h2 id="termini">Terms &amp; conditions</h2>
<ul>
  <li>The sales contract is concluded when payment succeeds and you receive the order confirmation.</li>
  <li>The valid price is the one shown when you order, VAT included. Shipping costs are shown before payment.</li>
  <li>If a product is no longer available after payment, we'll let you know and refund you in full.</li>
  <li>Belgian law applies, without removing the protections of the country where you live as a consumer.</li>
</ul>
<h2 id="reclami">Complaints</h2>
<p>For any issue, write to us at ${MAIL}: we always look for a direct solution.</p>`,

nl: `<h1>Retour &amp; voorwaarden</h1>
<p class="sub">Laatst bijgewerkt: 22 november 2026</p>
<ul class="toc">
  <li><a href="#spedizioni">Verzending</a></li><li><a href="#pagamenti">Betalen</a></li><li><a href="#resi">Retour</a></li><li><a href="#garanzia">Garantie</a></li>
  <li><a href="#privacy">Privacy</a></li><li><a href="#cookie">Cookies</a></li><li><a href="#termini">Voorwaarden</a></li><li><a href="#reclami">Klachten</a></li>
</ul>
<h2 id="spedizioni">Verzending</h2>
<p>We verzenden naar Italië, heel Europa en de rest van de wereld. Je bestelling vertrekt binnen 24–48 werkuren na betaling en komt meestal aan binnen 2–4 werkdagen in Italië en vanaf 5 werkdagen in de rest van Europa.</p>
<p>Verzending is gratis in Italië. In de rest van Europa kost ze € 11,90 en is ze gratis vanaf € 59,99. In de rest van de wereld kost ze € 29,90 en is ze gratis vanaf € 200. Buiten de Europese Unie zijn eventuele invoerrechten en douanekosten voor rekening van de klant.</p>
<h2 id="pagamenti">Betalen</h2>
<p>Je betaalt met PayPal of met je kaart via PayPal. Je kaartgegevens worden door PayPal verwerkt: wij zien of bewaren ze niet. Prijzen zijn in euro, inclusief btw.</p>
<h2 id="resi">Retour &amp; terugbetaling</h2>
<p>Je hebt <strong>14 dagen</strong> na levering om je aankoop zonder opgave van reden te herroepen.</p>
<ol>
  <li>Laat het ons weten per e-mail via ${MAIL}, met je naam en bestelnummer.</li>
  <li>Stuur het product binnen 14 dagen na je melding terug, onbeschadigd en in de originele verpakking. De retourkosten zijn voor de klant.</li>
  <li>We betalen je terug binnen 14 dagen na ontvangst van je melding, via dezelfde betaalmethode, inclusief de standaard verzendkosten van de bestelling. We mogen wachten met terugbetalen tot het product bij ons is of tot je een verzendbewijs stuurt.</li>
</ol>
<p>Komt het product terug met meer gebruik dan nodig om het te passen, dan mogen we de waardevermindering inhouden.</p>
<h2 id="garanzia">Garantie</h2>
<p>Alle producten hebben de wettelijke conformiteitsgarantie van <strong>2 jaar</strong> vanaf levering. Is een product defect, stuur ons dan een foto van het probleem: we herstellen het, vervangen het of betalen je terug.</p>
<h2 id="privacy">Privacy</h2>
<p>Verwerkingsverantwoordelijke: ussesseyewear, e-mail ${MAIL}. Kort gezegd: we gebruiken alleen de gegevens die nodig zijn om je bestelling te versturen, en we verkopen ze nooit.</p>
<div class="pv">
  <section class="pv-b"><h3>Welke gegevens</h3><p>Naam, leveringsadres, e-mail en eventueel telefoonnummer, plus de details van je bestelling (producten, bedragen, datum). We krijgen ze van PayPal wanneer je betaalt, of van jou wanneer je ons schrijft. Je kaartgegevens zien of bewaren we nooit.</p></section>
  <section class="pv-b"><h3>Waarom</h3><p>Om je bestelling te verwerken en te verzenden, retouren, garantie en vragen af te handelen, en onze boekhoudkundige en fiscale verplichtingen na te komen. De rechtsgrond is de koopovereenkomst en onze wettelijke verplichtingen. Geen reclame of profilering zonder je toestemming.</p></section>
  <section class="pv-b"><h3>Met wie we ze delen</h3><p>Alleen met wie we nodig hebben om je bestelling af te ronden: PayPal voor de betaling, de koerier voor de levering (naam, adres, telefoon) en zo nodig onze boekhouder voor fiscale verplichtingen. E-mails lopen via Gmail. Sommige van deze leveranciers kunnen gegevens buiten de EU verwerken, met de waarborgen die de AVG vereist. We verkopen of geven je gegevens nooit door.</p></section>
  <section class="pv-b"><h3>Hoe lang</h3><p>Bestel- en factuurgegevens bewaren we zolang de Belgische boekhoud- en belastingwetgeving vereist (momenteel 7 jaar). E-mails zonder bestelling maximaal 2 jaar na het laatste contact. Je winkelmand blijft alleen in je browser tot je hem leegmaakt. Daarna wordt alles verwijderd.</p></section>
  <section class="pv-b"><h3>Je rechten</h3><p>Je kunt ons op elk moment vragen je gegevens in te zien, te corrigeren, te <strong>wissen</strong> of er een kopie van te krijgen, of het gebruik ervan te beperken of je ertegen te verzetten. Schrijf naar ${MAIL}: we antwoorden binnen een maand en wissen meteen alles wat we wettelijk niet hoeven te bewaren. Je kunt ook klacht indienen bij de Gegevensbeschermingsautoriteit (gegevensbeschermingsautoriteit.be) of bij de autoriteit in je eigen land.</p></section>
</div>
<h2 id="cookie">Cookies</h2>
<p>Je winkelmand en gekozen taal worden alleen in je browser bewaard (technische cookies, altijd actief). We tellen bezoeken anoniem en geaggregeerd met Cloudflare Web Analytics, zonder cookies.</p><p><strong>Marketingcookies (Meta Pixel):</strong> alleen als je akkoord gaat in de banner, gebruiken we de Meta Pixel van Meta Platforms Ireland Ltd om onze advertenties op Facebook en Instagram te meten (bezoeken, bekeken producten, toevoegingen aan de winkelmand, aankopen) en je relevante advertenties te tonen. Meta verwerkt deze gegevens volgens zijn eigen beleid (facebook.com/privacy/policy). Als je weigert, wordt de pixel niet geladen. Je kunt je keuze altijd wijzigen: <a href="#" onclick="cookiePrefs();return false">cookies beheren</a>.</p><p>Bij het betalen kan PayPal eigen cookies gebruiken volgens zijn eigen beleid.</p>
<h2 id="termini">Algemene voorwaarden</h2>
<ul>
  <li>De koopovereenkomst komt tot stand wanneer de betaling slaagt en je de orderbevestiging ontvangt.</li>
  <li>De geldende prijs is die bij het bestellen, inclusief btw. Verzendkosten worden vóór de betaling getoond.</li>
  <li>Is een product na betaling niet meer beschikbaar, dan laten we het je weten en betalen we je volledig terug.</li>
  <li>Het Belgisch recht is van toepassing, zonder afbreuk aan de bescherming die je als consument in je eigen land geniet.</li>
</ul>
<h2 id="reclami">Klachten</h2>
<p>Voor elk probleem kun je ons schrijven via ${MAIL}: we zoeken altijd een rechtstreekse oplossing.</p>`,

fr: `<h1>Retours &amp; conditions</h1>
<p class="sub">Dernière mise à jour : 22 novembre 2026</p>
<ul class="toc">
  <li><a href="#spedizioni">Livraison</a></li><li><a href="#pagamenti">Paiement</a></li><li><a href="#resi">Retours</a></li><li><a href="#garanzia">Garantie</a></li>
  <li><a href="#privacy">Confidentialité</a></li><li><a href="#cookie">Cookies</a></li><li><a href="#termini">Conditions</a></li><li><a href="#reclami">Réclamations</a></li>
</ul>
<h2 id="spedizioni">Livraison</h2>
<p>Nous livrons en Italie, dans toute l'Europe et dans le reste du monde. La commande part dans les 24–48 heures ouvrables après le paiement et arrive en général en 2–4 jours ouvrables en Italie et à partir de 5 jours ouvrables dans le reste de l'Europe.</p>
<p>La livraison est gratuite en Italie. Dans le reste de l'Europe, elle coûte 11,90 € et est gratuite dès 59,99 €. Dans le reste du monde, elle coûte 29,90 € et est gratuite dès 200 €. Hors Union européenne, les éventuels droits de douane et taxes d'importation sont à la charge du client.</p>
<h2 id="pagamenti">Paiement</h2>
<p>Vous payez avec PayPal ou par carte via PayPal. Les données de carte sont gérées par PayPal : nous ne les voyons pas et ne les conservons pas. Les prix sont en euros, TVA comprise.</p>
<h2 id="resi">Retours &amp; remboursements</h2>
<p>Vous disposez de <strong>14 jours</strong> à compter de la livraison pour vous rétracter sans donner de motif.</p>
<ol>
  <li>Prévenez-nous par e-mail à ${MAIL}, avec votre nom et votre numéro de commande.</li>
  <li>Renvoyez-nous le produit dans les 14 jours suivant votre demande, intact et dans son emballage d'origine. Les frais de retour sont à la charge du client.</li>
  <li>Nous vous remboursons dans les 14 jours suivant la réception de votre demande, par le même moyen de paiement, frais de livraison standard de la commande compris. Nous pouvons attendre d'avoir reçu le produit ou une preuve d'expédition avant de rembourser.</li>
</ol>
<p>Si le produit revient utilisé au-delà de ce qui est nécessaire pour l'essayer, nous pouvons retenir la perte de valeur sur le remboursement.</p>
<h2 id="garanzia">Garantie</h2>
<p>Tous les produits bénéficient de la garantie légale de conformité de <strong>2 ans</strong> à compter de la livraison. Si un produit est défectueux, écrivez-nous avec une photo du problème : nous le réparons, le remplaçons ou vous remboursons.</p>
<h2 id="privacy">Confidentialité</h2>
<p>Responsable du traitement : ussesseyewear, e-mail ${MAIL}. En bref : nous n'utilisons que les données nécessaires pour vous livrer, et nous ne les vendons jamais.</p>
<div class="pv">
  <section class="pv-b"><h3>Quelles données</h3><p>Nom, adresse de livraison, e-mail et éventuellement téléphone, ainsi que les détails de votre commande (produits, montants, date). Nous les recevons de PayPal lors du paiement, ou de vous lorsque vous nous écrivez. Nous ne voyons ni ne conservons jamais vos données de carte.</p></section>
  <section class="pv-b"><h3>Pourquoi</h3><p>Pour traiter et expédier votre commande, gérer les retours, la garantie et le service client, et respecter nos obligations comptables et fiscales. La base légale est le contrat de vente et nos obligations légales. Aucune publicité ni profilage sans votre consentement.</p></section>
  <section class="pv-b"><h3>Avec qui nous les partageons</h3><p>Uniquement avec ceux dont nous avons besoin pour finaliser la commande : PayPal pour le paiement, le transporteur pour la livraison (nom, adresse, téléphone) et, si nécessaire, notre comptable pour les obligations fiscales. Les e-mails passent par Gmail. Certains de ces prestataires peuvent traiter des données hors de l'UE, avec les garanties prévues par le RGPD. Nous ne vendons ni ne cédons jamais vos données.</p></section>
  <section class="pv-b"><h3>Combien de temps</h3><p>Les données de commandes et de factures sont conservées pendant la durée imposée par la loi comptable et fiscale belge (actuellement 7 ans). Les e-mails sans commande, au maximum 2 ans après le dernier contact. Votre panier reste uniquement dans votre navigateur jusqu'à ce que vous le vidiez. Ensuite, tout est supprimé.</p></section>
  <section class="pv-b"><h3>Vos droits</h3><p>Vous pouvez à tout moment nous demander de consulter, corriger, <strong>supprimer</strong> ou recevoir une copie de vos données, ou d'en limiter l'usage ou de vous y opposer. Écrivez à ${MAIL} : nous répondons sous un mois et supprimons immédiatement tout ce que la loi ne nous oblige pas à conserver. Vous pouvez aussi introduire une plainte auprès de l'Autorité de protection des données belge (autoriteprotectiondonnees.be) ou de l'autorité de votre pays.</p></section>
</div>
<h2 id="cookie">Cookies</h2>
<p>Votre panier et la langue choisie sont enregistrés uniquement dans votre navigateur (cookies techniques, toujours actifs). Nous comptons les visites de façon anonyme et agrégée avec Cloudflare Web Analytics, sans cookies.</p><p><strong>Cookies marketing (Meta Pixel) :</strong> uniquement si vous acceptez dans le bandeau, nous utilisons le Meta Pixel de Meta Platforms Ireland Ltd pour mesurer nos publicités sur Facebook et Instagram (visites, produits consultés, ajouts au panier, achats) et vous montrer des publicités pertinentes. Meta traite ces données selon sa propre politique (facebook.com/privacy/policy). Si vous refusez, le pixel n'est pas chargé. Vous pouvez modifier votre choix à tout moment : <a href="#" onclick="cookiePrefs();return false">gérer les cookies</a>.</p><p>Lors du paiement, PayPal peut utiliser ses propres cookies selon sa politique.</p>
<h2 id="termini">Conditions générales</h2>
<ul>
  <li>Le contrat de vente est conclu lorsque le paiement aboutit et que vous recevez la confirmation de commande.</li>
  <li>Le prix valable est celui affiché au moment de la commande, TVA comprise. Les frais de livraison sont indiqués avant le paiement.</li>
  <li>Si un produit n'est plus disponible après le paiement, nous vous prévenons et vous remboursons intégralement.</li>
  <li>Le droit belge s'applique, sans retirer les protections du pays où vous vivez en tant que consommateur.</li>
</ul>
<h2 id="reclami">Réclamations</h2>
<p>Pour tout problème, écrivez-nous à ${MAIL} : nous cherchons toujours une solution directe.</p>`
};

/* ---------- motore ---------- */
function detectLang(){
  var s = null; try { s = localStorage.getItem(LKEY); } catch(e){}
  if (s && STR[s]) return s;
  var list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"]);
  for (var i = 0; i < list.length; i++){ var c = String(list[i]).slice(0,2).toLowerCase(); if (STR[c]) return c; }
  return "en";
}
var LANG = detectLang();
function T(key, vars){
  var s = (STR[LANG] && STR[LANG][key]) || STR.it[key] || key;
  if (vars) for (var k in vars) s = s.replace("{" + k + "}", vars[k]);
  return s;
}
function setLang(code){ try { localStorage.setItem(LKEY, code); } catch(e){} location.reload(); }

/* testi fissi delle pagine: [selettore, chiave, attributo (facoltativo)] */
var I18N_MAP = [
  [".site-header > .ibtn:first-child", "menu.open", "aria-label"], [".cart-link", "nav.cart", "aria-label"], [".drawer .close", "menu.close", "aria-label"], ["#promo", "cart.promoPh", "placeholder"], ["#promo", "cart.promoPh", "aria-label"], ["#promoBtn", "cart.apply"],
  ['.d-shop summary', "nav.shop"], ['.d-shop a[href*="all=1"]', "cat.all"], ['.drawer a[href="cart.html"]', "nav.cart"], ['.drawer a[href="contatti.html"]', "nav.contact"], ['.drawer a[href="policy.html"]', "nav.policy"],
  ['.site-footer a[href="contatti.html"]', "nav.contact"], ['.site-footer a[href$="#resi"]', "foot.returns"], ['.site-footer a[href$="#spedizioni"]', "foot.shipping"],
  ['.site-footer a[href$="#privacy"]', "foot.privacy"], ['.site-footer a[href$="#termini"]', "foot.terms"],
  ["#shop h2", "home.catalog"], ["#fbtnLabel", "f.filter"], ['.drawer a[href="pitstop.html"]', "nav.campaign"], ["#campKicker", "camp.kicker"], ["#campWorn", "camp.worn"], ["#campPrev", "camp.prev", "aria-label"], ["#campNext", "camp.next", "aria-label"], ["#moreLabel", "home.showAll"], ["#moreBtn", "home.moreAria", "aria-label"],
  ['label[for="dest"]', "cart.deliver"], ['#dest option[value="it"]', "cart.italy"], ['#dest option[value="eu"]', "cart.eu"], ['#dest option[value="world"]', "cart.world"], ["#customsNote", "cart.customs"], ["#shipNote", "cart.shipNote"],
  [".copy[onclick]", "contact.copy"], ["a.copy", "contact.open"]
];
function applyI18n(){
  document.documentElement.lang = LANG;
  var page = window.PRODUCT_ID ? "product" : (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
  var titles = { index: "title.home", cart: "title.cart", contatti: "title.contact", policy: "title.policy", pitstop: "title.pitstop" };
  if (titles[page]) document.title = T(titles[page]);
  document.querySelectorAll("[data-t]").forEach(function(el){ el.textContent = T(el.getAttribute("data-t")); });
  I18N_MAP.forEach(function(m){
    document.querySelectorAll(m[0]).forEach(function(el){ if (m[2]) el.setAttribute(m[2], T(m[1])); else el.textContent = T(m[1]); });
  });
  var fc = document.querySelector(".f-copy");
  if (fc) fc.innerHTML = '© <span id="year">' + new Date().getFullYear() + '</span> Ussess — ' + T("foot.rights");
  var main = document.querySelector("main.page");
  if (main && page === "policy" && POLICY[LANG]) main.innerHTML = POLICY[LANG];
  if (main && page === "cart") {
    var h1 = main.querySelector("h1"); if (h1) h1.textContent = T("cart.title");
    var em = document.getElementById("empty"); if (em) em.innerHTML = T("cart.empty") + ' <a href="index.html#shop">' + T("cart.back") + "</a>";
    var rows = main.querySelectorAll(".summary .row:not(#discRow)");
    if (rows[0]) rows[0].firstElementChild.textContent = T("cart.subtotal");
    if (rows[2]) rows[2].firstElementChild.textContent = T("cart.shipping");
    if (rows[3]) rows[3].firstElementChild.textContent = T("cart.total");
    var notes = main.querySelectorAll("#pay .pay-note"); var last = notes[notes.length - 1];
    if (last && !last.id) last.innerHTML = T("cart.returns") + ' · <a href="policy.html#resi" style="text-decoration:underline">' + T("cart.conditions") + "</a>";
  }
  if (main && page === "contatti") {
    var h = main.querySelector("h1"); if (h) h.textContent = T("contact.title");
    var sb = main.querySelector(".sub"); if (sb) sb.textContent = T("contact.sub");
    var ps = main.querySelectorAll(":scope > p"); var lp = ps[ps.length - 1]; if (lp) lp.textContent = T("contact.reply");
  }
  buildSwitcher();
}

/* selettore lingua: pillola semitrasparente nell'header, accanto al carrello */
function buildSwitcher(){
  var header = document.querySelector(".site-header"), cart = header && header.querySelector(".cart-link");
  if (!cart || document.querySelector(".lang")) return;
  var wrap = document.createElement("div"); wrap.className = "h-right";
  cart.parentNode.insertBefore(wrap, cart); wrap.appendChild(buildLangEl()); wrap.appendChild(cart);
}
function buildLangEl(){
  var cur = LANGS.filter(function(l){ return l.code === LANG; })[0] || LANGS[0];
  var box = document.createElement("div"); box.className = "lang";
  var h = '<button type="button" class="lang-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="' + T("lang.choose") + ': ' + cur.name + '">' + cur.label + '<svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"/></svg></button><ul class="lang-menu" role="listbox" hidden>';
  LANGS.forEach(function(l){ h += '<li><button type="button" role="option" data-l="' + l.code + '"' + (l.code === LANG ? ' aria-selected="true" class="on"' : "") + '><b>' + l.label + '</b><span>' + l.name + '</span></button></li>'; });
  box.innerHTML = h + "</ul>";
  var btn = box.querySelector(".lang-btn"), menu = box.querySelector(".lang-menu");
  function toggle(open){ menu.hidden = !open; btn.setAttribute("aria-expanded", open ? "true" : "false"); }
  btn.addEventListener("click", function(e){ e.stopPropagation(); toggle(menu.hidden); });
  menu.addEventListener("click", function(e){ var b = e.target.closest("button[data-l]"); if (!b) return; var c = b.getAttribute("data-l"); toggle(false); if (c !== LANG) setLang(c); });
  document.addEventListener("click", function(){ toggle(false); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") toggle(false); });
  return box;
}

document.addEventListener("DOMContentLoaded", applyI18n);
