// 1. HTML-ko zerrenda hautatu (kaxa hutsa)
const zerrendaHTML = document.getElementById('lanen-zerrenda');

// 2. Datuen Array-a (Objektuz osatutako array bat)
// GAKOA ALDATUTA: 'eginda dago' ordez, 'egindaDago' (dena lotuta)
const lanak = [
    { id: 1, izenburua: "JavaScript apunteak errepasatu", egindaDago: true },
    { id: 2, izenburua: "forEach ariketa berria sortu", egindaDago: true },
    { id: 3, izenburua: "HTML eta CSS fitxategiak elkartu", egindaDago: false },
    { id: 4, izenburua: "Proiektua nabigatzailean probatu", egindaDago: false }
];

// 3. FOR EACH ERABILERA: Array-a goitik behera zeharkatu
lanak.forEach(function(lana) {
    
    // HTML elementu bat sortu lan bakoitzarentzat (<li>)
    const zerrendaElementua = document.createElement('li');
    
    // Lana eginda badago, CSS klase bat gehituko diogu kolorea aldatzeko
    if (lana.egindaDago) {
        zerrendaElementua.classList.add('eginda');
    }
    
    // Egoeraren testua eta klasea prestatu (Badges)
    const egoeraTestua = lana.egindaDago ? "Eginda" : "Zain";
    const egoeraKlasea = lana.egindaDago ? "terminado" : "pendiente";

    // <li> barruko HTML kodea eraiki datu errealekin
    zerrendaElementua.innerHTML = `
        <span>${lana.izenburua}</span>
        <span class="badge ${egoeraKlasea}">${egoeraTestua}</span>
    `;
    
    // Sukaldatutako <li> hori HTML-ko <ul> zerrendaren barruan txertatu
    zerrendaHTML.appendChild(zerrendaElementua);
});