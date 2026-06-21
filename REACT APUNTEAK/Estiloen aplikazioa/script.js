// DOM Elementuak hautatu
const txartelEdukiontzia = document.getElementById('txartel-edukiontzia');
const btnFutbola = document.getElementById('btn-estilo-futbola');
const btnSaskibaloia = document.getElementById('btn-estilo-saskibaloia');

// EGOERA AKTIBOA (React-en: const [kirola, setKirola] = useState('futbola'))
let unekoKirola = 'futbola';

// ==========================================
// ESTILOAK MARRAZTEKO FUNKTZIOA
// React-en JSX barruko estiloen simulazioa
// ==========================================
function marraztuTxartela() {
    txartelEdukiontzia.innerHTML = '';

    // 1. ADIBIDEA: className dinamikoa (Kirolaren arabera klase bat edo beste jarri)
    // React-en: className={unekoKirola === 'futbola' ? 'futbola-gai-klasea' : 'saskibaloia-gai-klasea'}
    if (unekoKirola === 'futbola') {
        txartelEdukiontzia.className = 'console jokalari-card futbola-gai-klasea';
    } else {
        txartelEdukiontzia.className = 'console jokalari-card saskibaloia-gai-klasea';
    }

    // Datu dinamikoak estiloetarako
    const testuKolorea = unekoKirola === 'futbola' ? '#27ae60' : '#d35400';
    const badgeFondoa = unekoKirola === 'futbola' ? '#2ecc71' : '#e67e22';

    // 2. ADIBIDEA: Inline Estilo objektua (camelCase propietateekin)
    // React-en: const izenEstiloa = { color: testuKolorea, fontSize: '1.6rem' };
    const izenEstiloa = `color: ${testuKolorea}; font-size: 1.6rem; font-weight: bold; margin: 5px 0;`;
    const badgeEstiloa = `background-color: ${badgeFondoa}; color: white;`;

    // 3. HTMLa txertatu estiloekin
    // React-en JSX barruan honela idatziko litzateke: <h1 style={izenEstiloa}>...</h1>
    txartelEdukiontzia.innerHTML = `
        <span class="badge-posizioa" style="${badgeEstiloa}">
            ${unekoKirola === 'futbola' ? 'Aurrelaria' : 'Eskolta'}
        </span>
        <h1 style="${izenEstiloa}">
            ${unekoKirola === 'futbola' ? 'Alexia Putellas' : 'Michael Jordan'}
        </h1>
        <p style="color: #7f8c8d; font-size: 0.9rem; margin-bottom: 0;">
            Estilo hauetako batzuk <strong>className</strong> bidez kargatu dira, eta beste batzuk dinamikoki <strong>inline style</strong> bidez.
        </p>
    `;
}

// ==========================================
// EBENTUAK: Egoera aldatu eta re-renderizatu
// ==========================================
btnFutbola.addEventListener('click', () => {
    unekoKirola = 'futbola';
    marraztuTxartela();
});

btnSaskibaloia.addEventListener('click', () => {
    unekoKirola = 'saskibaloia';
    marraztuTxartela();
});

// Hasierako karga exekutatu estiloak aplikatzeko
marraztuTxartela();