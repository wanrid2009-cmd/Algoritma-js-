function cekTahunKabisat(tahun) {
    if (tahun % 4 === 0) {
        console.log(`Tahun ${tahun} adalah TAHUN KABISAT (Bulan Februari ada 29 hari)`);
    } else {
        console.log(`Tahun ${tahun} BUKAN tahun kabisat`);
    }
}

cekTahunKabisat(1996);
cekTahunKabisat(2000);
cekTahunKabisat(2002);
cekTahunKabisat(2026);