function hitungPecahanUang(jumlahUang) {
    let sisa = jumlahUang;

    // Daftarkan pecahan yang tersedia
    let p1000 = Math.floor(sisa / 1000);   sisa %= 1000;
    let p500  = Math.floor(sisa / 500);    sisa %= 500;
    let p100  = Math.floor(sisa / 100);    sisa %= 100;
    let p50   = Math.floor(sisa / 50);     sisa %= 50;
    let p25   = Math.floor(sisa / 25);     sisa %= 25;

    // Tampilkan pecahan yang nilainya lebih dari 0 saja biar rapi
    console.log(`Uang senilai Rp${jumlahUang} setara dengan:`);
    if (p1000 > 0) console.log(`- ${p1000} buah pecahan Rp1000`);
    if (p500 > 0)  console.log(`- ${p500} buah pecahan Rp500`);
    if (p100 > 0)  console.log(`- ${p100} buah pecahan Rp100`);
    if (p50 > 0)   console.log(`- ${p50} buah pecahan Rp50`);
    if (p25 > 0)   console.log(`- ${p25} buah pecahan Rp25`);
}

hitungPecahanUang(2775);