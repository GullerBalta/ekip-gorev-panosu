# Ekip Görev Panosu

Küçük bir yazılım ekibinin görevlerini To Do, In Progress ve Done sütunlarında takip ettiği pano. React, TypeScript ve Vite ile geliştirildi.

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

## Hata durumunu görme

Adresin sonuna `?hata=1` ekleyin: http://localhost:5173/?hata=1

"Tekrar dene" düğmesi görevleri yeniden yüklemeyi dener. Adreste `?hata=1` durduğu sürece hata tekrarlanır; normal panoya dönmek için bu kısmı silin.

## Testler

```bash
npm test
```

## Klavyeyle kullanım

`Tab` ile ilerlenir, düğmelerde `Enter`, alt görev kutularında `Boşluk` kullanılır. Klavyeyle taşınan görevde odak, kartla birlikte yeni sütuna geçer.

Bu, React ile geliştirdiğim ilk proje.