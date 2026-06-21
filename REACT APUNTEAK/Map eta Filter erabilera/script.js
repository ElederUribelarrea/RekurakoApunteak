// DOM Elementua hautatu
const zereginZerrenda = document.getElementById('zeregin-zerrenda');

// EGOERA: Hasierako array-a datuekin (React-en: const [zereginak, setZereginak] = useState(...))
let zereginak = [
    { id: 101, testua: "React Hook-ak errepasatu" },
    { id: 102, testua: "Denda proiektuaren errorea zuzendu" },
    { id: 103, testua: "Ebentuen apunteak antolatu" },
    { id: 104, testua: "Map eta filter adibidea osatu" }
];

// ==========================================
// 1. ADIBIDEA: map() erabilera zerrenda marrazteko
// React-en: {zereginak.map(zeregin => <li key={zeregin.id}>...</li>)}
// ==========================================
function marraztuZereginak() {
    // Garbitu interface-a
    zereginZerrenda.innerHTML = '';

    if (zereginak.length === 0) {
        zereginZerrenda.innerHTML = `<li style="color: #7f8c8d; text-align: center; font-style: italic; margin-top: 15px;">Dena eginda! Ez dago zereginik. 🎉</li>`;
        return;
    }

    // MAP: Elementu bakoitza HTML txantiloi bihurtzen dugu
    const htmlElementuak = zereginak.map(zeregin => {
        const li = document.createElement('li');
        li.className = 'zeregin-item';
        // GARRANTZITSUA: React-en key={zeregin.id} jartzearen baliokidea da datu hau gordetzea
        li.setAttribute('data-key', zeregin.id); 
        
        li.innerHTML = `
            <span>${zeregin.testua}</span>
            <button onclick="ezabatuZeregin(${zeregin.id})">Kendu ❌</button>
        `;
        return li;
    });

    // Injektatu elementuak gurasoan
    htmlElementuak.forEach(li => zereginZerrenda.appendChild(li));
}

// ==========================================
// 2. ADIBIDEA: filter() erabilera elementu bat ezabatzeko
// React-en: setZereginak(zereginak.filter(z => z.id !== idHautatua))
// ==========================================
function ezabatuZeregin(idHautatua) {
    // FILTER: Hautatutako id-a ez duten elementuak bakarrik uzten ditugu array-an
    zereginak = zereginak.filter(zeregin => zeregin.id !== idHautatua);

    // React-ek automatikoki berrituko luke pantaila estatua aldatzean. 
    // Guk eskuz deitu behar dugu simulazioan:
    marraztuZereginak();
}

// Hasierako karga exekutatu map funtzionatu dezan orrialdea irekitzean
marraztuZereginak();