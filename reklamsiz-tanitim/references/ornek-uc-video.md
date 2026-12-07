# Örnek: bir strateji oyunu için üç video (anonimleştirilmiş)

Ürün: çıkmamış, ön kaydı açık bir tarayıcı/mobil strateji oyunu. Kahramanlar müzayedeyle alınıyor, sonra gerçek
zamanlı savaşılıyor. Kahramanlar tarihî kişiler (Leonidas, Hannibal…). Aynı gün üç video yapıldı.

| Video | Tür | Öğretilen gerçek bilgi | Ürün sahnesi |
|---|---|---|---|
| Dolar müzayedesi | psikoloji hikâyesi (≤60 sn) | Shubik (1971): 20$'lık banknot, ikinci olan da teklifini öder → teklifler 20$'ı aşar (Bazerman'ın derslerinde rekor 204$). Batık maliyet. | Oyunun müzayede ekranı: değeri 290 olan kahraman, teklif savaşında 376'ya çıktı (kayıttaki gerçek an) |
| Termopil | bilgi (~50 sn) | "300 Spartalı" aslında ~7.000 Yunan'ın parçasıydı (Herodot); dar geçit kalabalığı anlamsızlaştırdı | Leonidas'la savaş; yetenek adları koddan: "Sparta Duvarı", "Son Direniş" |
| Cannae | psikoloji hikâyesi (≤60 sn) | M.Ö. 216: geri çekilen merkez, çember; kazandığını sanan arkasına bakmaz | Hannibal'la savaş: "Ama karşındaki geri çekiliyorsa, bir kez daha düşün." |

## Ne yanlış gitti, nasıl düzeltildi

1. **İlk sürümde ürün görünmezdi.** Sadece filigranın altında küçük bir URL ve açıklamada bir not vardı. Ürün
   sahibi videoları izledi: "Sadece URL var, oyuna bir gönderme yok." Çözüm: döngü cümlesinden önce bir ürün
   sahnesi eklendi. Anlatıcı tek cümle söylüyor, telefon yatay dönüyor ve oyundan gerçek kayıt oynuyor.
2. **Oyun kaydı siyah çıktı.** Headless Chromium kanvası GPU'suz çiziyordu. ANGLE/EGL bayraklarıyla ve oyunun
   "WebGL'e zorla" parametresiyle düzeldi (60 fps).
3. **Dikey görünümde "Telefonunu yan çevir" ekranı geldi.** Oyun yatay oynanıyor; viewport 844×390 yapıldı.
4. **Kahraman seçme parametresi çalışmadı.** Sadece antrenman modunda okunuyordu; kayıt o moddan alındı.
5. **Kayıtta ipucu kutuları vardı.** "Anladım" / "İpucu istemiyorum" her adımda kapatıldı.
6. **Ürün sahnesinin arkasında HUD sayacı akmaya devam etti.** Sayaç oyunun rakamlarıyla karıştı; dev bir başlık da
   telefonun üstüne bindi. Ürün sahnesi HUD ve başlıkların üstüne alınıp arka karartıldı.
7. **Süre 60 sn'yi aştı (+5 sn).** Son sahne kısaltıldı, iki duraklama azaltıldı. Ders ve ifşa korundu.
8. **Paylaşım kartı ürün sahnesinin CTA satırına dayandı.** Kart, sesli "gönder" cümlesinin olduğu yere taşındı.
9. **Toplu render "composition not found" verdi.** Sebep, zsh döngüsünde `set -- $c` ile kelimelere bölünmeyen
   değişkendi. Her video ayrı, açık komutla render edildi.

## Kayıt senaryosu örneği (`record-web.cjs`)

```json
{
  "viewport": [844, 390], "dpr": 2,
  "dismiss": ["İpucu istemiyorum", "Anladım"],
  "before": [
    { "click": { "role": "button", "name": "Serbest antrenman" } },
    { "wait": 3000 },
    { "click": { "role": "button", "name": "Kapışmaya gir" } },
    { "wait": 2500 }
  ],
  "segments": [
    { "name": "savas", "secs": 22, "during": [ { "at": 9, "press": "e" }, { "at": 12, "press": "q" }, { "at": 15, "press": "r" } ] }
  ]
}
```
URL'ye oyunun test parametreleri eklendi: WebGL'e zorlama ve iki takımın kahraman listesi. Düşman ~8–10. sn'de
yaklaştığı için yetenekler o zamana göre ayarlandı.
