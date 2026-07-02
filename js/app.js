// ================================
// MotoTour Companion
// Honda Valkyrie Edition
// Road to European InZane 2026
// Versione 0.2
// ================================
const titolo = document.querySelector("h1");

titolo.textContent = "🏍 MotoTour Companion";
function aggiornaCountdown() {

    const partenza = new Date("2026-07-15T15:00:00");

    const adesso = new Date();

    const differenza = partenza - adesso;

    const giorni = Math.floor(differenza / (1000 * 60 * 60 * 24));

    const ore = Math.floor((differenza / (1000 * 60 * 60)) % 24);

    const minuti = Math.floor((differenza / (1000 * 60)) % 60);

    countdown.textContent = "🚀 Partenza tra " + giorni + " giorni, " + ore + " ore e " + minuti + " minuti";

}

aggiornaCountdown();
const startButton = document.querySelector("#startButton");

startButton.addEventListener("click", function () {

    const roadbook = document.querySelector("#roadbook");

    roadbook.innerHTML = `
        <h2>📍 Tappa 1</h2>
        <p><strong>15 luglio 2026</strong></p>
        <p>Reggio Emilia → Chiavenna</p>
        <p>Partenza: 15:00</p>
        <p>Distanza stimata: circa 280 km</p>
    `;

});