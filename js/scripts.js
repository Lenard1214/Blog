var KATEGORIAK = ["Technológia", "Utazás", "Életmód", "Sport", "Étel"];
var API = "https://reeldev.hu/api/6b16aef73a0bb086703117";
var BLOGAPI = "https://jsonplaceholder.typicode.com/posts";

function ertek(id, alap) {
    var mezo = document.querySelector(id);
    if (mezo == null) return alap;
    return mezo.value;
}


var szerver = new Szerver();
var lista = new BlogLista();
var oldal = document.body.id;

async function betoltes(forras) {
    try {
        lista.BLOGOK = forras == "api" ?
            await szerver.blogok() : await szerver.sajatBlogok();

        lista.kiir();
    } catch (hiba) {
        alert(hiba.message);
    }
}

async function blogKuldes() {
    var adat = {
        cim: ertek("#cim", ""),
        szerzo: ertek("#szerzo", ""),
        kategoria: ertek("#kategoria", ""),
        tartalom: ertek("#tartalom", "")
    };

    if (adat.cim == "" || adat.szerzo == "" || adat.tartalom == "") {
        alert("Tölts ki minden mezőt!");
        return;
    }

    try {
        await szerver.kuldes(adat);
        alert("Sikeres publikálás!");
    } catch (hiba) {
        alert("Nem sikerült elküldeni a blogot: " + hiba.message);
    }
}

if (oldal == "fooldal") {
    lista.maximum = 3;
    betoltes("api");
}

if (oldal == "blogoldal") betoltes("api");
if (oldal == "useroldal") betoltes("user");