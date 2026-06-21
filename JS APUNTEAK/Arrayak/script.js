// DOM Elementuak hautatu
const consoleOutput = document.getElementById('console-output');
const btnArray = document.getElementById('btn-array');
const btnSet = document.getElementById('btn-set');
const btnMap = document.getElementById('btn-map');

// 1. ARRAY PROBA
btnArray.addEventListener('click', () => {
    // Array bat sortu eta eraldatu (.map bidez)
    const frutak = ['sagarra', 'madaria', 'platanoa'];
    frutak.push('mahatsa'); // Gehitu amaieran
    
    const maiuskulak = frutak.map(f => f.toUpperCase());

    consoleOutput.innerHTML = `
&gt; const frutak = ['sagarra', 'madaria', 'platanoa'];
&gt; frutak.push('mahatsa');
&gt; const maiuskulak = frutak.map(f =&gt; f.toUpperCase());
<br><span style="color: white;">EMAITZA:</span> [${maiuskulak.join(', ')}] (Luzera: ${frutak.length})`;
});

// 2. SET ETA SPREAD PROBA (...)
btnSet.addEventListener('click', () => {
    // Errepikatutako zenbakiak pasatzen dizkiogu Set-ari
    const zenbakiak = new Set([1, 2, 2, 3, 4, 4, 4]);
    zenbakiak.add(5); // Zenbaki berri bat gehitu

    // ALDAKETA: Set-a "esparruan" hautsi eta Array berri baten barruan elementuz elementu sartu (...) erabiliz.
    const emaitzaArray = [...zenbakiak]; 

    consoleOutput.innerHTML = `
&gt; const zenbakiak = new Set([1, 2, 2, 3, 4, 4, 4]);
&gt; zenbakiak.add(5);
&gt; const emaitzaArray = [...zenbakiak]; // Kaxa ireki eta elementuak banan-banan atera
<br><span style="color: white;">EMAITZA:</span> [${emaitzaArray.join(', ')}] (Set-etik array-era pasa da hiru puntuekin, errepikaturik gabe!)`;
});

// 3. MAP PROBA
btnMap.addEventListener('click', () => {
    // Map (Hiztegi) bat sortu gako-balioekin
    const jokalariak = new Map();
    jokalariak.set(7, 'Cristiano');
    jokalariak.set(10, 'Messi');
    
    const norDa10 = jokalariak.get(10); // Balioa lortu gako bidez

    consoleOutput.innerHTML = `
&gt; const jokalariak = new Map();
&gt; jokalariak.set(7, 'Cristiano');
&gt; jokalariak.set(10, 'Messi');
&gt; jokalariak.get(10);
<br><span style="color: white;">EMAITZA:</span> Gakoa '10' duen jokalaria: "${norDa10}" (Tamaina: ${jokalariak.size})`;
});