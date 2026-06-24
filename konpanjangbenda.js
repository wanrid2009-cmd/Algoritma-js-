function konversiPanjangBenda(meter) {
    let mm = meter * 1000;
    let cm = meter * 100;

    let inchi = mm / 25.4;
    let kaki = cm / 30.48;
    let yard = meter / 0.9144;

    console.log(`${meter} meter sama dengan:`);
    console.log(`- ${inchi.toFixed(2)} inchi`);
    console.log(`- ${kaki.toFixed(2)} kaki`);
    console.log(`- ${yard.toFixed(2)} yard`);
}

konversiPanjangBenda(5);