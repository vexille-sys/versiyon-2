const SERIT = ["web sitesi", "mobil uygulama", "özel yazılım", "sunucu bakımı", "Meta hesap yönetimi", "API entegrasyonu", "e-ticaret", "online destek"];
// Deney: sunucu türü, temsilî eşzamanlı ziyaretçi kapasitesi, çizim türü
const YAPILAR = [["Paylaşımlı hosting", 300, "paylasimli"], ["VPS", 1500, "vps"], ["Vexille Cloud", 2500, "bulut"]];
const KOD = {
  index: `merhaba(dunya) {\n  vexille\n    .kodla()\n    .yonet();\n  yaz('Hazırız');\n}`,
  ac: `//IZLE\nlog = site.oku();\nif (log.hata) {\n  hemen.duzelt();\n}`,
  sorun: `//SORUN\nwhile (kimse.bakmaz())\n{\n  surum\n    .eskir();\n  hata\n    .buyur();\n}`,
  yanki: `//EKIP\ntanis(vexille)\n{\n  nobet.tut();\n  sunucu.izle();\n  hesap.buyut();\n}`,
  yontem: `//YONTEM\ntasarla()\n{\n  ekran.ciz();\n}\nkodla()\n{\n  test.gec();\n}\nyonet()\n{\n  hesap.buyut();\n}`,
  platform: `//PANEL\nclass Panel {\n  string mod = "canli";\n  goster(site, sunucu, hesap);\n}`,
  ozellik: `//HIZMETLER\nfor (hizmet in vexille) {\n  hizmet.basla();\n}`,
  deney: `//YUK\nyuk = ziyaretci / kapasite;\nif (yuk > 1) {\n  sunucu.coker();\n}\nvexille.olcekle();`,
  son: `//SON\nreturn konusalim();`,
};
