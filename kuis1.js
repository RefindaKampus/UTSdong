// Kelas induk
class Karyawan {
  constructor(nama, gaji) {
    this.nama = nama;
    this.gaji = gaji;
  }

  hitungBonus() {
    // Method ini akan dioverride oleh class turunan
    return 0;
  }
}

// Karyawan Tetap
class KaryawanTetap extends Karyawan {
  hitungBonus() {
    return this.gaji * 0.10; // 10% dari gaji
  }
}

// Karyawan Kontrak
class KaryawanKontrak extends Karyawan {
  hitungBonus() {
    return this.gaji * 0.05; // 5% dari gaji
  }
}

// Buat daftar karyawan
const daftarKaryawan = [
  new KaryawanTetap("Budi", 8000000),
  new KaryawanKontrak("Sita", 6000000),
];

// Hitung total bonus
let totalBonus = 0;
daftarKaryawan.forEach((karyawan) => {
  const bonus = karyawan.hitungBonus();
  console.log(`${karyawan.nama} mendapatkan bonus: Rp${bonus.toLocaleString()}`);
  totalBonus += bonus;
});

console.log(`\nTotal Bonus Seluruh Karyawan: Rp${totalBonus.toLocaleString()}`);
