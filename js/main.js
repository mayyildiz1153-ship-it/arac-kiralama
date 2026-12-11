// Tüm sayfalarda ortak: menü, karanlık mod, kur, yardımcı fonksiyonlar
const KUR = { TRY: { simge: "₺", oran: 1 }, EUR: { simge: "€", oran: null }, USD: { simge: "$", oran: null } };

function depoOku(anahtar, varsayilan) {
  try { const v = JSON.parse(localStorage.getItem(anahtar)); return v === null ? varsayilan : v; }
  catch (e) { return varsayilan; }
}
function depoYaz(anahtar, deger) { localStorage.setItem(anahtar, JSON.stringify(deger)); }
function aracBul(id) { return araclar.find(function (a) { return a.id === Number(id); }); }

function paraFormatla(tl, birim) {
  const k = KUR[birim] && KUR[birim].oran ? KUR[birim] : KUR.TRY;
  const ondalik = k === KUR.TRY ? 0 : 2;
  return (tl * k.oran).toLocaleString("tr-TR", { maximumFractionDigits: ondalik }) + " " + k.simge;
}

// Frankfurter API'sinden kur al; hata olursa false döner, fiyatlar TL kalır
async function kurlariAl() {
  try {
    const yanit = await fetch("https://api.frankfurter.dev/v1/latest?base=TRY&symbols=EUR,USD");
    if (!yanit.ok) throw new Error("API hatası " + yanit.status);
    const veri = await yanit.json();
    KUR.EUR.oran = veri.rates.EUR;
    KUR.USD.oran = veri.rates.USD;
    return true;
  } catch (hata) { return false; }
}

function toplamHesapla(arac, gun, ekIdler) {
  const ekler = ekHizmetler.filter(function (e) { return ekIdler.includes(e.id); }).map(function (e) {
    return { ad: e.ad, tutar: e.tur === "gunluk" ? e.fiyat * gun : e.fiyat };
  });
  const aracTutar = arac.gunlukFiyat * gun;
  const toplam = ekler.reduce(function (t, e) { return t + e.tutar; }, aracTutar);
  return { aracTutar, ekler, toplam };
}

function kartHtml(a, secenek) {
  const fav = secenek.fav;
  return '<article class="kart">' +
    '<img src="' + a.gorsel + '" alt="' + a.marka + " " + a.model + ' çizimi" width="240" height="110">' +
    "<h3>" + a.marka + " " + a.model + "</h3>" +
    '<p class="soluk">' + a.kategori + " · " + a.vites + "</p>" +
    '<p class="fiyat">' + paraFormatla(a.gunlukFiyat, secenek.para) + " <small>/ gün</small></p>" +
    '<div class="kart-alt"><a class="dugme" href="rezervasyon.html?arac=' + a.id + '">Kirala</a>' +
    (fav === null ? "" : '<button class="dugme ikincil" data-favori="' + a.id + '" aria-pressed="' + fav + '">' + (fav ? "Favoride" : "Favoriye ekle") + "</button>") +
    "</div></article>";
}

function hataYaz(id, mesaj) {
  document.getElementById("hata-" + id).textContent = mesaj;
  document.getElementById(id).setAttribute("aria-invalid", mesaj ? "true" : "false");
}

document.addEventListener("DOMContentLoaded", function () {
  // Karanlık mod
  const kayitliTema = depoOku("tema", window.matchMedia("(prefers-color-scheme: dark)").matches ? "koyu" : "acik");
  document.documentElement.dataset.tema = kayitliTema;
  document.getElementById("temaDugme").addEventListener("click", function () {
    const yeni = document.documentElement.dataset.tema === "koyu" ? "acik" : "koyu";
    document.documentElement.dataset.tema = yeni;
    depoYaz("tema", yeni);
  });
  // Mobil menü
  const menu = document.getElementById("menu"), dugme = document.getElementById("menuDugme");
  dugme.addEventListener("click", function () {
    const acik = menu.classList.toggle("acik");
    dugme.setAttribute("aria-expanded", acik);
  });
  // Açık sayfayı işaretle
  const sayfa = location.pathname.split("/").pop() || "index.html";
  menu.querySelectorAll("a").forEach(function (a) {
    if (a.getAttribute("href") === sayfa) a.setAttribute("aria-current", "page");
  });
});
