function hitungJarakTanggal(tgl1, tgl2) {
    let totalHari1 = tgl1.dd + (tgl1.mm * 30) + (tgl1.yy * 365);
    let totalHari2 = tgl2.dd + (tgl2.mm * 30) + (tgl2.yy * 365);

    let selisihHari = Math.abs(totalHari1 - totalHari2);

    let tahun = Math.floor(selisihHari / 365);
    let sisa = selisihHari % 365;

    let bulan = Math.floor(sisa / 30);
    let hari = sisa % 30;

    console.log(`Keluaran: (${tahun} tahun, ${bulan} bulan, ${hari} hari)`);
}

let dataTanggal1 = { dd: 10, mm: 5, yy: 2023 };
let dataTanggal2 = { dd: 25, mm: 6, yy: 2024 };
hitungJarakTanggal(dataTanggal1, dataTanggal2);