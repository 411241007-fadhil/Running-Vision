USE running_vision;

INSERT INTO videos
(slug, title, brand, youtube_url, image, position, status)
VALUES
('satisfy-running', 'Satisfy Running', 'Satisfy Running', 'https://youtu.be/KLm15KpghQA', '/assets/home/watch-main.png', 1, 'published'),
('on-running', 'ON Running', 'ON Running', 'https://youtu.be/lbrk2hGROM8', '/assets/home/watch-1.png', 2, 'published'),
('tracksmith-running', 'Tracksmith Running', 'Tracksmith Running', 'https://youtu.be/d1KqXECNCGM', '/assets/home/watch-2.png', 3, 'published'),
('saysky-running', 'Saysky Running', 'Saysky Running', 'https://youtu.be/SqvWvt2hgR8', '/assets/home/watch-3.png', 4, 'published'),
('janji-running', 'Janji Running', 'Janji Running', 'https://youtu.be/QeXdlYCzvQk', '/assets/ideas/watch-main.jpg', 5, 'published'),
('norda-running', 'Norda Running', 'Norda Running', 'https://youtu.be/q1E2R6YKh9o', '/assets/ideas/watch-1.jpg', 6, 'published'),
('satisfy-running-ultra', 'Satisfy Running: Ultra', 'Satisfy Running', 'https://youtu.be/8Qc03z9Fsrk', '/assets/ideas/watch-2.jpg', 7, 'published'),
('on-running-community', 'On Running: Community', 'On Running', 'https://youtu.be/UgHCzJRmRcE', '/assets/ideas/watch-3.jpg', 8, 'published')
ON DUPLICATE KEY UPDATE
title = VALUES(title),
brand = VALUES(brand),
youtube_url = VALUES(youtube_url),
image = VALUES(image),
position = VALUES(position),
status = VALUES(status);

INSERT INTO home_stories
(slug, title, excerpt, category, image, external_url, featured, position, status)
VALUES
('transformasi-gaya-hidup-lari', 'Running Vision: Transformasi Gaya Hidup Melalui Olahraga Lari', 'Olahraga lari membantu menjaga kebugaran jantung dan kesehatan mental. Mulailah kebiasaan lari yang sehat secara bertahap.', 'Featured', '/assets/home/top-training.jpg', 'https://www.halodoc.com/artikel/olahraga-lari-bisa-bantu-menjaga-kesehatan-mental', 1, 1, 'published'),
('eksplorasi-teknologi-brand-spesialis', 'Eksplorasi Teknologi Brand Spesialis', 'Mengenal teknologi ON Running yang ringan, responsif, dan nyaman untuk berbagai kebutuhan pelari.', 'Gear Technology', '/assets/home/top-shoes.jpg', 'https://www.rtings.com/running-shoes/reviews/on', 0, 2, 'published'),
('tips-latihan-aman-pemula', 'Tips Latihan Aman bagi Pelari Pemula', 'Panduan dasar untuk meningkatkan stamina secara bertahap sambil menjaga teknik dan mengurangi risiko cedera.', 'Training', '/assets/home/top-main.png', 'https://www.alodokter.com/pedoman-penting-olahraga-lari-untuk-pemula', 0, 3, 'published'),
('satisfy-running', 'Estetika dan Performa: Mengenal Produk Satisfy Running', 'Material teknis dan estetika premium membentuk apparel Satisfy yang fungsional untuk pelari modern.', 'Brand Review', '/assets/home/story-1.jpg', 'https://believeintherun.com/satisfy-running-10-year-anniversary/', 0, 4, 'published'),
('cloudtec-on-running', 'Rahasia di Balik Teknologi CloudTec dari ON Running', 'CloudTec membantu meredam benturan dan menghasilkan transisi langkah yang lebih responsif.', 'Gear Technology', '/assets/home/story-2.jpg', 'https://medium.com/@susannn1505/exploring-the-factors-behind-the-growing-trend-of-on-cloud-running-shoes-ebfc9a29cbe6', 0, 5, 'published'),
('tracksmith-running', 'Tracksmith: Perlengkapan Lari Klasik untuk Latihan Intensif', 'Tracksmith memadukan gaya klasik, material modern, dan fungsi yang mendukung latihan intensif.', 'Gear Review', '/assets/home/story-3.jpg', 'https://www.tracksmith.com/pages/about', 0, 6, 'published'),
('rutinitas-lari-pemula', 'Panduan Memulai Rutinitas Lari bagi Pemula', 'Mulai dengan target realistis, pemanasan yang tepat, dan jadwal latihan yang konsisten.', 'Training Tips', '/assets/home/story-4.jpg', 'https://hellosehat.com/kebugaran/kardio/tips-lari-untuk-pemula/', 0, 7, 'published'),
('napas-dan-stamina', 'Cara Mengatur Napas dan Manajemen Stamina Jarak Jauh', 'Atur ritme napas, pace, dan energi untuk mempertahankan stamina pada jarak yang lebih panjang.', 'Education', '/assets/home/story-5.jpg', 'https://www.eigeradventure.com/blog/teknik-lari-jarak-jauh/', 0, 8, 'published'),
('nutrisi-pemulihan-otot', 'Nutrisi Penting untuk Pemulihan Otot Setelah Lari', 'Pilih makanan dan minuman yang mengisi energi serta membantu pemulihan otot setelah berlari.', 'Health', '/assets/home/story-6.jpg', 'https://www.halodoc.com/artikel/tips-makanan-setelah-olahraga-pulihkan-energi-dan-otot', 0, 9, 'published')
ON DUPLICATE KEY UPDATE
title = VALUES(title),
excerpt = VALUES(excerpt),
category = VALUES(category),
image = VALUES(image),
external_url = VALUES(external_url),
featured = VALUES(featured),
position = VALUES(position),
status = VALUES(status);

