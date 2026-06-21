// 1. DOM Elementuak hautatu
const agurra = document.getElementById('agurra');
const izenaInput = document.getElementById('izena-input');
const btnGorde = document.getElementById('btn-gorde');
const btnEzabatu = document.getElementById('btn-ezabatu');

// 2. ORRIALDEA KARGATZEAN: Begiratu memorian izenik badagoen (getItem erabilera)
// Hau automatikoki exekutatuko da webgunea ireki edo F5 sakatzean
const gordetakoIzena = localStorage.getItem('erabiltzaileIzena');

if (gordetakoIzena) {
    // Memorian izena bazegoen, agurra aldatu eta inputa ezkutatu edo eguneratu
    agurra.textContent = `Kaixo berriro, ${gordetakoIzena}! 👋`;
    izenaInput.value = gordetakoIzena;
}

// 3. EBENTUA: Gorde botoia sakatzean (setItem erabilera)
btnGorde.addEventListener('click', function() {
    const testua = izenaInput.value.trim(); // Inputaren testua hartu espaziorik gabe
    
    if (testua !== "") {
        // Datarra memorian gorde: Gakoa 'erabiltzaileIzena' izango da eta balioa erabiltzaileak idatzitakoa
        localStorage.setItem('erabiltzaileIzena', testua);
        
        // DOM-a aldatu agur berriarekin
        agurra.textContent = `Agurrak, ${testua}! Gordeta! ✨`;
        agurra.style.color = "#28a745"; // Testua berdez jarri ondo joan dela adierazteko
        
        // Klik animazioa botoiari
        btnGorde.classList.add('botoi-aktiboa');
        setTimeout(() => {
            btnGorde.classList.remove('botoi-aktiboa');
        }, 150);
    } else {
        alert("Mesedez, idatzi izen bat gordetzeko!");
    }
});

// 4. EBENTUA: Ezabatu botoia sakatzean (removeItem erabilera)
btnEzabatu.addEventListener('click', function() {
    // Memoriatik gako zehatz hau borratu
    localStorage.removeItem('erabiltzaileIzena');
    
    // UI-a hasierako egoerara bueltatu
    agurra.textContent = "Ongi etorri, Bisitaria!";
    agurra.style.color = "#333";
    izenaInput.value = ""; // Inputa hustu
    
    alert("Zure izena memoriatik ezabatu da.");
});