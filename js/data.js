// Araç, ek hizmet ve SSS verileri (dizi + nesne)
function arac(id, marka, model, kategori, vites, gunlukFiyat) {
  return { id, marka, model, kategori, vites, gunlukFiyat, gorsel: "images/arac-" + id + ".svg" };
}
const araclar = [
  arac(1, "Renault", "Clio", "Ekonomi", "Manuel", 1250),
  arac(2, "Fiat", "Egea", "Ekonomi", "Manuel", 1350),
  arac(3, "Hyundai", "i20", "Ekonomi", "Otomatik", 1450),
  arac(4, "Toyota", "Corolla", "Konfor", "Otomatik", 1900),
  arac(5, "Skoda", "Octavia", "Konfor", "Otomatik", 2100),
  arac(6, "Dacia", "Duster", "SUV", "Manuel", 2000),
  arac(7, "Nissan", "Qashqai", "SUV", "Otomatik", 2600),
  arac(8, "Mercedes", "Vito", "Minivan", "Otomatik", 3200)
];
const ekHizmetler = [
  { id: "kasko", ad: "Tam kasko", fiyat: 250, tur: "gunluk" },
  { id: "bebek", ad: "Bebek koltuğu", fiyat: 60, tur: "gunluk" },
  { id: "surucu", ad: "Ek sürücü", fiyat: 100, tur: "gunluk" },
  { id: "havalimani", ad: "Havalimanı teslimi", fiyat: 400, tur: "sabit" }
];
const sss = [
  { s: "Hangi belgeler gerekli?", c: "Geçerli ehliyet, kimlik veya pasaport ve kredi kartı yeterlidir." },
  { s: "Sürücü yaşı kaç olmalı?", c: "Sürücü en az 21 yaşında olmalı ve ehliyetini en az 1 yıldır taşımalıdır." },
  { s: "Rezervasyonu iptal edebilir miyim?", c: "Teslimden 24 saat öncesine kadar ücretsiz iptal edebilirsin." },
  { s: "Yakıt politikası nedir?", c: "Aracı teslim aldığın yakıt seviyesinde geri getirmen yeterlidir." }
];
