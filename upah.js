function hitungUpahMingguan(jamKerja) {
    const upahNormalPerJam = 2000;
    const upahLemburPerJam = 3000;
    const batasJamNormal = 48;

    let totalUpah = 0;

    if (jamKerja > batasJamNormal) {
        let jamNormal = batasJamNormal;
        let jamLembur = jamKerja - batasJamNormal;

        let upahNormal = jamNormal * upahNormalPerJam;
        let upahLembur = jamLembur * upahLemburPerJam;

        totalUpah = upahNormal + upahLembur;
    } 

    else {
        totalUpah = jamKerja * upahNormalPerJam;
    }

    console.log(`Total Jam Kerja: ${jamKerja} jam`);
    console.log(`Upah Mingguan  : Rp${totalUpah}`);
    console.log('---------------------------');
}

hitungUpahMingguan(40);
hitungUpahMingguan(48);
hitungUpahMingguan(50);