function tambahSatuDetik(hh, mm, ss) {
    ss++;

    if (ss === 60) {
        ss = 0;
        mm++;
    }

    if (mm === 60) {
        mm = 0;
        hh++;
    }

    if (hh === 24) {
        hh = 0;
    }

    const formatDuaDigit = (angka) => String(angka).padStart(2, '0');

    console.log(`Jam Baru: ${formatDuaDigit(hh)}:${formatDuaDigit(mm)}:${formatDuaDigit(ss)}`);
}

console.log("--- Test Case 1 ---");
tambahSatuDetik(14, 27, 31);

console.log("--- Test Case 2 ---");
tambahSatuDetik(15, 36, 59);

console.log("--- Test Case 3 ---");
tambahSatuDetik(10, 59, 59);

console.log("--- Test Case 4 ---");
tambahSatuDetik(23, 59, 59);