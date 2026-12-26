/* Nova Pilot - script de suivi (version 2). Installation : <script src="https://ryan5154.github.io/nova-pilot/nova.js" data-cle="TA_CLE_PUBLIQUE" defer></script>
   Ce fichier est public : il ne contient que l'adresse de collecte, jamais de clé secrète. Pour qu'un bouton soit ignoré : data-np-ignore */
(function () {
var SC=document.currentScript, CLE=(SC&&SC.getAttribute("data-cle"))||"", URL=(SC&&SC.getAttribute("data-url"))||"https://kmpqpcowvpgogunbacnw.supabase.co/functions/v1/super-task";
if(!/^[a-f0-9]{32}$/.test(CLE)) return;
if(window.__novaPilotOn) return; window.__novaPilotOn=1;
function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
var TZ="Abidjan CI|Accra GH|Adak US|Addis_Ababa ET|Adelaide AU|Aden YE|Algiers DZ|Almaty KZ|Amman JO|Amsterdam NL|Anadyr RU|Anchorage US|Andorra AD|Anguilla AI|Antananarivo MG|Antigua AG|Apia WS|Aqtau KZ|Aqtobe KZ|Araguaina BR|Aruba AW|Ashgabat TM|Asmara ER|Asmera ER|Astrakhan RU|Asuncion PY|Athens GR|Atikokan CA|Atyrau KZ|Auckland NZ|Azores PT|Baghdad IQ|Bahia BR|Bahia_Banderas MX|Bahrain BH|Baku AZ|Bamako ML|Bangkok TH|Bangui CF|Banjul GM|Barbados BB|Barnaul RU|Beirut LB|Belem BR|Belgrade RS|Belize BZ|Berlin DE|Bermuda BM|Beulah US|Bishkek KG|Bissau GW|Blanc-Sablon CA|Blantyre MW|Boa_Vista BR|Bogota CO|Boise US|Bougainville PG|Bratislava SK|Brazzaville CG|Brisbane AU|Broken_Hill AU|Brunei BN|Brussels BE|Bucharest RO|Budapest HU|Buenos_Aires AR|Bujumbura BI|Busingen DE|Cairo EG|Calcutta IN|Cambridge_Bay CA|Campo_Grande BR|Canary ES|Cancun MX|Cape_Verde CV|Caracas VE|Casablanca MA|Catamarca AR|Cayenne GF|Cayman KY|Center US|Ceuta ES|Chagos IO|Chatham NZ|Chicago US|Chihuahua MX|Chisinau MD|Chita RU|Christmas CX|Chuuk FM|Ciudad_Juarez MX|Cocos CC|Colombo LK|Comoro KM|Conakry GN|Copenhagen DK|Cordoba AR|Costa_Rica CR|Coyhaique CL|Creston CA|Cuiaba BR|Curacao CW|Dacca BD|Dakar SN|Damascus SY|Danmarkshavn GL|Dar_es_Salaam TZ|Darwin AU|Dawson CA|Dawson_Creek CA|Denver US|Detroit US|Dhaka BD|Dili TL|Djibouti DJ|Dominica DM|Douala CM|Dubai AE|Dublin IE|Dushanbe TJ|Easter CL|Edmonton CA|Efate VU|Eirunepe BR|El_Aaiun EH|El_Salvador SV|Eucla AU|Fakaofo TK|Famagusta CY|Faroe FO|Fiji FJ|Fort_Nelson CA|Fortaleza BR|Freetown SL|Funafuti TV|Gaborone BW|Galapagos EC|Gambier PF|Gaza PS|Gibraltar GI|Glace_Bay CA|Goose_Bay CA|Grand_Turk TC|Grenada GD|Guadalcanal SB|Guadeloupe GP|Guam GU|Guatemala GT|Guayaquil EC|Guernsey GG|Guyana GY|Halifax CA|Harare ZW|Havana CU|Hebron PS|Helsinki FI|Hermosillo MX|Ho_Chi_Minh VN|Hobart AU|Hong_Kong HK|Honolulu US|Hovd MN|Indianapolis US|Inuvik CA|Iqaluit CA|Irkutsk RU|Isle_of_Man IM|Istanbul TR|Jakarta ID|Jamaica JM|Jayapura ID|Jersey JE|Jerusalem IL|Johannesburg ZA|Juba SS|Jujuy AR|Juneau US|Kabul AF|Kaliningrad RU|Kamchatka RU|Kampala UG|Kanton KI|Karachi PK|Kathmandu NP|Katmandu NP|Kerguelen TF|Khandyga RU|Khartoum SD|Kiev UA|Kigali RW|Kinshasa CD|Kiritimati KI|Kirov RU|Knox US|Kolkata IN|Kosrae FM|Kralendijk BQ|Krasnoyarsk RU|Kuala_Lumpur MY|Kuching MY|Kuwait KW|Kwajalein MH|Kyiv UA|La_Paz BO|La_Rioja AR|Lagos NG|Libreville GA|Lima PE|Lindeman AU|Lisbon PT|Ljubljana SI|Lome TG|London GB|Lord_Howe AU|Los_Angeles US|Louisville US|Lower_Princes SX|Luanda AO|Lubumbashi CD|Lusaka ZM|Luxembourg LU|Macau MO|Maceio BR|Madeira PT|Madrid ES|Magadan RU|Mahe SC|Majuro MH|Makassar ID|Malabo GQ|Maldives MV|Malta MT|Managua NI|Manaus BR|Manila PH|Maputo MZ|Marengo US|Mariehamn AX|Marigot MF|Marquesas PF|Martinique MQ|Maseru LS|Matamoros MX|Mauritius MU|Mayotte YT|Mazatlan MX|Mbabane SZ|Melbourne AU|Mendoza AR|Menominee US|Merida MX|Metlakatla US|Mexico_City MX|Midway UM|Minsk BY|Miquelon PM|Mogadishu SO|Monaco MC|Moncton CA|Monrovia LR|Monterrey MX|Montevideo UY|Monticello US|Montserrat MS|Moscow RU|Muscat OM|Nairobi KE|Nassau BS|Nauru NR|Ndjamena TD|New_Salem US|New_York US|Niamey NE|Nicosia CY|Niue NU|Nome US|Norfolk NF|Noronha BR|Nouakchott MR|Noumea NC|Novokuznetsk RU|Novosibirsk RU|Nuuk GL|Ojinaga MX|Omsk RU|Oral KZ|Oslo NO|Ouagadougou BF|Pago_Pago AS|Palau PW|Panama PA|Paramaribo SR|Paris FR|Perth AU|Petersburg US|Phnom_Penh KH|Phoenix US|Pitcairn PN|Podgorica ME|Pohnpei FM|Pontianak ID|Port-au-Prince HT|Port_Moresby PG|Port_of_Spain TT|Porto-Novo BJ|Porto_Velho BR|Prague CZ|Puerto_Rico PR|Punta_Arenas CL|Pyongyang KP|Qatar QA|Qostanay KZ|Qyzylorda KZ|Rangoon MM|Rankin_Inlet CA|Rarotonga CK|Recife BR|Regina CA|Resolute CA|Reunion RE|Reykjavik IS|Riga LV|Rio_Branco BR|Rio_Gallegos AR|Riyadh SA|Rome IT|Saigon VN|Saipan MP|Sakhalin RU|Salta AR|Samara RU|Samarkand UZ|San_Juan AR|San_Luis AR|San_Marino SM|Santarem BR|Santiago CL|Santo_Domingo DO|Sao_Paulo BR|Sao_Tome ST|Sarajevo BA|Saratov RU|Scoresbysund GL|Seoul KR|Shanghai CN|Simferopol UA|Singapore SG|Sitka US|Skopje MK|Sofia BG|South_Georgia GS|Srednekolymsk RU|St_Barthelemy BL|St_Helena SH|St_Johns CA|St_Kitts KN|St_Lucia LC|St_Thomas VI|St_Vincent VC|Stanley FK|Stockholm SE|Swift_Current CA|Sydney AU|Tahiti PF|Taipei TW|Tallinn EE|Tarawa KI|Tashkent UZ|Tbilisi GE|Tegucigalpa HN|Tehran IR|Tell_City US|Thimphu BT|Thule GL|Tijuana MX|Tirane AL|Tokyo JP|Tomsk RU|Tongatapu TO|Toronto CA|Tortola VG|Tripoli LY|Tucuman AR|Tunis TN|Ulaanbaatar MN|Ulyanovsk RU|Urumqi CN|Ushuaia AR|Ust-Nera RU|Vaduz LI|Vancouver CA|Vatican VA|Vevay US|Vienna AT|Vientiane LA|Vilnius LT|Vincennes US|Vladivostok RU|Volgograd RU|Wake UM|Wallis WF|Warsaw PL|Whitehorse CA|Winamac US|Windhoek NA|Winnipeg CA|Yakutat US|Yakutsk RU|Yangon MM|Yekaterinburg RU|Yerevan AM|Zagreb HR|Zurich CH";
function pays() {                                   // pays du visiteur (d'après le fuseau horaire de son appareil)
  try { var c = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").split("/").pop(), t = "|" + TZ, i = t.indexOf("|" + c + " ");
    if (c && i >= 0) return t.substr(i + c.length + 2, 2); } catch (e) {}
  try { var l = (navigator.language || "").split("-")[1]; if (/^[A-Za-z]{2}$/.test(l || "")) return l.toUpperCase(); } catch (e) {}
  return "";
}
function nomSource() {                              // d'où vient la visite : réseau, moteur de recherche, site, ou à défaut le navigateur
  var ua = navigator.userAgent || "", q = location.search.match(/[?&]utm_source=([^&]+)/i), u = "";
  try { u = q ? decodeURIComponent(q[1]).toLowerCase() : ""; } catch (e) {}
  var h = ((document.referrer || "").toLowerCase().match(/^(?:https?|android-app):\/\/([^\/?#:]+)/) || [])[1] || "";
  h = h.replace(/^www\./, ""); if (h === location.hostname) h = "";
  var qs = location.search, ci = /[?&]fbclid=/.test(qs) ? "facebook" : /[?&]ttclid=/.test(qs) ? "tiktok" : /[?&]igshid=/.test(qs) ? "instagram" : /[?&](gclid|wbraid|gbraid)=/.test(qs) ? "google" : "";
  var s = u || h || ci, R = [["facebook", /facebook|katana|(^|\.)fb\./], ["instagram", /instagram/], ["tiktok", /tiktok/], ["whatsapp", /whatsapp|(^|\.)wa\.me/],
    ["youtube", /youtube|youtu\.be/], ["google", /google/], ["bing", /bing/], ["twitter", /twitter|(^|\.)t\.co$|(^|\.)x\.com$/], ["telegram", /telegram|(^|\.)t\.me$/],
    ["snapchat", /snapchat/], ["linkedin", /linkedin|lnkd\.in/]];
  if (s) { for (var i = 0; i < R.length; i++) if (R[i][1].test(s)) return R[i][0]; return s.slice(0, 40); }
  if (/FBAN|FBAV|FB_IAB/.test(ua)) return "facebook";
  if (/Instagram/.test(ua)) return "instagram";
  if (/musical_ly|BytedanceWebview|TikTok/i.test(ua)) return "tiktok";
  if (/Snapchat/i.test(ua)) return "snapchat";
  if (/EdgA?\/|Edg\//.test(ua)) return "edge";
  if (/OPR\/|Opera/.test(ua)) return "opera";
  if (/SamsungBrowser/.test(ua)) return "samsung";
  if (/Firefox|FxiOS/.test(ua)) return "firefox";
  if (/Chrome|CriOS/.test(ua)) return "chrome";
  if (/Safari/.test(ua)) return "safari";
  return "direct";
}
var vid = ls("np_vid"), nouveau = false;
if (!vid) { vid = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()); ls("np_vid", vid); nouveau = true; }
var src = ls("np_src");
if (!src) { src = nomSource(); ls("np_src", src); }
var appareil = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "mobile" : "ordinateur", pa = pays();
function send(type, d) {
d = d || {};
var body = JSON.stringify({ cle: CLE, type: type, visiteur: vid, ref: src, source: src, pays: pa, appareil: appareil, nouveau: nouveau, page: location.pathname,
montant: d.montant, produit: d.produit, niveau: d.niveau, texte: d.texte, duree: d.duree, ref_externe: d.ref });
try { if (navigator.sendBeacon && navigator.sendBeacon(URL, new Blob([body], { type: "text/plain" }))) return; } catch (e) {}
try { fetch(URL, { method: "POST", body: body, keepalive: true, headers: { "Content-Type": "text/plain" } }); } catch (e) {}
}
window.NovaPilot = window.NovaPilot || {};
window.NovaPilot.track = send;
window.NovaPilot.visiteur = vid;                 // identifiant anonyme du visiteur : ton serveur peut l'envoyer avec un abonnement ou une vente pour relier cet achat à son parcours
send("visite");
window.addEventListener("load", function () {          // vitesse réelle de la page
setTimeout(function () {
try { var n = performance.getEntriesByType("navigation")[0]; var t = n ? n.loadEventEnd : (performance.timing.loadEventEnd - performance.timing.navigationStart);
if (t > 0) send("performance", { duree: Math.round(t) }); } catch (e) {}
}, 0);
});
setInterval(function () { if (!document.hidden) send("ping"); }, 30000);
var vus = {}, nbInc = 0;
function incident(txt, niv) { if (vus[txt] || nbInc >= 12) return; vus[txt] = 1; nbInc++; send("incident", { niveau: niv || "Moyen", texte: txt }); }
function chemin(u) { try { var a = document.createElement("a"); a.href = u; return a.pathname.slice(0, 80); } catch (x) { return "?"; } }
window.addEventListener("error", function (e) {
  var el = e.target;
  if (el && el !== window && el.tagName && /^(IMG|SCRIPT|LINK|VIDEO|AUDIO|SOURCE)$/.test(el.tagName)) { incident("Fichier introuvable : " + chemin(el.src || el.href), "Info"); return; }
  incident("Erreur JavaScript : " + String(e.message).slice(0, 120));
}, true);
// --- appels du site qui échouent (paiement, panier, connexion...) ---
var echecs = {}, formEnCours = null, derniere = Date.now();
function marque() { derniere = Date.now(); }
var RX_AUTH = /login|log-in|signin|sign-in|connex|auth|token|session/i, RX_INS = /inscri|signup|sign-up|register|creer-compte|create-account/i;
function inscriptionReussie() { if (!ls("np_ins")) { ls("np_ins", "1"); send("inscription"); } }
function recent() { return formEnCours && Date.now() - formEnCours.t < 8000; }
function appelDebut() { marque(); if (recent()) formEnCours.ajax = true; }
function appelFini(u, code, meth) {                  // appelé à la fin de chaque appel du site
  var c = chemin(u); if (!c || (u + "").indexOf(URL) === 0) return;
  var ok = code >= 200 && code < 400, fe = recent() ? formEnCours : null, ins = RX_INS.test(c) || (fe && fe.ins);
  if (ok) { if (String(meth || "GET").toUpperCase() === "POST" && ins) inscriptionReussie(); return; }
  var auth = RX_AUTH.test(c);
  if ((auth || ins) && code >= 400 && code < 500 && code !== 404) {   // refus normal (mauvais mot de passe...) : alerte seulement au 3e refus
    echecs[c] = (echecs[c] || 0) + 1;
    if (echecs[c] === 3) incident((ins ? "Inscriptions refusées 3 fois de suite (code " : "Connexions refusées 3 fois de suite (code ") + code + ") : " + c, "Moyen");
    return;
  }
  if (code === 401 || code === 403) { incident("Session expirée ou accès refusé (" + code + ") : " + c, "Moyen"); return; }
  var grave = code === 0 || code >= 500 || /pay|paie|order|command|checkout|cart|panier|abonn|subscri|login|connex|signup|inscri/i.test(c);
  incident((fe ? "Échec d'envoi du formulaire (" : "Appel échoué (") + code + ") : " + c, grave ? "Critique" : "Moyen");
}
try { var f0 = window.fetch; if (f0) window.fetch = function (r, o) { var u = typeof r === "string" ? r : (r && r.url) || "", me = (o && o.method) || (r && r.method) || "GET"; appelDebut();
  return f0.apply(this, arguments).then(function (res) { if (res) appelFini(u, res.status, me); return res; }, function (err) { appelFini(u, 0, me); throw err; }); }; } catch (e) {}
try { var xo = XMLHttpRequest.prototype.open, xs = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (m, u) { this.__npu = u; this.__npm = m; return xo.apply(this, arguments); };
  XMLHttpRequest.prototype.send = function () { var x = this; appelDebut(); x.addEventListener("loadend", function () { appelFini(x.__npu || "", x.status, x.__npm); }); return xs.apply(this, arguments); }; } catch (e) {}
// --- page introuvable (404) ---
window.addEventListener("load", function () { try { var n = performance.getEntriesByType("navigation")[0];
  if ((n && n.responseStatus >= 400) || /\b404\b|page introuvable|page not found/i.test(document.title)) incident("Page introuvable (404) : " + location.pathname.slice(0, 80), "Moyen"); } catch (e) {} });
// --- parcours : étapes (produit, panier, paiement, commande réussie) d'après l'adresse de la page ---
(function () { var p = location.pathname.toLowerCase(), etape = /merci|thank|success|confirmation|commande-ok/.test(p) ? "commande_ok" : /checkout|paiement|payment|pay\b/.test(p) ? "paiement" : /panier|cart|basket/.test(p) ? "panier" : /produit|product|article|boutique|shop/.test(p) ? "produit_vu" : /tarif|prix|pricing|abonnement|plans?/.test(p) ? "prix_vu" : "";
  if (etape) send("activite", { texte: "etape", produit: etape }); })();
// --- clics sur les boutons importants ---
var nbClics = 0, MOTS = /acheter|ajouter au panier|commander|payer|paiement|s'abonner|abonner|essai|inscri|créer un compte|creer un compte|contact|whatsapp/i;
document.addEventListener("click", function (e) { try { var b = e.target.closest && e.target.closest("[data-np],button,a,input[type=submit]"); if (!b || nbClics >= 30) return;
  var l = (b.getAttribute("data-np") || b.innerText || b.value || "").replace(/\s+/g, " ").trim().slice(0, 40);
  if (l && (b.hasAttribute("data-np") || MOTS.test(l))) { nbClics++; send("activite", { texte: "clic", produit: l }); } } catch (x) {} }, true);
// --- formulaires : inscription réussie, formulaire qui ne réagit pas ---
function nomForm(f) { var t = (f.getAttribute("aria-label") || f.id || f.getAttribute("name") || "").trim(); if (!t) { var b = f.querySelector("button,input[type=submit]"); t = b ? (b.innerText || b.value || "").trim() : ""; } return (t || "formulaire").replace(/\s+/g, " ").slice(0, 40); }
document.addEventListener("submit", function (e) { try { var f = e.target; if (!f || !f.querySelector) return;
  var pw = f.querySelector("input[type=password]"), id = (f.id + " " + f.className + " " + f.getAttribute("action") + " " + location.pathname + " " + (f.innerText || "").slice(0, 200)).toLowerCase();
  var fe = formEnCours = { t: Date.now(), ajax: false, ins: !!(pw && /inscri|signup|sign-up|register|créer un compte|creer un compte|create account/.test(id)), nom: nomForm(f), fini: false };
  setTimeout(function () { if (formEnCours === fe && !fe.ajax && !fe.fini) incident("Formulaire sans réaction : « " + fe.nom + " » sur " + location.pathname.slice(0, 60), "Moyen"); }, 5000);
} catch (x) {} }, true);
window.addEventListener("pagehide", function () { try { var fe = formEnCours;     // formulaire classique : la page change, on compte l'inscription
  if (fe && !fe.fini && !fe.ajax && Date.now() - fe.t < 8000) { fe.fini = true; if (fe.ins) inscriptionReussie(); } } catch (x) {} });
// --- boutons qui ne réagissent pas (clics morts) ---
["scroll", "hashchange", "popstate", "pagehide", "beforeunload", "play", "toggle"].forEach(function (n) { window.addEventListener(n, marque, true); });
try { new MutationObserver(marque).observe(document.documentElement, { childList: true, subtree: true, attributes: true, characterData: true }); } catch (e) {}
var mortes = {};
document.addEventListener("click", function (e) { try { var b = e.target.closest && e.target.closest("button,a[href],[role=button],input[type=submit],input[type=button]");
  if (!b || b.disabled || b.closest("[data-np-ignore]") || b.getAttribute("aria-disabled") === "true") return;
  var tag = b.tagName, h = tag === "A" ? (b.getAttribute("href") || "").trim() : "";
  if (tag === "A" && !(h === "" || h === "#" || /^javascript:/i.test(h))) return;           // vrai lien : le navigateur s'en occupe
  if ((b.type === "submit" || b.type === "reset") && b.form) return;                              // géré par le formulaire
  var l = (b.getAttribute("aria-label") || b.innerText || b.value || "").replace(/\s+/g, " ").trim().slice(0, 40); if (!l) return;
  var t = Date.now(), k = l + "|" + location.pathname;
  setTimeout(function () { if (derniere >= t) return; mortes[k] = (mortes[k] || 0) + 1; if (mortes[k] === 2) incident("Bouton sans réaction : « " + l + " » sur " + location.pathname.slice(0, 60), "Moyen"); }, 1200);
} catch (x) {} }, true);
// --- temps passé et pages vues ---
var t0 = Date.now(), pv = 0; try { pv = (parseInt(sessionStorage.getItem("np_pv") || "0", 10) || 0) + 1; sessionStorage.setItem("np_pv", String(pv)); } catch (e) { pv = 1; }
var envoye = false; function fin() { if (envoye) return; envoye = true; var s = Math.round((Date.now() - t0) / 1000); if (s >= 2) send("activite", { texte: "temps", duree: s * 1000, produit: "pages:" + pv }); }
document.addEventListener("visibilitychange", function () { if (document.hidden) { fin(); } else { envoye = false; t0 = Date.now(); } });
window.addEventListener("pagehide", fin);
window.addEventListener("unhandledrejection", function (e) { incident("Erreur (promesse) : " + String(e.reason && e.reason.message || e.reason).slice(0, 120)); });
})();
