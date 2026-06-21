// DOM Elementuak hautatu
const panelKaxa = document.getElementById('panel-kaxa');
const btnToggleKonexioa = document.getElementById('btn-toggle-konexioa');
const btnToggleMezuak = document.getElementById('btn-toggle-mezuak');

// EGOERAK (React-en useState bidez kudeatuko liratekeenak)
let isOnline = true;
let hasNewMessages = false;

// ==========================================
// BALDINTZAPEKO RENDERIZAZIO FUNKTZIOA
// React-en osagai baten barruko JSX-aren simulazio garbia da hau
// ==========================================
function renderPanel() {
    // Garbitu panela berrerrenderizatzeko
    panelKaxa.innerHTML = '';

    // 1. ADIBIDEA: if/else bidezko 'Return Goiztiarra'
    // Erabiltzailea deskonektatuta badago, panel osoa aldatzen dugu login eskatzeko
    if (!isOnline) {
        panelKaxa.innerHTML = `
            <span class="status-badge offline">Konexiorik gabe 🔴</span>
            <h3 style="margin: 10px 0 0 0;">Saioa itxita</h3>
            <p style="font-size: 0.85rem; color: #718096;">Konektatu zaitez jakinarazpenak ikusteko.</p>
        `;
        return; // Funtziotik irten egiten da, beheko kodea ez da exekutatuko
    }

    // 2. ADIBIDEA: Operadore Ternarioaren simulazioa (? :)
    // Konektatuta badago, testu bat edo beste jarriko dugu
    const ternarioHTML = `
        <span class="status-badge online">Konektatuta 🟢</span>
        <h3 style="margin: 10px 0 5px 0;">Ongi etorri berriro!</h3>
    `;

    // 3. ADIBIDEA: AND Operadorearen simulazioa (&&)
    // Mezu berriak badaude bakarrik marraztuko da kaxa urdin hau
    let andHTML = '';
    if (hasNewMessages) {
        andHTML = `
            <div class="notification-box">
                📩 <strong>Mezu berri 1 duzu!</strong> Lan-proiektuaren eguneraketa jaso da.
            </div>
        `;
    }

    // Dena bateratu eta injektatu (React-ek JSX-an dena kolpe batean bueltatzen du)
    panelKaxa.innerHTML = `
        ${ternarioHTML}
        ${andHTML}
    `;
}

// ==========================================
// EBENTUAK: Egoerak aldatu eta UI berritu (Re-render)
// ==========================================
btnToggleKonexioa.addEventListener('click', () => {
    isOnline = !isOnline; // Aldatu True/False
    renderPanel(); // React-ek automatikoki egingo lukeen re-renderra deitu
});

btnToggleMezuak.addEventListener('click', () => {
    // Bakarrik funtzionatuko du konektatuta bagauden kasuan
    if (isOnline) {
        hasNewMessages = !hasNewMessages;
        renderPanel();
    }
});

// Hasierako rendering-a exekutatu aplikazioa abiaraztean
renderPanel();