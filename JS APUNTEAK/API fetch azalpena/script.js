// 1. DOM Elementuak hautatu
const btnFetch = document.getElementById('btn-fetch');
const kargatzenTestua = document.getElementById('kargatzen-testua');
const erabiltzaileProfila = document.getElementById('erabiltzaile-profila');

const profilArgazkia = document.getElementById('profil-argazkia');
const profilIzena = document.getElementById('profil-izena');
const profilEposta = document.getElementById('profil-eposta');

// 2. EBENTUA: Botoia sakatzean API bati deituko diogu (fetch erabilera)
btnFetch.addEventListener('click', function() {
    
    // Botoiaren animazio klasea jarri
    btnFetch.classList.add('botoi-aktiboa');
    setTimeout(() => {
        btnFetch.classList.remove('botoi-aktiboa');
    }, 150);

    // Testua aldatu itxaroten ari garen bitartean
    kargatzenTestua.innerHTML = "<h1>Kargatzen... ⏳</h1><p>APIari datuak eskatzen...</p>";
    erabiltzaileProfila.style.display = "none"; // Profil zaharra ezkutatu kargatzerakoan

    // URL: Doako API publiko bat erabiltzaile ausazkoak ematen dituena
    const url = "https://randomuser.me/api/";

    // Funtzio nagusia: Eskatu datuak internet bidez
    fetch(url)
        .then(function(erantzunGordina) {
            // Lehenengo urratsa: Erantzuna jaso eta JSON (JavaScript objektu) bihurtu
            return erantzunGordina.json();
        })
        .then(function(datuak) {
            // Bigarren urratsa: Datuak garbi ditugu! API honen egituratik datu zehatzak atera
            const pertsona = datuak.results[0]; // Lehenengo pertsona hartu
            const izenOsoa = `${pertsona.name.first} ${pertsona.name.last}`;
            const eposta = pertsona.email;
            const argazkiaUrl = pertsona.picture.large;

            // DOM-a aldatu API-tik ekarritako datu errealekin
            profilIzena.textContent = izenOsoa;
            profilEposta.textContent = eposta;
            profilArgazkia.src = argazkiaUrl;

            // Interface-a eguneratu: Kargatzen testua kendu eta profila erakutsi
            kargatzenTestua.style.display = "none";
            erabiltzaileProfila.style.display = "block";
        })
        .catch(function(akatsa) {
            // Hirugarren urratsa (Aukerakoa): Zerbait gaizki badoa akatsa kudeatu
            console.error("Errorea egon da:", akatsa);
            kargatzenTestua.innerHTML = "<h1 style='color: #dc3545;'>Errorea! ❌</h1><p>Ezin izan dira datuak ekarri. Begiratu konexioa.</p>";
        });
});