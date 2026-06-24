function konversiJarakSemut(jarakCm) {
    let sisa = jarakCm;

    let km = Math.floor(sisa / 100000);
    sisa %= 100000;

    let m = Math.floor(sisa / 100);
    let cm = sisa % 100;

    console.log(`Jarak semut: ${km} km + ${m} m + ${cm} cm`);
}

konversiJarakSemut(261341);