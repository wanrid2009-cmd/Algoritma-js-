function tukarTripel(x, y, z) {
    let temp = x;
    x = y;
    y = z;
    z = temp;

    console.log(`Hasil tukar: (${x}, ${y}, ${z})`);
}

tukarTripel(1, 2, 3);