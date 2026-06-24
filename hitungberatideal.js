function hitungBeratIdeal(tinggiBadan) {
    let penguranganAwal = tinggiBadan - 100;
    
    let beratIdeal = penguranganAwal - (0.10 * penguranganAwal);

    console.log(`Tinggi Badan: ${tinggiBadan} cm`);
    console.log(`Berat Badan Ideal: ${beratIdeal} kg`);
}

hitungBeratIdeal(170);