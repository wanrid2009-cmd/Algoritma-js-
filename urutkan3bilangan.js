function urutkanTigaBilangan(a, b, c) {
    let terkecil, tengah, terbesar;

    if (a <= b && a <= c) {
        terkecil = a;
        if (b <= c) { middle = b; terbesar = c; } 
        else { middle = c; terbesar = b; }
    } else if (b <= a && b <= c) {
        terkecil = b;
        if (a <= c) { middle = a; terbesar = c; } 
        else { middle = c; terbesar = a; }
    } else {
        terkecil = c;
        if (a <= b) { middle = a; terbesar = b; } 
        else { middle = b; terbesar = a; }
    }

    console.log(`Hasil urutan: ${terkecil}, ${middle}, ${terbesar}`);
}

urutkanTigaBilangan(30, 10, 20);