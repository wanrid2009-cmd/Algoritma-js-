function konversiHariProyek(totalHari) {
    // Asumsi: 1 tahun = 365 hari, 1 bulan = 30 hari
    let tahun = Math.floor(totalHari / 365);
    let sisaHari = totalHari % 365;

    let bulan = Math.floor(sisaHari / 30);
    let hari = sisaHari % 30;

    console.log(`Keluaran: (${tahun} tahun, ${bulan} bulan, ${hari} hari)`);
}

konversiHariProyek(400);