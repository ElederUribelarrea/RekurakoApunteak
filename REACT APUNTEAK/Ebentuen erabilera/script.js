// DOM Elementuak hautatu
const bilatzaileInput = document.getElementById('bilatzaile-input');
const ikastaroZerrenda = document.getElementById('ikastaro-zerrenda');
const ebentuLogger = document.getElementById('ebentu-logger');

// Datu base txikia iragazteko
const ikastaroak = [
    "React Oinarriak",
    "JavaScript Aurreratua",
    "CSS Flexbox eta Grid",
    "Node.js APIak"
];

// ==========================================
// REACT EBENTU KUDEATZAILEA (Event Handler Simulation)
// React-en: const kudeatuAldaketa = (e) => { ... }
// ==========================================
function kudeatuAldaketa(e) {
    // 1. React-en 'e.target.value' erabiltzen da inputean idatzitako testu erreala jasotzeko
    const testua = e.target.value.toLowerCase();
    
    // LOGGER SIMULAZIOA: Ikusi nola React-ek ebentua exekutatzen duen tekla bakoitzean
    ebentuLogger.textContent = `Ebentua: onChange jaurtia! Balioa: "${e.target.value}"`;
    ebentuLogger.style.color = "#27ae60";

    // 2. Zerrenda iragazi testuaren arabera (Hau React-en useState bidez egingo litzateke)
    const iragaziak = ikastaroak.filter(ikastaro => 
        ikastaro.toLowerCase().includes(testua)
    );

    // 3. UI eguneratu (React-ek automatikoki re-renderizatuko luke zerrenda)
    marraztuZerrenda(iragaziak);
}

// Laguntza funtzioa zerrenda pantailan marrazteko
function marraztuZerrenda(zerrenda) {
    ikastaroZerrenda.innerHTML = '';
    
    if (zerrenda.length === 0) {
        ikastaroZerrenda.innerHTML = `<li style="color: #7f8c8d; list-style: none;">Ez da emaitzarik aurkitu...</li>`;
        return;
    }

    zerrenda.forEach(ikastaro => {
        const li = document.createElement('li');
        li.textContent = ikastaro;
        ikastaroZerrenda.appendChild(li);
    });
}

// ==========================================
// EBENTUA LOTU (React-en JSX barruan egingo litzatekeena)
// React-en: <input type="text" onChange={kudeatuAldaketa} />
// ==========================================
// Oharra: React-ek ez du 'addEventListener' idazten, JSX-an zuzen txertatzen du ebentua
bilatzaileInput.addEventListener('input', kudeatuAldaketa);