INSERT INTO ideas
(slug, title, summary, category, image, external_url, featured, status, created_at)
VALUES
('event-fun-run-2026', 'Top 5 Event Fun Run 2026 yang Wajib Diikuti', 'Temukan ajang fun run populer pada 2026 untuk menikmati atmosfer kompetisi, menjaga motivasi olahraga, dan menguji stamina melalui pengalaman lari yang menyenangkan.', 'Event', '/assets/ideas/top-gear.jpg', 'https://www.bluebirdgroup.com/blog/deretan-event-lari-2026-yang-wajib-diikuti?lang=en', 1, 'published', '2026-05-10 00:00:00'),
('perlengkapan-lari-jarak-jauh', 'Tips Memilih Perlengkapan Lari untuk Jarak Jauh', 'Pilih sepatu, pakaian, hidrasi, dan aksesori yang nyaman untuk latihan maupun lomba jarak jauh.', 'Gear', '/assets/ideas/story-3.png', 'https://jete.id/perlengkapan-lari-jarak-jauh/', 0, 'published', '2026-05-09 00:00:00'),
('nutrisi-latihan-pagi', 'Nutrisi Esensial Sebelum Melakukan Latihan Pagi', 'Konsumsi makanan ringan dan minuman yang menjaga energi tanpa membuat perut terasa penuh.', 'Nutrition', '/assets/ideas/top-main.png', 'https://www.triathlete.com/nutrition/what-to-eat-before-an-early-morning-workout/', 0, 'published', '2026-05-08 00:00:00'),
('jaket-lari-tracksmith', 'Review Eksklusif: Koleksi Jaket Lari dari Tracksmith', 'Koleksi ini menggabungkan perlindungan cuaca, kebebasan bergerak, dan estetika khas Tracksmith.', 'Exclusive Review', '/assets/ideas/top-nutrition.jpg', 'https://believeintherun.com/gear-reviews/tracksmith-overland-collection/', 0, 'published', '2026-05-07 00:00:00'),
('distributor-on-running', 'Lokasi Distributor Resmi Sepatu ON Running', 'Kunjungi distributor resmi untuk mencoba ukuran dan memilih model ON Running yang sesuai.', 'Store Location', '/assets/ideas/story-2.png', 'https://customer-service.on-running.com/en-id/dealers/suka-outdor-jakarta-selatan', 0, 'published', '2026-05-06 00:00:00'),
('merawat-sepatu-lari', 'Cara Merawat Sepatu Lari agar Tetap Awet dan Nyaman', 'Bersihkan, keringkan, dan simpan sepatu dengan benar agar material serta kenyamanannya tetap terjaga.', 'Maintenance', '/assets/ideas/story-1.png', 'https://www.runnersneed.com/expert-advice/gear-guides/running-shoes-care-guide.html', 0, 'published', '2026-05-05 00:00:00')
ON DUPLICATE KEY UPDATE
title = VALUES(title),
summary = VALUES(summary),
category = VALUES(category),
image = VALUES(image),
external_url = VALUES(external_url),
featured = VALUES(featured),
status = VALUES(status),
created_at = VALUES(created_at);

