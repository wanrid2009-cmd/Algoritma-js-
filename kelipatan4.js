function cekKelipatanEmpat(bilangan) {
    if (bilangan % 4 === 0) {
        console.log(`Bilangan ${bilangan} merupakan kelipatan 4`);
    } else {
        console.log(`Bilangan ${bilangan} BUKAN kelipatan 4`);
    }
}

cekKelipatanEmpat(16);
cekKelipatanEmpat(15);