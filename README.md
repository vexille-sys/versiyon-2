# Vexille Bilişim tanıtım sitesi

Vexille Bilişim'in (yazılım, sunucu bakımı, Meta hesap yönetimi) tanıtım sitesi. Görsel dil ethiack.com'dan esinlenir; kod, metin ve 3B sahneler özgündür. Deney bölümündeki rakamlar temsilîdir.

    python -m http.server 4393
    # http://localhost:4393

Derleme yok, sunucu gerekir (ES modülü). Kütüphaneler CDN'den: Three.js, Lenis.

- `js/data.js`: editör etiketleri, akan şerit, deney sunucu türleri, konsol kodu
- `js/app.js`: konsol, ses, kaydırma, küçük tuval animasyonları, sunucu yükü deneyi
- `js/sahne.js`: 3B kod editörü (mozaik/termal efekt), dilimli V logosu, dizüstü ile müşteri paneli ekranı
- `css/style.css`: renkler dosyanın başında
- `img/`: logo.webp (koyu zemin), logo-koyu.webp (açık zemin)
