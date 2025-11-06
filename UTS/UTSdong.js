// 🟩 Parent class
class Cuti {
  constructor(nama, maxKuota) {
    this.nama = nama;
    this.maxKuota = maxKuota;
  }

  ajukanCuti(jumlahHari) {
    if (jumlahHari > this.maxKuota) {
      console.log(`Kuota anda tidak cukup untuk mengajukan cuti ini (${this.nama}).`);
    } else {
      console.log(`Cuti ${this.nama} selama ${jumlahHari} hari disetujui.`);
    }
  }
}

// 🟦 Child class 1 - Cuti Tahunan
class CutiTahunan extends Cuti {
  constructor() {
    super("Cuti Tahunan", 12); // max kuota 12 hari
  }
}

// 🟦 Child class 2 - Cuti Sakit
class CutiSakit extends Cuti {
  constructor() {
    super("Cuti Sakit", 2); // max kuota 2 hari
  }
}

// 🟦 Child class 3 - Cuti Melahirkan
class CutiMelahirkan extends Cuti {
  constructor() {
    super("Cuti Melahirkan", 90); // max kuota 90 hari
  }
}

// 🧪 Pengujian (contoh pemakaian)
const tahunan = new CutiTahunan();
const sakit = new CutiSakit();
const melahirkan = new CutiMelahirkan();

tahunan.ajukanCuti(5);   // cukup → disetujui
tahunan.ajukanCuti(15);  // lebih dari 12 → ditolak
sakit.ajukanCuti(1);     // cukup
sakit.ajukanCuti(3);     // ditolak
melahirkan.ajukanCuti(85); // cukup
melahirkan.ajukanCuti(95); // ditolak
