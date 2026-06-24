function cekJenisSegitiga(a, b, c) {
    let kuadratSisiSiku = (a * a) + (b * b);
    let kuadratSisiMiring = c * c;

    console.log(`Sisi segitiga: a=${a}, b=${b}, c=${c}`);

    if (kuadratSisiSiku === kuadratSisiMiring) {
        console.log("Jenis: Segitiga Siku-Siku");
    } else if (kuadratSisiSiku > kuadratSisiMiring) {
        console.log("Jenis: Segitiga Lancip");
    } else {
        console.log("Jenis: Segitiga Tumpul");
    }
    console.log('---------------------------');
}

cekJenisSegitiga(3, 4, 5);
cekJenisSegitiga(5, 5, 5);
cekJenisSegitiga(2, 3, 5);