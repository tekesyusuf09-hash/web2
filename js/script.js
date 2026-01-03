let konfetiInterval;

function surpriziBaslat() {
    const giris = document.getElementById("giris-sayfasi");
    const kutlama = document.getElementById("kutlama-sayfasi");

    giris.style.opacity = "0";

    setTimeout(() => {
        giris.style.display = "none";
        kutlama.style.display = "flex";

        setTimeout(() => {
            kutlama.style.opacity = "1";
            konfetiBaslat();
            gercekciHavaiFisekGosterisi();
        }, 100);
    }, 500);
}

/* Aralıklı konfeti */
function konfetiBaslat() {
    konfetiInterval = setInterval(() => {
        confetti({
            particleCount: 70,
            spread: 100,
            startVelocity: 45,
            origin: {
                x: Math.random(),
                y: Math.random() * 0.5
            }
        });
    }, 1200);

    setTimeout(() => clearInterval(konfetiInterval), 7000);
}

/* 🚀 GERÇEKÇİ HAVAİ FİŞEK */
function gercekciHavaiFisekGosterisi() {
    let atisSayisi = 0;
    const maxAtis = 8;

    const interval = setInterval(() => {
        atisSayisi++;
        havaiFisekRoketi();

        if (atisSayisi >= maxAtis) {
            clearInterval(interval);
        }
    }, 900);
}

function havaiFisekRoketi() {
    const x = Math.random();

    // Roket çıkışı
    confetti({
        particleCount: 3,
        startVelocity: 60,
        spread: 10,
        angle: 90,
        colors: ["#ffffff"],
        origin: { x: x, y: 1 }
    });

    // Havada patlama
    setTimeout(() => {
        confetti({
            particleCount: 120,
            spread: 360,
            startVelocity: 45,
            decay: 0.9,
            scalar: 1.1,
            colors: ["#ff7675", "#74b9ff", "#ffeaa7", "#55efc4", "#a29bfe"],
            origin: { x: x, y: Math.random() * 0.4 + 0.1 }
        });
    }, 600);
}

function geriDon() {
    location.reload();
}
