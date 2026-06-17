const descriptions = {
  "transformasi-gaya-hidup-lari":
    "Lari menjaga jantung, fokus, dan ritme hidup sehat.",
  "eksplorasi-teknologi-brand-spesialis":
    "Teknologi ON yang ringan untuk langkah lebih responsif.",
  "tips-latihan-aman-pemula":
    "Mulai bertahap agar tubuh adaptif dan risiko cedera turun.",
  "satisfy-running":
    "Apparel Satisfy memadukan fungsi, gaya, dan kenyamanan.",
  "cloudtec-on-running":
    "CloudTec meredam benturan dan menjaga transisi langkah.",
  "tracksmith-running":
    "Tracksmith membawa estetika klasik untuk latihan serius.",
  "rutinitas-lari-pemula":
    "Bangun rutinitas lari lewat target kecil yang konsisten.",
  "napas-dan-stamina":
    "Atur napas dan pace agar stamina bertahan lebih lama.",
  "nutrisi-pemulihan-otot":
    "Nutrisi tepat membantu tubuh pulih setelah latihan.",
  "event-fun-run-2026":
    "Ajang fun run 2026 untuk menguji stamina dan motivasi.",
  "perlengkapan-lari-jarak-jauh":
    "Gear ringan dan hidrasi tepat untuk jarak jauh.",
  "nutrisi-latihan-pagi":
    "Asupan pagi yang ringan untuk energi lebih stabil.",
  "jaket-lari-tracksmith":
    "Jaket Tracksmith melindungi tanpa membatasi gerak.",
  "distributor-on-running":
    "Temukan toko resmi untuk mencoba model ON terbaik.",
  "merawat-sepatu-lari":
    "Rawat sepatu agar material tetap awet dan nyaman.",
  "analisis-gait-sepatu-lari":
    "Analisis gait membantu memilih sepatu yang lebih tepat.",
  "efisiensi-karbon-sepatu-lari":
    "Pelat karbon dapat meningkatkan efisiensi langkah.",
  "komunitas-lari-inklusif":
    "Komunitas terbuka membuat latihan terasa lebih aman.",
  "jakarta-international-marathon":
    "Atmosfer maraton Jakarta dan rute ikonik ibu kota.",
  "asics-novablast-5":
    "Bantalan Novablast 5 terasa responsif untuk lari harian.",
  "berlin-marathon-2026":
    "Rute cepat Berlin dikenal ideal untuk mengejar rekor.",
  "finisher-maraton-pemula":
    "Strategi pace dan nutrisi untuk finis maraton pertama.",
  "mencegah-side-stitch":
    "Atur napas dan hidrasi untuk mencegah kram perut.",
  "bromo-marathon":
    "Medan Bromo menantang dengan elevasi dan panorama kuat.",
};

export function contentDescription(item) {
  return (
    descriptions[item.slug] ??
    item.excerpt ??
    item.summary ??
    item.description ??
    ""
  );
}
