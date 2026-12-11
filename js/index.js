// Ana sayfa: hızlı fiyat hesaplama ve öne çıkan araçlar
const secim = document.getElementById("hAarac"), gunKutu = document.getElementById("hGun");
const sonuc = document.getElementById("hSonuc"), hata = document.getElementById("hata-hGun");
secim.innerHTML = araclar.map(function (a) {
  return '<option value="' + a.id + '">' + a.marka + " " + a.model + "</option>";
}).join("");

function hizliHesapla() {
  const gun = Number(gunKutu.value), arac = aracBul(secim.value);
  if (!gunKutu.value || !Number.isInteger(gun) || gun < 1 || gun > 60) {
    hata.textContent = "Gün sayısını 1 ile 60 arasında bir tam sayı olarak yaz.";
    sonuc.textContent = "—";
    return;
  }
  hata.textContent = "";
  sonuc.textContent = paraFormatla(toplamHesapla(arac, gun, []).toplam, "TRY");
  document.getElementById("hLink").href = "rezervasyon.html?arac=" + arac.id;
}
secim.addEventListener("change", hizliHesapla);
gunKutu.addEventListener("input", hizliHesapla);
hizliHesapla();

document.getElementById("oneCikanlar").innerHTML = [1, 4, 7].map(function (id) {
  return kartHtml(aracBul(id), { fav: null, para: "TRY" });
}).join("");
