// İletişim sayfası: SSS listesi ve form doğrulama
document.getElementById("sssListe").innerHTML = sss.map(function (m) {
  return "<details><summary>" + m.s + "</summary><p>" + m.c + "</p></details>";
}).join("");

const form = document.getElementById("iletisimForm");
function mesajDogrula() {
  let gecerli = true;
  function kontrol(id, uygun, mesaj) { hataYaz(id, uygun ? "" : mesaj); if (!uygun) gecerli = false; }
  kontrol("ad", form.ad.value.trim().length >= 3, "Adını en az 3 karakterle yaz.");
  kontrol("eposta", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.eposta.value.trim()), "Geçerli bir e-posta yaz, örneğin ad@site.com.");
  kontrol("konu", form.konu.value !== "", "Bir konu seç.");
  kontrol("mesaj", form.mesaj.value.trim().length >= 10, "Mesajın en az 10 karakter olmalı.");
  return gecerli;
}
form.addEventListener("input", function (olay) { if (olay.target.id) hataYaz(olay.target.id, ""); });
form.addEventListener("submit", function (olay) {
  olay.preventDefault();
  const sonuc = document.getElementById("sonuc");
  if (!mesajDogrula()) { sonuc.textContent = "Formda düzeltilecek alanlar var."; return; }
  sonuc.textContent = "Mesajın alındı, en geç 1 iş günü içinde dönüş yapacağız.";
  form.reset();
});
