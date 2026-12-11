// Rezervasyon: form doğrulama, canlı fiyat özeti, localStorage kaydı
const form = document.getElementById("rezForm"), ozet = document.getElementById("ozet");
const bugun = new Date().toISOString().slice(0, 10);
let para = "TRY";
form.arac.innerHTML = '<option value="">Araç seç</option>' + araclar.map(function (a) {
  return '<option value="' + a.id + '">' + a.marka + " " + a.model + "</option>";
}).join("");
document.getElementById("ekler").innerHTML = ekHizmetler.map(function (e) {
  return '<label class="onay"><input type="checkbox" name="ek" value="' + e.id + '"> ' + e.ad + " (+" + e.fiyat + " ₺" + (e.tur === "gunluk" ? "/gün" : "") + ")</label>";
}).join("");
form.alis.min = bugun;
const adres = new URLSearchParams(location.search).get("arac");
if (aracBul(adres)) form.arac.value = adres;

function gunSayisi() {
  return Math.round((new Date(form.teslim.value) - new Date(form.alis.value)) / 86400000);
}
function seciliEkler() {
  return Array.from(form.querySelectorAll('input[name="ek"]:checked')).map(function (k) { return k.value; });
}
function ozetGuncelle() {
  const arac = aracBul(form.arac.value), gun = gunSayisi();
  if (!arac || !(gun >= 1)) { ozet.innerHTML = '<p class="soluk">Araç ve tarihleri seç, toplam tutar burada görünür.</p>'; return; }
  const h = toplamHesapla(arac, gun, seciliEkler());
  ozet.innerHTML = "<p>" + arac.marka + " " + arac.model + ", " + gun + " gün: <strong>" + paraFormatla(h.aracTutar, para) + "</strong></p>" +
    h.ekler.map(function (e) { return "<p>" + e.ad + ": " + paraFormatla(e.tutar, para) + "</p>"; }).join("") +
    '<p class="toplam">Toplam: ' + paraFormatla(h.toplam, para) + "</p>";
}

function formuDogrula() {
  let gecerli = true;
  function kontrol(id, uygun, mesaj) { hataYaz(id, uygun ? "" : mesaj); if (!uygun) gecerli = false; }
  const ad = form.ad.value.trim();
  kontrol("ad", ad.split(/\s+/).length >= 2 && ad.length >= 5, "Adını ve soyadını birlikte yaz.");
  kontrol("eposta", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.eposta.value.trim()), "Geçerli bir e-posta yaz, örneğin ad@site.com.");
  kontrol("telefon", /^0?5\d{9}$/.test(form.telefon.value.replace(/\s/g, "")), "Telefonu 05XX XXX XX XX biçiminde yaz.");
  kontrol("yas", Number(form.yas.value) >= 21 && Number(form.yas.value) <= 80, "Sürücü yaşı 21 ile 80 arasında olmalı.");
  kontrol("arac", form.arac.value !== "", "Bir araç seç.");
  kontrol("alis", form.alis.value !== "" && form.alis.value >= bugun, "Bugün veya sonrası bir alış tarihi seç.");
  kontrol("teslim", form.teslim.value !== "" && gunSayisi() >= 1, "Teslim tarihi alış tarihinden sonra olmalı.");
  kontrol("kosul", form.kosul.checked, "Devam etmek için koşulları kabul et.");
  return gecerli;
}

function kayitlariCiz() {
  const kayitlar = depoOku("rezervasyonlar", []);
  document.getElementById("kayitlar").innerHTML = kayitlar.length ? kayitlar.map(function (k, i) {
    return "<li><span><strong>" + k.kod + "</strong> " + k.arac + ", " + k.alis + " / " + k.teslim + ", " + paraFormatla(k.toplam, "TRY") +
      '</span> <button class="dugme ikincil" data-sil="' + i + '">Sil</button></li>';
  }).join("") : '<li class="soluk">Henüz kayıtlı rezervasyon yok.</li>';
}

form.addEventListener("input", function (olay) {
  if (olay.target.id) hataYaz(olay.target.id, ""); // yalnızca o alanın eski mesajını temizler
  ozetGuncelle();
});
form.addEventListener("submit", function (olay) {
  olay.preventDefault();
  if (!formuDogrula()) { document.getElementById("sonuc").textContent = "Formda düzeltilecek alanlar var."; return; }
  const arac = aracBul(form.arac.value), gun = gunSayisi();
  const rezervasyon = {
    kod: "RT" + Date.now().toString().slice(-6), ad: form.ad.value.trim(),
    arac: arac.marka + " " + arac.model, alis: form.alis.value, teslim: form.teslim.value,
    toplam: toplamHesapla(arac, gun, seciliEkler()).toplam
  };
  const kayitlar = depoOku("rezervasyonlar", []);
  kayitlar.push(rezervasyon);
  depoYaz("rezervasyonlar", kayitlar);
  document.getElementById("sonuc").textContent = "Rezervasyonun alındı. Kodun: " + rezervasyon.kod;
  form.reset();
  ozetGuncelle();
  kayitlariCiz();
});
document.getElementById("kayitlar").addEventListener("click", function (olay) {
  const sil = olay.target.closest("[data-sil]");
  if (!sil) return;
  const kayitlar = depoOku("rezervasyonlar", []);
  kayitlar.splice(Number(sil.dataset.sil), 1);
  depoYaz("rezervasyonlar", kayitlar);
  kayitlariCiz();
});
document.getElementById("para").addEventListener("change", async function (e) {
  para = e.target.value;
  if (para !== "TRY" && !KUR[para].oran && !(await kurlariAl())) {
    document.getElementById("kurUyari").textContent = "Döviz kuru şu an alınamadı, fiyatlar TL olarak gösteriliyor.";
    para = "TRY"; e.target.value = "TRY";
  } else document.getElementById("kurUyari").textContent = "";
  ozetGuncelle();
});
ozetGuncelle();
kayitlariCiz();
