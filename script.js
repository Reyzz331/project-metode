function ubahOrde() {
    let orde = document.getElementById("orde").value;

    if (orde == "3") {
        document.getElementById("inputD").style.display = "block";
    } else {
        document.getElementById("inputD").style.display = "none";
    }
}

function hitung() {

    let orde = document.getElementById("orde").value;

    let a = parseFloat(document.getElementById("a").value);
    let b = parseFloat(document.getElementById("b").value);
    let c = parseFloat(document.getElementById("c").value);

    let hasil = document.getElementById("hasil");

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        hasil.innerHTML = "Masukkan semua koefisien!";
        return;
    }

    // ORDE 2
    if (orde == "2") {

        let D = (b * b) - (4 * a * c);

        if (D < 0) {
            hasil.innerHTML = "Tidak memiliki akar real";
            return;
        }

        let x1 = (-b + Math.sqrt(D)) / (2 * a);
        let x2 = (-b - Math.sqrt(D)) / (2 * a);

        hasil.innerHTML = `
            <h3>Hasil Orde 2</h3>
            <p>Akar 1 = ${x1}</p>
            <p>Akar 2 = ${x2}</p>
            <p><b>Faktorisasi:</b></p>
            <p>(x - ${x1})(x - ${x2})</p>
        `;

    }

    // ORDE 3
    else {

        let d = parseFloat(document.getElementById("d").value);

        if (isNaN(d)) {
            hasil.innerHTML = "Masukkan koefisien d!";
            return;
        }

        let akar = [];

        for (let x = -100; x <= 100; x++) {

            let nilai =
                a * x * x * x +
                b * x * x +
                c * x +
                d;

            if (nilai === 0) {
                akar.push(x);
            }
        }

        if (akar.length === 0) {
            hasil.innerHTML = "Akar bulat tidak ditemukan";
            return;
        }

        let faktorisasi = "";

        for (let i = 0; i < akar.length; i++) {

            if (akar[i] >= 0) {
                faktorisasi += `(x - ${akar[i]})`;
            } else {
                faktorisasi += `(x + ${Math.abs(akar[i])})`;
            }
        }

        hasil.innerHTML = `
            <h3>Hasil Orde 3</h3>
            <p>Akar ditemukan: ${akar.join(", ")}</p>
            <p><b>Faktorisasi:</b></p>
            <p>${faktorisasi}</p>
        `;
    }
}