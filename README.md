# Ekip Görev Panosu

Küçük bir yazılım ekibinin görevlerini To Do, In Progress ve Done sütunlarında takip ettiği pano. React, TypeScript ve Vite ile geliştirildi.

Bu, React ile geliştirdiğim ilk proje.

Teknik kararlar ve nedenleri: [KARARLAR.md](KARARLAR.md)

## Ekran görüntüleri

**Bilgisayar**

![Panonun bilgisayar görünümü](docs/pano-bilgisayar.png)

**Telefon (375 piksel)**

<img src="docs/pano-telefon.png" alt="Panonun telefon görünümü" width="300">

## Kurulum

Gereken: [Node.js](https://nodejs.org) 22.12 veya daha yeni bir sürüm.

```bash
git clone https://github.com/GullerBalta/ekip-gorev-panosu.git
cd ekip-gorev-panosu
npm install
```

## Çalıştırma

```bash
npm run dev
```

Uygulama http://localhost:5173 adresinde açılır. Yapılan değişiklikler sayfa yenilenince kaybolur.

## Hata durumlarını görme

**Yükleme hatası:** http://localhost:5173/?hata=1

Görevler yüklenmez, hata mesajı ve "Tekrar dene" düğmesi görünür.

**Kaydetme hatası:** http://localhost:5173/?hata=kayit

Bir görevi taşıyın. Kart hemen yer değiştirir, yaklaşık 1 saniye sonra eski sütununa döner ve nedeni kartın üzerinde yazar.

Adreste `?hata=...` durduğu sürece "Tekrar dene" de hata verir. Normal panoya dönmek için bu kısmı silin.

## Testler

```bash
npm test
```

## Klavyeyle kullanım

`Tab` ile ilerlenir, düğmelerde `Enter`, alt görev kutularında `Boşluk` kullanılır. Klavyeyle taşınan görevde odak, kartla birlikte yeni sütuna geçer.