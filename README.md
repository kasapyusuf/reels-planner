<img src="logo-192.png" alt="" width="72">

# PulsePlan TR · Reels Planner

[English](#english)

Reels, kaydırmalı gönderi ve hikâye hazırlayan ekipler için Türkçe bir haftalık içerik planlayıcısı. Her günün görevlerini, ihtiyaçlarını ve alışveriş listesini tek ekranda takip edin.

## Yerelde çalıştırma

Proje klasöründe Python 3 ile bir sunucu başlatın ve [planlayıcıyı açın](http://127.0.0.1:8081/).

```sh
python3 -m http.server 8081 --bind 127.0.0.1
```

1. **Takvim** bölümünde bir gün seçip örnek görevleri inceleyin.
2. **Yönetim** bölümünde bir ekip üyesi ekleyin. Yeni bir göreve sorumlu atayın ve durumunu güncelleyin.
3. **Fikir Bankası** bölümünde içerik formatları ve çekim önerileri bulun.

## Kayıt ve paylaşım

Plan bu tarayıcıda saklanır. Ekip üyeleri görev atamak için kullanılır. Cihazlar arasında otomatik eşitleme veya sosyal medyada otomatik yayınlama yoktur.

**JSON Dışa Aktar** ile yedek alın. **JSON İçe Aktar** dosyayı kontrol eder ve üye ile görev sayılarını gösterir. İçe aktarma ve **Demoyu Sıfırla** işlemleri onayınızdan sonra mevcut planın yerini alır. Yalnızca güvendiğiniz dosyaları açın. İçe aktarım sınırı 12 MiB. Şifrelenmemiş yedekler ekip bilgilerini ve içerik notlarını da içerir.

## English

PulsePlan TR is a Turkish-language weekly planner for short videos, carousels and stories. Each day has its own tasks, production needs and shopping list.

Run the Python 3 command above from the project directory and [open the planner](http://127.0.0.1:8081/). No build step, account or API key is required.

1. Select a day in **Takvim** to explore the demo tasks.
2. Open **Yönetim** to add a team member, assign a task and update its status.
3. Browse **Fikir Bankası** for formats and shooting ideas.

The plan stays in this browser. Assignments are labels within the plan. The app has no live team sync or social publishing integration.

Use **JSON Dışa Aktar** to save a copy before importing a file or resetting the demo. Import checks the file and shows the member and task counts. Both actions ask for confirmation before replacing your current plan. Import only trusted files up to 12 MiB. Backups include team details and content notes in plain text.
