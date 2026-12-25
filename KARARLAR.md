# Kararlar

## 1. Telefonda tek sütun

- **Karar:** 768 pikselden dar ekranlarda yalnızca bir sütun görünüyor. Üstteki To Do, In Progress ve Done düğmeleriyle diğerlerine geçiliyor; düğmelerde görev sayıları da yazıyor.
- **Neden:** To Do sütununda 103 görev var. Sütunlar alt alta dizilseydi Done'a ulaşmak için hepsini kaydırmak gerekirdi.
- **Alternatif:** Sütunları alt alta dizmek veya yana kaydırmak.
- **Bedeli:** Telefonda üç sütun aynı anda görülemiyor. Taşınan kart ekrandan kaybolduğu için nereye gittiği bildirimle söyleniyor.

## 2. Taşıma kuralları bileşenlerin dışında

- **Karar:** Sıradaki durum ve taşıma engeli `taskRules.ts` içindeki küçük fonksiyonlarda.
- **Neden:** Kart düğmenin görünümü için, pano da taşıma sırasında aynı kuralı kullanıyor. Kurallar ekran açılmadan test edilebiliyor.
- **Alternatif:** Kontrolü doğrudan `TaskCard` içine yazmak.
- **Bedeli:** Kartın davranışını anlamak için ikinci bir dosyaya da bakmak gerekiyor.

## 3. Sürükle-bırak yerine tek düğme

- **Karar:** Her kartta yalnızca sıradaki duruma taşıyan bir düğme var. Done sütununda düğme yok.
- **Neden:** Durum yalnızca bir adım ilerleyebildiği için seçilecek tek hedef var. Düğme telefonda ve klavyeyle de aynı şekilde çalışıyor. Engel varsa nedeni düğmenin yanında yazıyor.
- **Alternatif:** Sürükle-bırak veya durum menüsü.
- **Bedeli:** Sürükle-bırak bekleyen kullanıcıya daha az alışıldık gelebilir.

## 4. Durum yönetimi için ek kütüphane yok

- **Karar:** Görevler `useBoard` hook'unda; filtreler, form ve kayıt durumları `Board` içinde `useState` ile tutuluyor.
- **Neden:** Tek sayfa var ve görevleri yalnızca pano kullanıyor. Veri en fazla iki bileşen aşağıya iniyor.
- **Alternatif:** Redux veya Zustand.
- **Bedeli:** Yeni sayfalar eklenirse veriyi paylaşmak için bu yapıyı değiştirmek gerekir.

## 5. Yeni görevde bütün alanlar zorunlu

- **Karar:** Başlık, atanan kişi, öncelik ve son tarih zorunlu. Son tarih geçmişte olamaz.
- **Neden:** Verilen dosyada 5 görev kimseye atanmamış, 6 görevin son tarihi yok. Yeni görevlerin bu eksikleri artırmasını istemedim.
- **Alternatif:** Yalnızca başlığı zorunlu tutmak.
- **Bedeli:** Sorumlusu veya tarihi henüz belli olmayan bir iş eklenemiyor.

## Düşünme sorusu: "kaydedilemedi"

**1. Mehmet ekranda ne görmeli?** Kart eski sütununa, In Progress'e dönmeli. Üzerinde "Kaydedilemedi, görev geri alındı" yazısı ve "Tekrar dene" düğmesi görünmeli. Kart Done'da kalsaydı Mehmet işin kaydedildiğini sanırdı. Sessizce geri dönseydi de nedenini anlamazdı.

**2. Kodumda nasıl yönettim?** Bu davranışı kodladım:

- `Board` içindeki `handleMove` kartı hemen taşıyor, sonra `boardService.ts` içindeki `saveStatus` fonksiyonunu çağırıyor.
- Hata gelirse yalnızca o görevin durumu eski hâline dönüyor. Bütün listeyi geri yüklemek, beklerken yapılan diğer değişiklikleri de silerdi.
- Kayıt sürerken kartta "Kaydediliyor…" yazıyor ve o kart yeniden taşınamıyor. Böylece aynı görev için iki istek karışmıyor.

## Ek özellik: başarısız kaydı geri alma

- **Neden ekledim:** Kartın beklemeden taşınması hızlı hissettiriyor, ama kayıt başarısız olursa ekran yanlış bilgi gösterir. Bu özellik ekranı sunucuyla uyumlu tutuyor.
- **Ne kazandırdı:** Kullanıcı hangi görevin kaydedilmediğini kartın üzerinde görüyor ve oradan tekrar deneyebiliyor. Davranış otomatik testle de kontrol ediliyor.
- **Bedeli:** Yalnızca görev taşımayı kapsıyor. Alt görev işaretleme ve yeni görev ekleme sunucuya kaydedilmiş gibi davranmıyor.

## Belgede belirtilmeyen durumlar

- Son günü bugün olan görev gecikmiş sayılmaz.
- Kartlar son tarihe göre sıralanır, tarihi olmayanlar en altta durur. Böylece gecikenler ilk görülür.
- Done durumundaki görevin alt görevleri değiştirilemez. Yoksa bitmemiş alt görevi olan bir Done görev oluşurdu.
- Bitmemiş alt görevler, görevin To Do'dan In Progress'e geçmesini engellemez.
- Yeni görev eklenince filtreler temizlenir, yoksa eklenen görev görünmeyebilirdi.
- Eksik verilerde "Atanmamış" ve "Son tarih yok" yazar, uzun başlıklar kesilmeden alt satıra geçer.