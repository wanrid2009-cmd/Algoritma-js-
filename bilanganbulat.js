function cekJenisBilangan(angka) {
    if (angka > 0) {
        console.log(`Bilangan ${angka} adalah POSITIF`);
    } else if (angka < 0) {
        console.log(`Bilangan ${angka} adalah NEGATIF`);
    } else {
        console.log(`Bilangan tersebut adalah NOL`);
    }
}

cekJenisBilangan(15);
cekJenisBilangan(-7);
cekJenisBilangan(0);