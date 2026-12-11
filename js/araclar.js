// Araçlar sayfası: arama, filtre, sıralama, favoriler, döviz
const durum = { arama: "", kategori: "Tümü", sirala: "varsayilan", sadeceFavori: false, para: "TRY" };
let favoriler = depoOku("favoriler", []);
const liste = document.getElementById("liste"), sayac = document.getElementById("sayac");
const aramaKutusu = document.getElementById("arama"), kurUyari = document.getElementById("kurUyari");

function araclariListele() {
  let sonuc = araclar.filter(function (arac) {
    const tamAd = (arac.marka + " " + arac.model).toLowerCase();
    const kategoriUygun = durum.kategori === "Tümü" || arac.kategori === durum.kategori;
    const favoriUygun = !durum.sadeceFavori || favoriler.includes(arac.id);
    return tamAd.includes(durum.arama) && kategoriUygun && favoriUygun;
  });
  if (durum.sirala === "artan") sonuc.sort(function (a, b) { return a.gunlukFiyat - b.gunlukFiyat; });
  if (durum.sirala === "azalan") sonuc.sort(function (a, b) { return b.gunlukFiyat - a.gunlukFiyat; });
  sayac.textContent = sonuc.length + " araç bulundu";
  liste.innerHTML = sonuc.length
    ? sonuc.map(function (a) { return kartHtml(a, { fav: favoriler.includes(a.id), para: durum.para }); }).join("")
    : '<p class="bos">Aramanla eşleşen araç yok. Arama kutusunu temizle veya başka bir kategori seç.</p>';
}

aramaKutusu.addEventListener("input", function () {
  durum.arama = aramaKutusu.value.trim().toLowerCase();
  araclariListele();
});
document.getElementById("kategori").addEventListener("change", function (e) { durum.kategori = e.target.value; araclariListele(); });
document.getElementById("sirala").addEventListener("change", function (e) { durum.sirala = e.target.value; araclariListele(); });
document.getElementById("favSecim").addEventListener("change", function (e) { durum.sadeceFavori = e.target.checked; araclariListele(); });

// Kartlar sonradan oluştuğu için olay, kartları içeren listeye bağlanır
liste.addEventListener("click", function (olay) {
  const dugme = olay.target.closest("[data-favori]");
  if (!dugme) return;
  const id = Number(dugme.dataset.favori);
  favoriler = favoriler.includes(id) ? favoriler.filter(function (f) { return f !== id; }) : favoriler.concat(id);
  depoYaz("favoriler", favoriler);
  araclariListele();
});

document.getElementById("para").addEventListener("change", async function (e) {
  durum.para = e.target.value;
  kurUyari.textContent = "";
  if (durum.para !== "TRY" && !KUR[durum.para].oran) {
    const basarili = await kurlariAl();
    if (!basarili) {
      kurUyari.textContent = "Döviz kuru şu an alınamadı, fiyatlar TL olarak gösteriliyor.";
      durum.para = "TRY";
      e.target.value = "TRY";
    }
  }
  araclariListele();
});
araclariListele();
