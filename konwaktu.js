function konversiDetik(totalDetik) {
    // 1 hari = 86400 detik, 1 jam = 3600 detik, 1 menit = 60 detik
    let hari = Math.floor(totalDetik / 86400);
    let sisaDetik = totalDetik % 86400;

    let jam = Math.floor(sisaDetik / 3600);
    sisaDetik = sisaDetik % 3600;

    let menit = Math.floor(sisaDetik / 60);
    let detik = sisaDetik % 60;

    console.log(`${totalDetik} detik = ${hari} hari, ${jam} jam, ${menit} menit, ${detik} detik`);
}

konversiDetik(100000);