INSERT INTO articles
(slug, title, excerpt, body, category, image, external_url, featured, status, published_at, created_at)
VALUES
('analisis-gait-sepatu-lari', 'Pentingnya Analisis Gait dalam Memilih Sepatu Lari', 'Pahami bagaimana cara kaki mendarat untuk menemukan sepatu yang paling efisien dan meminimalkan risiko cedera jangka panjang.', 'Analisis gait membantu memahami pola langkah sehingga sepatu dapat dipilih lebih tepat dan risiko cedera berkurang.', 'Health & Science', '/assets/article/top-community.png', 'https://auptimo.com/running-analysis/', 1, 'published', '2026-05-10 00:00:00', '2026-05-10 00:00:00'),
('efisiensi-karbon-sepatu-lari', 'Menguji Efisiensi Karbon pada Sepatu Lari Jarak Jauh', 'Ulasan mengenai bagaimana pelat karbon dapat meningkatkan kecepatan dan membantu penghematan energi bagi pelari maraton.', 'Pelat karbon memengaruhi efisiensi langkah, stabilitas, dan performa pada lari jarak jauh.', 'Gear Science', '/assets/article/top-carbon.png', 'https://www.runnersneed.com/expert-advice/gear-guides/how-to-choose-a-carbon-fiber-plate-running-shoe.html', 0, 'published', '2026-05-09 00:00:00', '2026-05-09 00:00:00'),
('komunitas-lari-inklusif', 'Membangun Komunitas Lari yang Inklusif dan Supportif', 'Simak cara bergabung dengan komunitas lari lokal untuk mendapatkan dukungan mental dan jadwal latihan rutin bersama.', 'Komunitas yang terbuka menciptakan ruang aman untuk berlatih, bertumbuh, dan saling mendukung.', 'Community', '/assets/article/top-main.png', 'https://www.athleticacompany.com/', 0, 'published', '2026-05-08 00:00:00', '2026-05-08 00:00:00'),
('jakarta-international-marathon', 'BTN Jakarta International Marathon 2026: Taking the Capital by Storm', 'Atmosfer maraton Jakarta dan rute ikonik ibu kota.', 'BTN Jakarta International Marathon 2026 diikuti ribuan peserta dari berbagai negara. Artikel ini membahas suasana event, antusias peserta, dan daya tarik maraton di Jakarta.', 'Event', '/assets/article/story-1.png', 'https://www.btn.co.id/id/About/Gallery/News/News/Listing/2026/06/12/BTN-JAKIM-2026-Diikuti-Lebih-Dari-45000-Peserta-dari-52-Negara', 0, 'published', '2026-05-07 00:00:00', '2026-05-07 00:00:00'),
('asics-novablast-5', 'Review ASICS Novablast 5: Sensasi Pantulan FF Blast+ Terbaru', 'Bantalan Novablast 5 terasa responsif untuk lari harian.', 'ASICS Novablast 5 menawarkan bantalan empuk dan responsif. Sepatu ini cocok untuk latihan harian, easy run, dan pelari yang mencari kenyamanan.', 'Gear Review', '/assets/article/story-4.png', 'https://runrepeat.com/asics-novablast-5', 0, 'published', '2026-05-06 00:00:00', '2026-05-06 00:00:00'),
('berlin-marathon-2026', 'BMW Berlin Marathon 2026: Arena Pemecahan Rekor Dunia', 'Rute cepat Berlin dikenal ideal untuk mengejar rekor.', 'BMW Berlin Marathon dikenal sebagai salah satu maraton besar dunia. Rutenya cepat dan sering menjadi tempat lahirnya catatan waktu terbaik.', 'World Majors', '/assets/article/story-5.jpg', 'https://www.bmw-berlin-marathon.com/en/', 0, 'published', '2026-05-05 00:00:00', '2026-05-05 00:00:00'),
('finisher-maraton-pemula', '7 Strategi Sukses Jadi Finisher Maraton bagi Pelari Pemula', 'Strategi pace dan nutrisi untuk finis maraton pertama.', 'Pelari pemula perlu menyiapkan latihan bertahap, pacing, hidrasi, nutrisi, dan pemulihan agar bisa menyelesaikan maraton dengan aman.', 'Training Tips', '/assets/article/story-3.png', 'https://eraspace.com/artikel/post/7-tips-lari-maraton-untuk-pemula-agar-bisa-sukses-jadi-finisher', 0, 'published', '2026-05-04 00:00:00', '2026-05-04 00:00:00'),
('mencegah-side-stitch', 'Bebas Kram Perut: Tips Mencegah Side Stitch Saat Lari', 'Atur napas dan hidrasi untuk mencegah kram perut.', 'Side stitch adalah nyeri perut samping yang sering muncul saat olahraga. Pencegahan bisa dilakukan dengan mengatur napas, waktu makan, hidrasi, dan intensitas lari.', 'Health & Tips', '/assets/article/story-2.png', 'https://flexfreeclinic.com/artikel/detail/926?title=berkenalan-dengan-side-stitch-nyeri-perut-samping-saat-olahraga', 0, 'published', '2026-05-03 00:00:00', '2026-05-03 00:00:00'),
('bromo-marathon', 'Bromo Marathon 2026: Menantang Diri di Atas Awan', 'Medan Bromo menantang dengan elevasi dan panorama kuat.', 'Bromo Marathon menawarkan pengalaman lari dengan medan menantang, elevasi tinggi, dan pemandangan alam khas kawasan Bromo.', 'Destination', '/assets/home/story-3.jpg', 'https://bromomarathon.com/', 0, 'published', '2026-05-02 00:00:00', '2026-05-02 00:00:00')
ON DUPLICATE KEY UPDATE
title = VALUES(title),
excerpt = VALUES(excerpt),
body = VALUES(body),
category = VALUES(category),
image = VALUES(image),
external_url = VALUES(external_url),
featured = VALUES(featured),
status = VALUES(status),
published_at = VALUES(published_at),
created_at = VALUES(created_at);

