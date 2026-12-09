# LinguaPath – Test Plan

## 1. Amaç
MVP işlevlerinin beklenen şekilde çalıştığını, kullanıcı verilerinin korunduğunu ve temel ekranların kullanılabilir olduğunu doğrulamak.

## 2. Manuel test senaryoları

| Test ID | Senaryo | Beklenen sonuç |
|---|---|---|
| TC-01 | Kullanıcı geçerli bilgilerle kayıt olur | Hesap oluşturulur |
| TC-02 | Kullanıcı hatalı parola ile giriş yapar | Anlaşılır hata mesajı gösterilir |
| TC-03 | Kullanıcı İngilizce A1 seviyesini seçer | A1 dersleri listelenir |
| TC-04 | Kelime kartı açılır | Kelime, anlam ve örnek görünür |
| TC-05 | Kelime deftere eklenir | Kelime kişisel listede görünür |
| TC-06 | Gramer alıştırması doğru cevaplanır | Doğru cevap/puan gösterilir |
| TC-07 | Quiz yanlış cevaplanır | Yanlış cevap geri bildirimi gösterilir |
| TC-08 | Ders tamamlanır | Ders ilerlemesi kaydedilir |
| TC-09 | Okuma etkinliği tamamlanır | Sonuç gösterilir |
| TC-10 | Dinleme etkinliği tamamlanır | Sonuç gösterilir |
| TC-11 | Kullanıcı çıkış yapar | Oturum sonlandırılır |
| TC-12 | Sayfa dar ekranda açılır | İçerik taşmadan kullanılabilir |

## 3. Güvenlik kontrolleri
- Parola düz metin olarak saklanmamalı.
- Yetkisiz kullanıcı korumalı verilere erişememeli.
- Gizli anahtarlar repoda bulunmamalı.
- Form girdileri doğrulanmalı.
- API hata yanıtları hassas bilgi sızdırmamalı.

## 4. Hata raporu alanları
Bug ID, başlık, açıklama, tekrar adımları, beklenen sonuç, gerçekleşen sonuç, önem (severity), öncelik (priority), ekran görüntüsü.

## 5. Test çıkış kriterleri
- Kritik akışlarda açık bloklayıcı hata bulunmaması
- Test sonuçlarının kaydedilmesi
- Bilinen eksiklerin PR açıklamasında belirtilmesi
