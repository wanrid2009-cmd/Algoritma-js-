function cekKuadran(x, y) {
    if (x > 0 && y > 0) {
        console.log(`Titik P(${x}, ${y}) terletak di Kuadran I`);
    } 

    else if (x < 0 && y > 0) {
        console.log(`Titik P(${x}, ${y}) terletak di Kuadran II`);
    } 
   
    else if (x < 0 && y < 0) {
        console.log(`Titik P(${x}, ${y}) terletak di Kuadran III`);
    } 
    
    else if (x > 0 && y < 0) {
        console.log(`Titik P(${x}, ${y}) terletak di Kuadran IV`);
    } 
    
    else {
        console.log(`Titik P(${x}, ${y}) tidak terletak di kuadran manapun (ada di garis sumbu/titik pusat)`);
    }
}

cekKuadran(1, 3);
cekKuadran(-1, 3);
cekKuadran(-1, -3);
cekKuadran(3, -1);
cekKuadran(0, 5);