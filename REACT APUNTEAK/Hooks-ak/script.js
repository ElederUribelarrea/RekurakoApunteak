// DOM Elementuak hautatu
const profilIzena = document.getElementById('profil-izena');
const kontagailuTestua = document.getElementById('kontagailua');
const nireInput = document.getElementById('nire-input');
const btnAkzioa = document.getElementById('btn-akzioa');
const btnFokusatu = document.getElementById('btn-fokusatu');

// ==========================================
// SIMULAZIOA: useEffect()
// ==========================================
// Orrialdea kargatzen den lehenengo aldian exekutatuko da API dei bat simulatzeko
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        // 2 segundo pasata, API-tik datuak etorriko balira bezala izena aldatzen dugu
        profilIzena.textContent = "React Erabiltzailea ⚛️";
        
        // Gainerako elementuak erakutsi (useRef-erako adibidea)
        nireInput.style.display = "block";
        btnFokusatu.style.display = "block";
    }, 1500); // 1.5 segundoko itxaronaldi simulatua
});

// ==========================================
// SIMULAZIOA: useState()
// ==========================================
let klikEgoera = 0; // Gure estatua (state)

btnAkzioa.addEventListener('click', () => {
    // Estatua aldatu
    klikEgoera++;
    
    // React-ek egingo lukeen bezala, UI-a automatikoki eguneratu statua aldatzean
    kontagailuTestua.textContent = klikEgoera;

    // Animazio efektua
    btnAkzioa.classList.add('botoi-aktiboa');
    setTimeout(() => {
        btnAkzioa.classList.remove('botoi-aktiboa');
    }, 150);
});

// ==========================================
// SIMULAZIOA: useRef()
// ==========================================
// Input elementua hautatuta daukagu 'nireInput' aldagaian (hori litzateke nireInputRef.current)
btnFokusatu.addEventListener('click', () => {
    // Inputari fokua jarri zuzenean HTML elementua ukituz
    nireInput.focus();
    nireInput.style.borderColor = "#2ecc71"; // Ertza berdez jarri ekintza ikusteko
});