function hitungDiskonSwalayan(totalBelanja) {
    let diskon = 0;

    if (totalBelanja > 100000) {
        diskon = 0.10 * totalBelanja; 
    }

    let totalBayar = totalBelanja - diskon;

    console.log(`Total Belanja : Rp${totalBelanja}`);
    console.log(`Potongan Diskon: Rp${diskon}`);
    console.log(`Total Bayar   : Rp${totalBayar}`);
    console.log('---------------------------');
}

hitungDiskonSwalayan(150000);
hitungDiskonSwalayan(80000);