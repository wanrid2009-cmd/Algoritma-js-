function tentukanIndeksNilai(nilaiUjian) {
    let indeks = '';

    if (nilaiUjian >= 80) {
        indeks = 'A';
    } else if (nilaiUjian >= 70) {
        indeks = 'B';
    } else if (nilaiUjian >= 55) {
        indeks = 'C';
    } else if (nilaiUjian >= 40) {
        indeks = 'D';
    } else {
        indeks = 'E';
    }

    console.log(`Nilai Ujian: ${nilaiUjian} -> Indeks Nilai: ${indeks}`);
}

tentukanIndeksNilai(85);
tentukanIndeksNilai(72);
tentukanIndeksNilai(60);
tentukanIndeksNilai(45);
tentukanIndeksNilai(30);