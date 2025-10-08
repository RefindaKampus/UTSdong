class Karyawan {
    constructor(nama, jabatan, gaji) {
        this.nama = nama;
        this.jabatan = jabatan;
        this.gaji = gaji;
    }

    getInformation() {
        return `nama karyawan adalah ${this.nama}, dengan jabatan ${this.jabatan} memiliki gaji ${this.gaji}`;
    }

    getthisstoryOccupation() {
        this.occupation = ["ojol", "relawan", "komisaris"];
        return this.occupation;
    }
}

const karyawan = new Karyawan("Refinda", "Mahasiswa", "100");

console.log(karyawan.getInformation());
console.log(karyawan.getthisstoryOccupation());