INSERT INTO music_tracks
(slug, title, artist, description, cover_image, external_url, position, status)
VALUES
('max-jolliffe', 'Max Jolliffe', 'Max Jolliffe', 'Energi tajam untuk sesi cepat dan interval.', '/assets/music/max-jolliffe.png', 'https://open.spotify.com/playlist/3MPMU5iwvO5T2MOFYx0R82', 1, 'published'),
('stian-dahl-sommerset', 'Stian Dahl Sommerset', 'Stian Dahl Sommerset', 'Ritme ringan untuk easy run harian.', '/assets/music/stian-dahl-sommerset.png', 'https://open.spotify.com/playlist/3pbATHW1KWlrlAEnfmcfmp', 2, 'published'),
('john-gourley', 'John Gourley', 'John Gourley', 'Nuansa indie untuk menjaga tempo lari.', '/assets/music/john-gourley.png', 'https://open.spotify.com/playlist/3hMDbcwzLytP6YVDGqKOX1', 3, 'published'),
('iggor-cavalera', 'Iggor Cavalera', 'Iggor Cavalera', 'Beat keras untuk dorongan ekstra.', '/assets/music/iggor-cavalera.png', 'https://open.spotify.com/playlist/6WTAZvuLNKWdGzVaHHEjYj', 4, 'published'),
('corey-duffel', 'Corey Duffel', 'Corey Duffel', 'Pilihan energik untuk lari santai.', '/assets/music/corey-duffel.png', 'https://open.spotify.com/playlist/016npAnFSOqBqhu0g7XbV2', 5, 'published'),
('tommie-runz', 'Tommie Runz', 'Tommie Runz', 'Track stabil untuk long run.', '/assets/music/tommie-runz.png', 'https://open.spotify.com/playlist/1APrFUvh0krd3J4DyV9oZq', 6, 'published'),
('janelle-lincks', 'Janelle Lincks', 'Janelle Lincks', 'Tempo hidup untuk latihan progresif.', '/assets/music/janelle-lincks.png', 'https://open.spotify.com/playlist/2IxENbnDx8LnCYyblXa1hq', 7, 'published'),
('matt-cherubino', 'Matt Cherubino', 'Matt Cherubino', 'Kurasi rapi untuk miles panjang.', '/assets/music/matt-cherubino.png', 'https://open.spotify.com/playlist/4r3gv96yMs4bKsxLlKUSOU', 8, 'published'),
('speed', 'SPEED', 'SPEED', 'Playlist cepat untuk pace agresif.', '/assets/music/speed.png', 'https://open.spotify.com/playlist/6ldjOslN60xQRhFEy0xFys', 9, 'published'),
('justin-gage', 'Justin Gage', 'Justin Gage', 'Pilihan hangat untuk recovery run.', '/assets/music/justin-gage.png', 'https://open.spotify.com/playlist/1BM4b6cC1iwlNLkw5980No', 10, 'published'),
('brice-partouche', 'Brice Partouche', 'Brice Partouche', 'Kurasi Apple Music untuk mood jauh.', '/assets/music/brice-partouche.png', 'https://music.apple.com/fr/playlist/born-to-run-vol-1/pl.u-9N9Lv7Ltx7ZNNW', 11, 'published'),
('amy-taylor', 'Amy Taylor', 'Amy Taylor', 'Energi vokal untuk menjaga momentum.', '/assets/music/amy-taylor.png', 'https://open.spotify.com/playlist/4hKVtNlvoIDCOQxi7w81e9', 12, 'published')
ON DUPLICATE KEY UPDATE
title = VALUES(title),
artist = VALUES(artist),
description = VALUES(description),
cover_image = VALUES(cover_image),
external_url = VALUES(external_url),
position = VALUES(position),
status = VALUES(status);
