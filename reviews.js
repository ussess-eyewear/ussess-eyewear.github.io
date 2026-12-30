/* USSESS — recensioni. Va caricato DOPO i18n.js e app.js.
   REV_URL è l'indirizzo dell'app web del foglio Google (…/exec). Finché è vuoto il sito non mostra nulla;
   con ?preview=1 si vedono recensioni di esempio, segnate come tali. */
var REV_URL = "https://script.google.com/macros/s/AKfycbymYEboEv_PbAIVjISn6VyOFon5Me6jMuVXLvf2X25Ce8CJBlknaH7aGhhdza7D3FS56w/exec";
(function(){
var S = {
  it: { nav:"Recensioni", h:"Recensioni", who:"Chi li indossa", write:"Lascia una recensione", all:"Leggi tutte", more:"Mostra altre", less:"Mostra meno", one:"1 recensione", many:"{n} recensioni", of:"{n} su 5", fit:"Vestono", piccoli:"piccoli", giusti:"giusti", grandi:"grandi", photo:"Foto del cliente",
    zero:"Come ti stanno?", zeroT:"Hai già i tuoi USSESS? Scrivi la prima recensione.", note:"Ogni opinione conta, anche quella critica. Ringraziamo chi ci scrive con un piccolo sconto via email.", how:"Come funzionano le recensioni", demo:"Recensioni di esempio, visibili solo in anteprima.",
    in:"Un minuto, senza registrarti. Aiuti chi sta scegliendo.", model:"Quale modello hai?", find:"Cerca il tuo modello", other:"Non è in elenco", vote:"Il tuo voto", how2:"Come ti vestono?", P:"Piccoli", G:"Giusti", L:"Grandi", tell:"Racconta", tellS:"(anche una riga)", ph:"Una tua foto", opt:"(facoltativa)", phAdd:"Aggiungi una foto con gli occhiali", phOk:"Foto aggiunta. Tocca per cambiarla", phBad:"Non riesco a leggere questa foto. Prova con un JPG.", phFit:"Potete usare la mia foto anche nella galleria Fit del sito.",
    name:"Nome e cognome", nameS:"(teniamo alla tua privacy, il tuo cognome sarà oscurato)", as:"Sul sito comparirà:", solo:"Mostra solo il mio nome, senza cognome.", city:"Città", ctry:"Paese", ctryS:"(facoltativo, mostriamo la bandierina)", pick:"Scegli", mail:"Email dell’ordine", mailS:"(facoltativa, non viene pubblicata)", mailH:"Ti scriviamo per ringraziarti, con un piccolo sconto sul prossimo ordine.", ok:"Accetto che USSESS pubblichi la mia recensione, e la foto se l’ho aggiunta.", priv:"Informativa privacy", send:"Invia recensione", sending:"Invio in corso…",
    e1:"Scegli il modello.", e2:"Dai un voto con le stelle.", e3:"Scrivi il tuo nome.", e4:"Serve il consenso per pubblicarla.", e5:"L’email non sembra corretta.", e6:"Non è partita. Controlla la connessione e riprova: quello che hai scritto è ancora qui.", soon:"Il modulo non è ancora attivo. Torna presto.", ty:"Grazie", tyT:"La tua recensione è arrivata. La leggiamo e poi la trovi sul sito.", shop:"Torna allo shop",
    pol:"<p>Le recensioni arrivano dal modulo del nostro sito. Le leggiamo prima di pubblicarle e togliamo solo spam e offese: i voti bassi restano. Non verifichiamo che ogni recensione corrisponda a un ordine. Chi lascia la propria email riceve un piccolo sconto, uguale per tutti i voti.</p><p><strong>I tuoi dati:</strong> nome, voto, testo e, se li aggiungi, città, paese, foto ed email. Pubblichiamo solo ciò che accetti, con il cognome oscurato e mai l’email, che usiamo per scriverti riguardo alla recensione. I dati sono conservati in un foglio Google del nostro account. Puoi far cancellare la recensione e i dati in ogni momento scrivendo a {mail}.</p>" },
  en: { nav:"Reviews", h:"Reviews", who:"Who wears them", write:"Leave a review", all:"Read all", more:"Show more", less:"Show less", one:"1 review", many:"{n} reviews", of:"{n} out of 5", fit:"Fit", piccoli:"small", giusti:"just right", grandi:"large", photo:"Customer photo",
    zero:"How do they look on you?", zeroT:"Already have your USSESS? Write the first review.", note:"Every opinion counts, critical ones too. We thank everyone who writes to us with a small discount by email.", how:"How reviews work", demo:"Sample reviews, visible in preview only.",
    in:"One minute, no account needed. You help others choose.", model:"Which model do you have?", find:"Find your model", other:"Not listed", vote:"Your rating", how2:"How do they fit?", P:"Small", G:"Just right", L:"Large", tell:"Tell us more", tellS:"(even one line)", ph:"A photo of you", opt:"(optional)", phAdd:"Add a photo wearing them", phOk:"Photo added. Tap to change it", phBad:"This photo cannot be read. Try a JPG.", phFit:"You can also use my photo in the Fit gallery on the site.",
    name:"First and last name", nameS:"(we care about your privacy, your last name will be hidden)", as:"Shown on the site as:", solo:"Show only my first name.", city:"City", ctry:"Country", ctryS:"(optional, we show the flag)", pick:"Choose", mail:"Order email", mailS:"(optional, never published)", mailH:"We will write to thank you, with a small discount on your next order.", ok:"I agree that USSESS publishes my review, and my photo if I added one.", priv:"Privacy policy", send:"Send review", sending:"Sending…",
    e1:"Choose the model.", e2:"Give a star rating.", e3:"Write your name.", e4:"We need your consent to publish it.", e5:"The email does not look right.", e6:"It was not sent. Check your connection and try again: what you wrote is still here.", soon:"This form is not active yet. Come back soon.", ty:"Thank you", tyT:"Your review has arrived. We read it, then you will find it on the site.", shop:"Back to the shop",
    pol:"<p>Reviews come from the form on our site. We read them before publishing and remove only spam and insults: low ratings stay. We do not verify that each review matches an order. Anyone who leaves their email receives a small discount, the same for every rating.</p><p><strong>Your data:</strong> name, rating, text and, if you add them, city, country, photo and email. We publish only what you agree to, with your last name hidden and never your email, which we use to write to you about the review. The data is kept in a Google sheet in our account. You can have your review and data deleted at any time by writing to {mail}.</p>" },
  nl: { nav:"Reviews", h:"Reviews", who:"Wie ze draagt", write:"Schrijf een review", all:"Lees alles", more:"Toon meer", less:"Toon minder", one:"1 review", many:"{n} reviews", of:"{n} van 5", fit:"Pasvorm", piccoli:"klein", giusti:"precies goed", grandi:"groot", photo:"Foto van klant",
    zero:"Hoe staan ze je?", zeroT:"Heb je al een USSESS? Schrijf de eerste review.", note:"Elke mening telt, ook een kritische. We bedanken iedereen die ons schrijft met een kleine korting per e-mail.", how:"Hoe reviews werken", demo:"Voorbeeldreviews, alleen zichtbaar in de preview.",
    in:"Eén minuut, zonder account. Je helpt anderen kiezen.", model:"Welk model heb je?", find:"Zoek je model", other:"Staat er niet bij", vote:"Je score", how2:"Hoe is de pasvorm?", P:"Klein", G:"Precies goed", L:"Groot", tell:"Vertel", tellS:"(één zin mag ook)", ph:"Een foto van jou", opt:"(optioneel)", phAdd:"Voeg een foto met de bril toe", phOk:"Foto toegevoegd. Tik om te wijzigen", phBad:"Deze foto kan niet worden gelezen. Probeer een JPG.", phFit:"Jullie mogen mijn foto ook in de Fit-galerij op de site gebruiken.",
    name:"Voor- en achternaam", nameS:"(we respecteren je privacy, je achternaam wordt verborgen)", as:"Op de site verschijnt:", solo:"Toon alleen mijn voornaam.", city:"Stad", ctry:"Land", ctryS:"(optioneel, we tonen de vlag)", pick:"Kies", mail:"E-mail van je bestelling", mailS:"(optioneel, wordt niet gepubliceerd)", mailH:"We schrijven je om je te bedanken, met een kleine korting op je volgende bestelling.", ok:"Ik ga ermee akkoord dat USSESS mijn review publiceert, en mijn foto als ik die heb toegevoegd.", priv:"Privacybeleid", send:"Verstuur review", sending:"Bezig met versturen…",
    e1:"Kies het model.", e2:"Geef een score met de sterren.", e3:"Vul je naam in.", e4:"We hebben je toestemming nodig om te publiceren.", e5:"Het e-mailadres lijkt niet te kloppen.", e6:"Niet verstuurd. Controleer je verbinding en probeer opnieuw: je tekst staat er nog.", soon:"Dit formulier is nog niet actief. Kom snel terug.", ty:"Bedankt", tyT:"Je review is aangekomen. We lezen hem en daarna vind je hem op de site.", shop:"Terug naar de shop",
    pol:"<p>Reviews komen binnen via het formulier op onze site. We lezen ze vóór publicatie en verwijderen alleen spam en beledigingen: lage scores blijven staan. We controleren niet of elke review bij een bestelling hoort. Wie een e-mailadres achterlaat, krijgt een kleine korting, gelijk voor elke score.</p><p><strong>Je gegevens:</strong> naam, score, tekst en, als je ze toevoegt, stad, land, foto en e-mail. We publiceren alleen waarmee je akkoord gaat, met je achternaam verborgen en nooit je e-mail, die we gebruiken om je over de review te schrijven. De gegevens staan in een Google-spreadsheet in ons account. Je kunt je review en gegevens altijd laten verwijderen via {mail}.</p>" },
  fr: { nav:"Avis", h:"Avis", who:"Qui les porte", write:"Laisser un avis", all:"Tout lire", more:"Afficher plus", less:"Afficher moins", one:"1 avis", many:"{n} avis", of:"{n} sur 5", fit:"Taille", piccoli:"petites", giusti:"parfaites", grandi:"grandes", photo:"Photo du client",
    zero:"Comment vous vont-elles ?", zeroT:"Vous avez déjà vos USSESS ? Écrivez le premier avis.", note:"Chaque avis compte, même critique. Nous remercions tous ceux qui nous écrivent avec une petite réduction par e-mail.", how:"Comment fonctionnent les avis", demo:"Avis d’exemple, visibles uniquement en aperçu.",
    in:"Une minute, sans compte. Vous aidez les autres à choisir.", model:"Quel modèle avez-vous ?", find:"Cherchez votre modèle", other:"Pas dans la liste", vote:"Votre note", how2:"Comment taillent-elles ?", P:"Petites", G:"Parfaites", L:"Grandes", tell:"Racontez", tellS:"(même une ligne)", ph:"Une photo de vous", opt:"(facultatif)", phAdd:"Ajoutez une photo avec les lunettes", phOk:"Photo ajoutée. Touchez pour la changer", phBad:"Cette photo est illisible. Essayez un JPG.", phFit:"Vous pouvez aussi utiliser ma photo dans la galerie Fit du site.",
    name:"Prénom et nom", nameS:"(nous tenons à votre vie privée, votre nom sera masqué)", as:"Affiché sur le site :", solo:"Afficher seulement mon prénom.", city:"Ville", ctry:"Pays", ctryS:"(facultatif, nous affichons le drapeau)", pick:"Choisir", mail:"E-mail de la commande", mailS:"(facultatif, jamais publié)", mailH:"Nous vous écrirons pour vous remercier, avec une petite réduction sur votre prochaine commande.", ok:"J’accepte que USSESS publie mon avis, et ma photo si je l’ai ajoutée.", priv:"Politique de confidentialité", send:"Envoyer l’avis", sending:"Envoi en cours…",
    e1:"Choisissez le modèle.", e2:"Donnez une note avec les étoiles.", e3:"Écrivez votre prénom.", e4:"Votre accord est nécessaire pour le publier.", e5:"L’e-mail ne semble pas correct.", e6:"L’envoi a échoué. Vérifiez la connexion et réessayez : votre texte est toujours là.", soon:"Ce formulaire n’est pas encore actif. Revenez bientôt.", ty:"Merci", tyT:"Votre avis est bien arrivé. Nous le lisons, puis vous le trouverez sur le site.", shop:"Retour à la boutique",
    pol:"<p>Les avis proviennent du formulaire de notre site. Nous les lisons avant publication et supprimons seulement le spam et les insultes : les notes basses restent. Nous ne vérifions pas que chaque avis correspond à une commande. Toute personne qui laisse son e-mail reçoit une petite réduction, identique pour toutes les notes.</p><p><strong>Vos données :</strong> nom, note, texte et, si vous les ajoutez, ville, pays, photo et e-mail. Nous publions seulement ce que vous acceptez, avec votre nom masqué et jamais votre e-mail, que nous utilisons pour vous écrire au sujet de l’avis. Les données sont conservées dans une feuille Google de notre compte. Vous pouvez faire supprimer votre avis et vos données à tout moment en écrivant à {mail}.</p>" }
};
var L = S[LANG] || S.en, $ = function(i){ return document.getElementById(i); };
function t(k, n){ var s = L[k]; return n === undefined ? s : s.replace("{n}", n); }
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return "&#" + c.charCodeAt(0) + ";"; }); }
var ST = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8l-6.3 3.6 1.5-7.1L1.8 9.4 9 8.600z"/></svg>';
function rep(s, n){ return new Array(n + 1).join(s); }
function num(x){ return x.toLocaleString(LANG, { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
function stars(x){ return '<span class="st" role="img" aria-label="' + t("of", x % 1 ? num(x) : x) + '">' + rep(ST.replace("<svg", '<svg class="o"'), 5) + '<span class="st" style="width:' + x * 20 + '%">' + rep(ST, 5) + '</span></span>'; }
var CC = "IT BE NL FR DE ES PT AT IE LU GB CH PL SE DK FI NO GR CZ SK HU RO BG HR SI EE LV LT MT CY US CA BR AU JP MA TR AL UA".split(" ");
var DN = window.Intl && Intl.DisplayNames ? new Intl.DisplayNames([LANG], { type: "region" }) : null;
function cname(k){ return DN ? DN.of(k) : k; }
function flag(k){ return CC.indexOf(k) >= 0 ? '<img class="rv-fl" src="flags/' + k.toLowerCase() + '.svg" alt="' + esc(cname(k)) + '" title="' + esc(cname(k)) + '" width="18" height="14">' : ""; }
function when(d){ var m = /^(\d{4})-(\d{2})$/.exec(d || ""); return m ? new Date(+m[1], +m[2] - 1, 15).toLocaleDateString(LANG, { month: "long", year: "numeric" }) : ""; }
function mean(l){ return l.reduce(function(a, r){ return a + r.s; }, 0) / l.length; }
function count(l){ return l.length === 1 ? t("one") : t("many", l.length); }
function mask(n, solo){ var w = n.trim().split(/\s+/); return solo || w.length < 2 ? w[0] : w[0] + " " + Array.from(w[1])[0].toUpperCase() + "****"; }
function writeURL(id){ return "recensione.html" + (id ? "?m=" + encodeURIComponent(id) : ""); }

function card(r){
  var p = product(r.m), im = p ? p.colors[cardColor(p)].img : "", foot = [];
  if (r.f && t(r.f)) foot.push(t("fit") + ": " + t(r.f));
  if (when(r.d)) foot.push(when(r.d));
  return '<article class="rv-c">' + (p ? '<a class="rv-top" href="' + pdURL(p.id, 0) + '"><img src="' + im + '" alt="" loading="lazy">' : '<div class="rv-top">') +
    '<span><b>' + (p ? esc(p.name) : "USSESS") + '</b>' + stars(r.s) + '</span>' + (p ? "</a>" : "</div>") +
    (r.p ? '<img class="rv-ph" alt="' + t("photo") + '" data-foto="' + esc(r.id) + '">' : "") + (r.t ? "<p>" + esc(r.t) + "</p>" : "") +
    '<div class="rv-f">' + flag(r.k) + "<span>" + esc(r.n) + "</span>" + (r.c ? ", " + esc(r.c) : "") + (foot.length ? "<br>" + foot.join(" · ") : "") + "</div></article>";
}
function foot(l){ return '<p class="rv-note">' + (DEMO ? t("demo") + "<br>" : "") + t("note") + ' <a href="policy.html#recensioni">' + t("how") + "</a></p>"; }

/* ---------- dati ---------- */
var DEMO = false, RK = "ussess_rev_v1", got = null;
function clean(a){ return (Array.isArray(a) ? a : []).filter(function(r){ return r && r.s >= 1 && r.s <= 5 && r.n; }); }
function load(){
  if (got) return got;
  if (!REV_URL) {
    DEMO = PREVIEW; var x = LANG === "it" ? ["Testo di esempio. Qui il cliente racconta come gli stanno.", "Testo di esempio. Qui una recensione un po’ più lunga: come vestono, com’è la montatura dal vivo, in quanti giorni sono arrivati."] : ["Sample text. Here the customer says how they fit.", "Sample text. Here a slightly longer review: the fit, how the frame looks in person, how many days delivery took."];
    return got = Promise.resolve(DEMO ? [["brixton-main",5,0,"IT","giusti"],["tokyo",5,1,"BE","giusti"],["oslo-runner",4,0,"FR","grandi"],["square-milan",5,0,"NL","giusti"],["brixton-main",4,1,"DE","piccoli"]].map(function(r, i){
      return { id: "e" + i, m: r[0], s: r[1], t: x[r[2]], k: r[3], f: r[4], n: "Nome C****", c: "Città", d: "2026-12" }; }) : []);
  }
  try { var c = JSON.parse(sessionStorage.getItem(RK)); if (c && Date.now() - c.at < 12e4) return got = Promise.resolve(clean(c.l)); } catch(e){}
  return got = fetch(REV_URL).then(function(r){ return r.json(); }).then(function(j){
    var l = clean(j.recensioni); try { sessionStorage.setItem(RK, JSON.stringify({ at: Date.now(), l: l })); localStorage.setItem(RK, JSON.stringify(l)); } catch(e){} return l; });
}
var FOTO = {};
function foto(id){ return FOTO[id] || (FOTO[id] = fetch(REV_URL + "?foto=" + encodeURIComponent(id)).then(function(r){ return r.json(); }).then(function(j){
  if (!/^\/9j\/[A-Za-z0-9+\/]+=*$/.test(j.foto || "")) throw 0; return "data:image/jpeg;base64," + j.foto; })); }
function photos(root){ root.querySelectorAll("img[data-foto]").forEach(function(im){ foto(im.getAttribute("data-foto")).then(function(s){ im.src = s; }, function(){ im.remove(); }); }); }

/* ---------- home ---------- */
function home(l){
  var a = $("fits"); if (!a) return function(){};
  var s = document.createElement("section"), all = location.hash === "#recensioni"; s.className = "rv"; s.id = "recensioni";
  function draw(){
    s.innerHTML = l.length ? '<div class="rv-h"><div><h2 class="rv-dyn">' + t("h") + '</h2><div class="rv-avg">' + stars(mean(l)) + "<b>" + num(mean(l)) + "</b>" + count(l) + '</div></div><a class="rv-btn" href="' + writeURL() + '">' + t("write") + '</a></div><div class="rv-l' + (all ? " all" : "") + '" tabindex="0" aria-label="' + t("h") + '">' + (all ? l : l.slice(0, 3)).map(card).join("") + "</div>" + foot() +
      (l.length > 3 ? '<div class="rv-more"><button type="button" aria-label="' + t(all ? "less" : "more") + '">' + (all ? "\u2212" : "+") + "</button><span>" + t(all ? "less" : "more") + "</span></div>" : "")
      : '<div class="rv-zero"><h2 class="rv-dyn">' + t("zero") + "</h2><p>" + t("zeroT") + '</p><a class="rv-btn" href="' + writeURL() + '">' + t("write") + "</a></div>";
    photos(s);
  }
  draw(); a.after(s);
  s.addEventListener("click", function(e){ if (e.target.closest(".rv-more button")) { all = !all; draw(); var b = s.querySelector(".rv-more button"); if (b) b.focus({ preventScroll: true }); if (!all) s.scrollIntoView(); } });
  function jump(){ if (location.hash === "#recensioni") { all = true; draw(); s.scrollIntoView(); } }
  jump(); addEventListener("hashchange", jump);
  return function(x){ l = x; draw(); jump(); fits(l); };   // arrivano le recensioni aggiornate
}
// foto dei clienti approvate per la galleria Fit
function fits(l){
  var fl = l.filter(function(r){ return r.fit && r.p; }).slice(0, 12);
  if (fl.length) Promise.all(fl.map(function(r){ return foto(r.id).then(function(u){ return { img: u, id: product(r.m) ? r.m : undefined }; }, function(){ return null; }); })).then(function(x){
    x = x.filter(Boolean); var st = $("fitStrip"); if (!x.length || !st) return;
    FITS = FITS.concat(x); var c = st.cloneNode(false); st.replaceWith(c); renderFits(); });
}

/* ---------- pagina prodotto: sotto il prezzo e in fondo ---------- */
function prod(l){
  var root = $("pd"); if (!root) return;
  var id = window.PRODUCT_ID || new URLSearchParams(location.search).get("id"); l = l.filter(function(r){ return r.m === id; }); if (!l.length) return;
  function rate(){ var pr = root.querySelector(".pd-price"); if (pr && !root.querySelector(".pd-rate")) pr.insertAdjacentHTML("afterend", '<a class="pd-rate" href="' + location.pathname + location.search + '#recensioni">' + stars(mean(l)) + "<u>" + count(l) + "</u></a>"); }
  rate(); new MutationObserver(rate).observe(root, { childList: true });   // cambiando colore la scheda si ridisegna
  var s = document.createElement("section"); s.className = "rv"; s.id = "recensioni";
  s.innerHTML = '<div class="rv-h"><h2 class="rv-dyn">' + t("who") + '</h2><a class="rv-btn" href="' + writeURL(id) + '">' + t("write") + '</a></div><div class="rv-l" tabindex="0" aria-label="' + t("h") + '">' + l.map(card).join("") + "</div>" + foot();
  root.after(s); photos(s);
}

/* ---------- menu ---------- */
function menu(){
  var a = document.querySelector('.drawer a[href="pitstop.html"]') || document.querySelector('.drawer a[href="cart.html"]'); if (!a) return;
  var d = document.createElement("details"); d.className = "d-rev";
  d.innerHTML = "<summary>" + t("nav") + '<small></small></summary><div class="d-body"><a class="rv-btn full" href="' + writeURL() + '">' + t("write") + "</a></div>"; a.after(d);
  var done = false; return function fill(){ if (done) return; done = true; load().then(function(l){ if (!l.length) return;
    d.querySelector("small").innerHTML = num(mean(l)) + " " + ST.replace("<svg", '<svg width="12" height="12" fill="currentColor"');
    var b = d.querySelector(".d-body");
    b.insertAdjacentHTML("afterbegin", '<div class="d-min" tabindex="0" aria-label="' + t("h") + '">' + l.slice(0, 3).map(function(r){ var p = product(r.m); return "<article>" + stars(r.s) + (r.t ? "<p>" + esc(r.t) + "</p>" : "<br>") + "<small>" + flag(r.k) + esc(r.n) + (p ? ", " + esc(p.name) : "") + "</small></article>"; }).join("") + "</div>");
    b.insertAdjacentHTML("beforeend", '<a class="d-all" href="index.html#recensioni" onclick="closeMenu()">' + t("all") + "</a>");
  }).catch(function(){}); };
}

/* ---------- modulo cliente ---------- */
function form(){
  var root = $("rf"); if (!root) return;
  document.title = t("write") + " · USSESS";
  var o = CC.map(function(k){ return [k, cname(k)]; }).sort(function(a, b){ return a[1].localeCompare(b[1], LANG); });
  var list = PRODUCTS.filter(function(p){ return !p.preview; }).slice().sort(function(a, b){ return a.name.localeCompare(b.name); });
  root.innerHTML = '<form class="rf" id="rform" novalidate><h1 class="rv-dyn">' + t("zero") + '</h1><p class="in">' + t("in") + "</p>" +
    "<fieldset><legend>" + t("model") + '</legend><input type="search" id="rq" autocomplete="off" placeholder="' + t("find") + '" aria-label="' + t("find") + '"><div class="rf-m">' +
      list.map(function(p){ return '<label data-n="' + esc(sNorm(p.name)) + '"><input class="vh" type="radio" name="modello" value="' + p.id + '"><img src="' + p.colors[cardColor(p)].img + '" alt="" loading="lazy">' + esc(p.name) + "</label>"; }).join("") +
      '<label><input class="vh" type="radio" name="modello" value="altro"><span class="none">?</span>' + t("other") + "</label></div></fieldset>" +
    "<fieldset><legend>" + t("vote") + '</legend><div class="rf-s">' + [5,4,3,2,1].map(function(i){ return '<input class="vh" type="radio" name="stelle" id="rs' + i + '" value="' + i + '"><label for="rs' + i + '">' + ST + '<span class="vh">' + t("of", i) + "</span></label>"; }).join("") + "</div></fieldset>" +
    "<fieldset><legend>" + t("how2") + '</legend><div class="rf-v">' + [["piccoli","P"],["giusti","G"],["grandi","L"]].map(function(x){ return '<label><input class="vh" type="radio" name="calzata" value="' + x[0] + '"><span>' + t(x[1]) + "</span></label>"; }).join("") + "</div></fieldset>" +
    '<div class="f"><label class="rf-lb" for="rt">' + t("tell") + " <small>" + t("tellS") + '</small></label><textarea id="rt" rows="4" maxlength="500"></textarea></div>' +
    '<div class="f"><span class="rf-lb">' + t("ph") + " <small>" + t("opt") + '</small></span><label class="rf-u"><input class="vh" type="file" id="rp" accept="image/*"><img id="rpv" alt="" hidden><span id="rpt">' + t("phAdd") + '</span></label><label class="rf-k" id="rfw" hidden><input type="checkbox" id="rfit"><span>' + t("phFit") + "</span></label></div>" +
    '<div class="f"><label class="rf-lb" for="rn">' + t("name") + " <small>" + t("nameS") + '</small></label><input type="text" id="rn" autocomplete="name" maxlength="60"><p class="hint" id="rasp" hidden>' + t("as") + ' <b id="ras"></b></p><label class="rf-k"><input type="checkbox" id="rsolo"><span>' + t("solo") + "</span></label></div>" +
    '<div class="f two"><div><label class="rf-lb" for="rc">' + t("city") + " <small>" + t("opt") + '</small></label><input type="text" id="rc" autocomplete="address-level2" maxlength="40"></div><div><label class="rf-lb" for="rk">' + t("ctry") + " <small>" + t("ctryS") + '</small></label><select id="rk"><option value="">' + t("pick") + "</option>" + o.map(function(x){ return '<option value="' + x[0] + '">' + esc(x[1]) + "</option>"; }).join("") + "</select></div></div>" +
    '<div class="f"><label class="rf-lb" for="rm">' + t("mail") + " <small>" + t("mailS") + '</small></label><input type="email" id="rm" autocomplete="email" maxlength="120"><p class="hint">' + t("mailH") + "</p></div>" +
    '<div class="rf-t" aria-hidden="true"><input type="text" id="rx" tabindex="-1" autocomplete="off"></div>' +
    '<label class="rf-k big"><input type="checkbox" id="rok"><span>' + t("ok") + ' <a href="policy.html#recensioni" target="_blank">' + t("priv") + '</a></span></label><p class="rf-e" id="re" role="alert"></p><button class="rv-btn full" id="rgo">' + t("send") + "</button></form>";
  var f = $("rform"), pic = "";
  var m = new URLSearchParams(location.search).get("m"), pre = m && [].slice.call(f.modello).filter(function(i){ return i.value === m; })[0];
  if (pre) { pre.checked = true; pre.parentNode.parentNode.prepend(pre.parentNode); }
  $("rq").addEventListener("input", function(){ var q = sNorm(this.value); f.querySelectorAll(".rf-m label[data-n]").forEach(function(x){ x.hidden = q && x.getAttribute("data-n").indexOf(q) < 0; }); });
  $("rq").addEventListener("keydown", function(e){ if (e.key === "Enter") e.preventDefault(); });
  function as(){ var n = $("rn").value.trim(); $("rasp").hidden = !n; if (n) $("ras").textContent = mask(n, $("rsolo").checked); }
  $("rn").addEventListener("input", as); $("rsolo").addEventListener("change", as);
  $("rp").addEventListener("change", function(){
    var file = this.files[0]; if (!file) return; var u = URL.createObjectURL(file), im = new Image();
    im.onload = function(){ // rimpicciolita qui: parte leggera e senza i dati nascosti dello scatto (es. posizione)
      var k = Math.min(1, 1100 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas"); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
      var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      var d = c.toDataURL("image/jpeg", .78); pic = d.split(",")[1]; $("rpv").src = d; $("rpv").hidden = false; $("rfw").hidden = false; $("rpt").textContent = t("phOk"); };
    im.onerror = function(){ URL.revokeObjectURL(u); pic = ""; $("rpv").hidden = true; $("rfw").hidden = true; $("rpt").textContent = t("phBad"); };
    im.src = u; });
  f.addEventListener("submit", function(e){
    e.preventDefault(); var v = function(n){ var x = f.querySelector("[name=" + n + "]:checked"); return x ? x.value : ""; }, mail = $("rm").value.trim(), n = $("rn").value.trim();
    var er = !v("modello") ? "e1" : !v("stelle") ? "e2" : !n ? "e3" : mail && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(mail) ? "e5" : !$("rok").checked ? "e4" : !REV_URL ? "soon" : "";
    $("re").textContent = er ? t(er) : ""; if (er) return;
    var b = $("rgo"); b.disabled = true; b.textContent = t("sending");
    fetch(REV_URL, { method: "POST", body: JSON.stringify({ modello: v("modello"), stelle: +v("stelle"), calzata: v("calzata"), testo: $("rt").value.trim(), nome: n, soloNome: $("rsolo").checked, citta: $("rc").value.trim(), paese: $("rk").value, email: mail, foto: pic, fit: !!pic && $("rfit").checked, ok: true, sito: $("rx").value, lingua: LANG }) })
      .then(function(r){ return r.json(); }).then(function(j){ if (!j.ok) throw 0;
        root.innerHTML = '<div class="rf"><h1 class="rv-dyn" tabindex="-1">' + t("ty") + '</h1><p class="in" style="margin-bottom:26px">' + t("tyT") + '</p><a class="rv-btn" href="index.html">' + t("shop") + "</a></div>"; scrollTo(0, 0); root.querySelector("h1").focus(); })
      .catch(function(){ $("re").textContent = t("e6"); b.disabled = false; b.textContent = t("send"); });
  });
}

function policy(){
  if (!/policy(\.html)?$/.test(location.pathname)) return; var m = document.querySelector("main.page"); if (!m) return;
  m.insertAdjacentHTML("beforeend", '<h2 id="recensioni">' + t("h") + "</h2>" + L.pol.replace("{mail}", MAIL)); if (location.hash === "#recensioni") $("recensioni").scrollIntoView();
}

document.addEventListener("DOMContentLoaded", function(){
  form();
  if (!REV_URL && !PREVIEW) return;   // non ancora attivo: il sito resta com'è
  policy(); var fill = menu();
  if ($("fits") || $("pd")) {
    // la sezione compare subito, con le ultime recensioni viste; Google risponde in 1-3 secondi e la aggiorna
    var old = []; if (REV_URL) try { old = clean(JSON.parse(localStorage.getItem(RK))).map(function(r){ return Object.assign({}, r, { p: false }); }); } catch(e){}
    var set = home(old);
    load().then(function(l){ set(l); prod(l); if (fill) fill(); }, function(){});
  }
  else if (fill) { var b = document.querySelector(".site-header .ibtn"); if (b) b.addEventListener("click", fill); }
});
})();
