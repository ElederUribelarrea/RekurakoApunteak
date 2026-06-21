// DOM Elementuak hautatu
const dendaContainer = document.getElementById('denda-container');
const btnTekno = document.getElementById('btn-kargatu-teknologia');
const btnElikagai = document.getElementById('btn-kargatu-elikagaiak');

// GURASOAREN DATUAK: Osagai nagusiak dituen datu multzoak (Simulazioa)
// ZUZENDUTA: Espazioa kendu da hemen
const teknologiaProduktuak = [
    { id: 1, izena: "Haririk gabeko Aurikularrak", kategoria: "Tekno", prezioa: "79.99€", deskontua: true, kolorea: "#2980b9" },
    { id: 2, izena: "Erloju Inteligentea", kategoria: "Tekno", prezioa: "129.50€", deskontua: false, kolorea: "#34495e" }
];

const elikagaiProduktuak = [
    { id: 3, izena: "Oliba Olio Estra", kategoria: "Sukaldea", prezioa: "9.45€", deskontua: false, kolorea: "#27ae60" },
    { id: 4, izena: "Gazta Ondua", kategoria: "Sukaldea", prezioa: "18.20€", deskontua: true, kolorea: "#d35400" }
];

// ==========================================
// SEME OSAGAIA (Component): Txartel berrerabilgarriaren txantiloia
// React-en: function ProductCard(props) { ... }
// ==========================================
function sortuProduktuTxartela(props) {
    // 1. Kaxa nagusia sortu
    const txartela = document.createElement('div');
    txartela.className = 'product-card';
    
    // 2. Props bidez jasotako deskontua balioztatu etiketa jartzeko
    let deskontuHTML = '';
    if (props.deskontua) {
        deskontuHTML = `<div class="badge-deskontua">-%10</div>`;
    }

    // 3. HTML egitura eraiki PROPS-etatik datozen balioekin (Dinamikoa)
    txartela.innerHTML = `
        ${deskontuHTML}
        <span class="kategoria">${props.kategoria}</span>
        <h4>${props.izena}</h4>
        <div class="prezioa">${props.prezioa}</div>
        <button style="background-color: ${props.botoiKolorea}; color: white;">Erosi</button>
    `;

    return txartela;
}

// ==========================================
// GURASO OSAGAIA (Denda): Semeak marrazteko logika
// ==========================================
function kargatuDenda(produktuZerrenda) {
    // Edukiontzia garbitu hasieran
    dendaContainer.innerHTML = '';

    // Array-a zeharkatu eta produktu bakoitzarentzat seme-osagaia deitu props pasatuz
    produktuZerrenda.forEach(produktua => {
        
        // React-en egitura honen berdina da: 
        // <ProductCard izena={p.izena} prezioa={p.prezioa} ... />
        const props = {
            izena: produktua.izena,
            kategoria: produktua.kategoria,
            prezioa: produktua.prezioa,
            deskontua: produktua.deskontua,
            botoiKolorea: produktua.kolorea
        };

        // Seme osagaia sortu props horiekin
        const produktuOsagaia = sortuProduktuTxartela(props);
        
        // Gurasoaren barruan txertatu
        dendaContainer.appendChild(produktuOsagaia);
    });
}

// Ebentuak entzun datu ezberdinak (Props ezberdinak) bidaltzeko osagai berera
btnTekno.addEventListener('click', () => kargatuDenda(teknologiaProduktuak));
btnElikagai.addEventListener('click', () => kargatuDenda(elikagaiProduktuak));