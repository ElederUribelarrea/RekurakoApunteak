// DOM erroko edukiontzia hautatu (App.jsx-en muntatze puntua)
const appMuntatzailea = document.getElementById('app-muntatzailea');

// ====================================================================
// 1. FITXATEGIA: Goiburua.jsx (Component 1)
// React-en: export default function Goiburua() { return <header>... </header> }
// ====================================================================
function sortuGoiburuaOsagaia() {
    const header = document.createElement('div');
    header.className = 'comp-header';
    header.innerHTML = `<strong>Header.jsx</strong> | 👤 Admin Dashboard`;
    return header;
}

// ====================================================================
// 2. FITXATEGIA: Menua.jsx (Component 2)
// React-en: export default function Menua() { return <aside>... </aside> }
// ====================================================================
function sortuMenuaOsagaia() {
    const sidebar = document.createElement('div');
    sidebar.className = 'comp-sidebar';
    sidebar.innerHTML = `
        <span style="color: #95a5a6; font-size: 0.7rem;">Sidebar.jsx</span>
        <div style="background: white; padding: 4px; border-radius:3px;">🏠 Hasiera</div>
        <div style="background: white; padding: 4px; border-radius:3px;">📊 Profila</div>
        <div style="background: white; padding: 4px; border-radius:3px;">⚙️ Ezarpenak</div>
    `;
    return sidebar;
}

// ====================================================================
// 3. FITXATEGIA: Edukia.jsx (Component 3)
// React-en: export default function Edukia() { return <main>... </main> }
// ====================================================================
function sortuEdukiaOsagaia() {
    const mainContent = document.createElement('div');
    mainContent.className = 'comp-main-content';
    mainContent.innerHTML = `
        <span style="color: #95a5a6; font-size: 0.7rem; display:block;">Content.jsx</span>
        <h4 style="margin: 5px 0 0 0; color: #2c3e50;">Ongi etorri panelera</h4>
        <p style="margin: 5px 0 0 0; color:#555; line-height: 1.4;">Hau fitxategi ezberdinetan banatutako osagaien egitura bat da.</p>
    `;
    return mainContent;
}

// ====================================================================
// FITXATEGIA NAGUSIA: App.jsx (Osagai Gurasoa - Bateratzailea)
// React-en: 
// import Goiburua from './Goiburua'; ...
// function App() { return ( <div> <Goiburua /> ... </div> ) }
// ====================================================================
function renderApp() {
    appMuntatzailea.innerHTML = ''; // Garbitu erroa

    // 1. Piezak/Osagaiak inportatu bezala egin (funtzioak exekutatu)
    const goiburuaPieza = sortuGoiburuaOsagaia();
    const menuaPieza = sortuMenuaOsagaia();
    const edukiaPieza = sortuEdukiaOsagaia();

    // 2. Erdialdeko diseinuaren banaketa kaxa sortu (Flexbox egitura)
    const erdialdekoLayouta = document.createElement('div');
    erdialdekoLayouta.className = 'comp-body-layout';

    // 3. PUZZLEA JUNTATU: Semeak beren lekuetan itsatsi
    erdialdekoLayouta.appendChild(menuaPieza);  // Menua ezkerrean
    erdialdekoLayouta.appendChild(edukiaPieza); // Edukia eskuinean

    // 4. Guraso nagusiari (`App-root`) osagai guztiak ordena egokian injektatu
    appMuntatzailea.appendChild(goiburuaPieza);      // Goian
    appMuntatzailea.appendChild(erdialdekoLayouta); // Behean (Menu + Edukia)
}

// Aplikazioa abiarazi (React-en root.render(<App />) egitearen baliokidea)
renderApp();