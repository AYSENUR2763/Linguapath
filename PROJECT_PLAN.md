# LinguaPath – Project Plan

## 1. Proje özeti
LinguaPath; öğrenme içeriklerini uygulamalı etkinlikler ve kişisel ilerleme takibiyle birleştiren web tabanlı bir yabancı dil öğrenme platformudur.

- **Proje türü:** Web tabanlı eğitim platformu
- **Süre:** 2 ay
- **İlk hedef dil:** İngilizce
- **İlk hedef seviyeler:** A1–A2
- **Yaklaşım:** Aşamalı geliştirme; önce çalışan MVP, sonra gelişmiş özellikler
- **Arayüz önceliği:** Desktop öncelikli, responsive

## 2. Amaç ve hedefler
Kullanıcının seviyesine uygun içeriklere erişmesini, kelime ve gramer çalışmasını, alıştırma/test çözmesini ve öğrenme ilerlemesini takip etmesini sağlamak.

## 3. Kullanıcı rolleri
1. **Öğrenci:** Hesap oluşturur, dil/seviye seçer, ders çalışır, kelime defteri kullanır, test çözer ve ilerlemesini görür.
2. **Eğitmen / içerik yöneticisi:** Ders, kelime, gramer ve test içeriklerini oluşturur ve düzenler.
3. **Sistem yöneticisi:** Kullanıcıları ve içerikleri yönetir, kategorileri düzenler ve temel istatistikleri görüntüler.

MVP'de tüm rollerin tam yönetim panelleri yerine, öncelikle öğrenci akışının çalışması hedeflenir. İçerik yönetimi başlangıçta dosya/veri tabanı üzerinden sınırlı tutulabilir.

## 4. MVP kapsamı
- Kayıt ve giriş
- İngilizce dil ve A1–A2 seviye seçimi
- Ders/kategori ekranları
- Kelime kartları ve kişisel kelime defteri
- Gramer anlatımları ve alıştırmalar
- Test/quiz, doğru-yanlış kontrolü ve puan
- Okuma ve dinleme çalışmaları
- Ders tamamlama ve temel ilerleme kaydı

**MVP dışında / sonraki sürüm:** Yazma ve konuşma değerlendirmesi, telaffuz analizi, yapay zekâ öğretmeni, farklı diller, B1–C2 içerikleri, gelişmiş kişiselleştirme ve ayrıntılı başarı grafikleri.

## 5. Ana modüller
- Dashboard: günlük hedef/özet, son dersler ve temel ilerleme
- Kelime: kelime kartı, karşılık, telaffuz bağlantısı varsa, örnek cümle, kişisel kelime defteri
- Gramer: konu açıklaması, örnekler, alıştırmalar ve yanlış cevap açıklaması
- Quiz: soru, cevap kontrolü ve sonuç
- Okuma: seviyeye uygun metin ve anlama soruları
- Dinleme: seviyeye uygun ses/metin ve anlama soruları
- Profil: kullanıcı ve öğrenme tercihi

## 6. Teknik mimari
- `frontend/`: React kullanıcı arayüzü
- `backend/`: Node.js ve Express API
- `database/`: PostgreSQL şemaları ve migration dosyaları
- `content/`: Ders, kelime, gramer ve alıştırma içerikleri
- `docs/`: Proje ve teknik belgeler
- `tests/`: Frontend, backend ve entegrasyon testleri
- `.github/`: Issue/PR şablonları ve iş akışları

## 7. Önerilen temel veri varlıkları
İlk tasarımda şu varlıklar değerlendirilir: users, languages, levels, courses, lessons, vocabulary, grammar_topics, exercises, questions, user_progress, user_vocabulary, quiz_results. İlişkiler ve alanlar uygulama öncesinde ayrıca netleştirilir.

## 8. Başarı ölçütleri
- Kullanıcı kayıt/giriş akışını tamamlayabilmeli.
- A1–A2 derslerini görüntüleyebilmeli.
- Kelime kartlarını çalışıp kelime defterine ekleyebilmeli.
- Gramer alıştırması ve quiz çözebilmeli.
- Okuma/dinleme etkinliklerini tamamlayabilmeli.
- Ders ve quiz ilerlemesi saklanabilmeli.
- Temel ekranlar masaüstü ve mobil genişliklerde kullanılabilmeli.

## 9. Güvenlik ve kalite
- Parolalar düz metin saklanmamalı; güvenli hash kullanılmalı.
- Yetkilendirme ve API erişimi kontrol edilmeli.
- Gizli anahtarlar `.env` içinde tutulmalı ve Git'e eklenmemeli.
- Kullanıcı verileri izinsiz paylaşılmamalı.
- Eğitim içeriklerinin kaynak ve kullanım hakları kontrol edilmeli.
- Hatalar ve test sonuçları kayıt altına alınmalı.
