const programImages: Record<string, string> = {
  "full day school": "full-day.jpg",
  "boarding school": "boarding-school.jpg",
  "tahfidz al qur an": "tahfidz-quran.jpg",
  "bahasa arab": "bahasa-arab.jpg",
  "ikatan pelajar muhammadiyah": "ikatan-pelajar-muhammadiyah.jpg",
  "hizbul wathan": "hizbul-wathan.jpg",
  "tapak suci": "tapak-suci.jpg",
  "bola voli": "voli.jpg",
  futsal: "futsal.jpg",
  jurnalistik: "jurnalistik.jpeg",
  panahan: "panahan.jpg",
  "palang merah remaja": "pmr.jpg",
  "tari saman": "tari-saman.jpg",
  "karya ilmiah remaja": "karya-ilmiah.jpg",
  "panjat tebing": "panjat-tebing.jpg",
};

function normalizeName(value: string) {
  return value.toLocaleLowerCase("id").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

export function programImage(name: string) {
  const file = programImages[normalizeName(name)];
  return file ? `/images/${file}` : null;
}
