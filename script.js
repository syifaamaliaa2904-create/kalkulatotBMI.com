function calculateBMI() {
    const berat = document.getElementById("weight").value;
    const tinggi = document.getElementById("height").value;

    if (berat > 0 && tinggi > 0) {
        const h = tinggi / 100;
        const bmi = (berat / (h * h)).toFixed(1);

        document.getElementById("bmiOutput").innerText = bmi;

        let kategori = "";
        let posisi = 0;

        if (bmi < 18.5) {
            kategori = "Kurang";
            posisi = 12;
        } else if (bmi < 25) {
            kategori = "Normal";
            posisi = 37;
        } else if (bmi < 30) {
            kategori = "Berlebih";
            posisi = 62;
        } else {
            kategori = "Obesitas";
            posisi = 87;
        }

        document.getElementById("categoryOutput").innerText = kategori;
        document.getElementById("pointer").style.left = posisi + "%";

    } else {
        alert("Masukkan data dengan benar!");
    }
}

function resetForm() {
    document.getElementById("weight").value = "";
    document.getElementById("height").value = "";
    document.getElementById("bmiOutput").innerText = "0.0";
    document.getElementById("categoryOutput").innerText = "--";
    document.getElementById("pointer").style.left = "0%";
}