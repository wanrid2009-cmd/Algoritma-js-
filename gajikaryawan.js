function hitungGajiKaryawan(nama, golongan, jamKerja) {
    let upahPerJam = 0;
    const upahLemburPerJam = 3000;
    const batasJamNormal = 48;

    switch (golongan.toUpperCase()) {
        case 'A':
            upahPerJam = 4000;
            break;
        case 'B':
            upahPerJam = 5000;
            break;
        case 'C':
            upahPerJam = 6000;
            break;
        case 'D':
            upahPerJam = 7500;
            break;
        default:
            console.log(`Golongan "${golongan}" tidak valid, bro!`);
            return;
    }

    let upahNormal = 0;
    let upahLembur = 0;

    if (jamKerja > batasJamNormal) {
        upahNormal = batasJamNormal * upahPerJam;
        let jamLembur = jamKerja - batasJamNormal;
        upahLembur = jamLembur * upahLemburPerJam;
    } else {
        upahNormal = jamKerja * upahPerJam;
    }

    let totalGaji = upahNormal + upahLembur;

    console.log(`--- SLIP GAJI PT "ABC" ---`);
    console.log(`Nama Karyawan : ${nama}`);
    console.log(`Golongan      : ${golongan.toUpperCase()}`);
    console.log(`Total Kerja   : ${jamKerja} jam`);
    console.log(`Upah Pokok    : Rp${upahNormal}`);
    console.log(`Upah Lembur   : Rp${upahLembur}`);
    console.log(`Gaji Mingguan : Rp${totalGaji}`);
    console.log(`---------------------------\n`);
}

hitungGajiKaryawan('Budi', 'A', 40);
hitungGajiKaryawan('Ani', 'C', 50);
hitungGajiKaryawan('Jono', 'D', 48);