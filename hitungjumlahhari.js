function hitungJumlahHari(bulan, tahun) {
    let apakahKabisat = (tahun % 4 === 0);
    let jumlahHari = 0;

    let bulan31Hari = [1, 3, 5, 7, 8, 10, 12];
    let bulan30Hari = [4, 6, 9, 11];

    if (bulan31Hari.includes(bulan)) {
        jumlahHari = 31;
    } else if (bulan30Hari.includes(bulan)) {
        jumlahHari = 30;
    } else if (bulan === 2) {

        jumlahHari = apakahKabisat ? 29 : 28;
    } else {
        console.log("Nomor bulan gak valid, (Harus 1-12)");
        return;
    }

    console.log(`Input: Bulan ${bulan}, Tahun ${tahun}`);
    console.log(`Output: Jumlah harinya adalah ${jumlahHari} hari`);
    console.log('--------------------------------------------');
}

hitungJumlahHari(8, 2026);
hitungJumlahHari(6, 2026);
hitungJumlahHari(2, 2000);
hitungJumlahHari(2, 2026);