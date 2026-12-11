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

function kapcsolatKuldes() {
    var email = ertek("#email", "");
    var kukac = email.indexOf("@");
    var pont = email.indexOf(".", kukac);

    if (ertek("#nev", "") == "" || email == "" ||
        ertek("#uzenetszoveg", "") == "") {
        alert("Tölts ki minden mezőt!");
    } else if (kukac < 1 || pont < kukac + 1 || pont == email.length - 1) {
        alert("Adj meg egy érvényes e-mail címet!");
    } else {
        alert("Köszönjük a kapcsolatfelvételt!");
    }
}

function otletKuldes() {
    if (ertek("#otlet", "") == "") {
        alert("Írd le az ötleted!");
    } else {
        alert("Köszönjük az ötletet!");
    }
}

if (oldal == "fooldal") {
    lista.maximum = 3;
    betoltes("api");
}

if (oldal == "blogoldal") betoltes("api");
if (oldal == "useroldal") betoltes("user");