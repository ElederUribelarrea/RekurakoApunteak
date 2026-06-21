// 1. DOM Elementuak hautatu (document.getElementById erabilera)
const titulua = document.getElementById('titulua');
const kontagailuTestua = document.getElementById('kontagailua');
const botoia = document.getElementById('botoia');

// 2. Egoera kontrolatzeko aldagai bat (Variable de estado)
let klikKopurua = 0;

// 3. Ebentua entzun (addEventListener) eta exekutatuko den funtzioa
botoia.addEventListener('click', function() {
    // Kontagailua handitu
    klikKopurua++;
    
    // DOM-a aldatu: Testu berria txertatu (textContent erabilera)
    kontagailuTestua.textContent = klikKopurua;
    
    // DOM-a aldatu: Tituluaren testua eta kolorea aldatu lehenengo klikean (.style erabilera)
    if (klikKopurua === 1) {
        titulua.textContent = "Hasi da jokoa!";
        titulua.style.color = "#28a745"; // Berdez jarri zuzenean estiloa aldatuz
    }
    
    // DOM-a aldatu: CSS klase bat gehitu botoiari (classList.add erabilera)
    botoia.classList.add('botoi-aktiboa');
    
    // Efektu txiki bat: 150ms ondoren klasea kendu (classList.remove erabilera)
    setTimeout(() => {
        botoia.classList.remove('botoi-aktiboa');
    }, 150);
});