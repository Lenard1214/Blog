class Blog {
    #cim;
    #szerzo;
    #kategoria;
    #tartalom;
    #olvasva;
    #ertekeles;

    constructor(kulcs, cim, szerzo, kategoria, tartalom) {
        this.kulcs = kulcs;
        this.setCim(cim);
        this.setSzerzo(szerzo);
        this.setKategoria(kategoria);
        this.setTartalom(tartalom);
        this.setOlvasva(localStorage.getItem(kulcs + "o") == "true");
        this.setErtekeles(Number(localStorage.getItem(kulcs + "p")));
    }

    getCim() {
        return this.#cim;
    }

    setCim(ertek) {
        this.#cim = ertek;
    }

    getSzerzo() {
        return this.#szerzo;
    }

    setSzerzo(ertek) {
        this.#szerzo = ertek;
    }

    getKategoria() {
        return this.#kategoria;
    }

    setKategoria(ertek) {
        this.#kategoria = ertek;
    }

    getTartalom() {
        return this.#tartalom;
    }

    setTartalom(ertek) {
        this.#tartalom = ertek;
    }

    getOlvasva() {
        return this.#olvasva;
    }

    setOlvasva(ertek) {
        this.#olvasva = ertek;
    }

    getErtekeles() {
        return this.#ertekeles;
    }

    setErtekeles(ertek) {
        this.#ertekeles = ertek;
    }

    talal(kereses, kategoria, allapot) {
        var szoveg = (this.getCim() + this.getSzerzo() +
            this.getTartalom()).toLowerCase();

        if (szoveg.indexOf(kereses.toLowerCase()) == -1) return false;
        if (kategoria != "mind" && kategoria != this.getKategoria()) return false;
        if (allapot == "olvasott" && !this.getOlvasva()) return false;
        if (allapot == "olvasatlan" && this.getOlvasva()) return false;
        return true;
    }

    olvasvaValt() {
        this.setOlvasva(!this.getOlvasva());
        localStorage.setItem(this.kulcs + "o", this.getOlvasva());
    }

    ertekel(pont) {
        this.setErtekeles(pont);
        localStorage.setItem(this.kulcs + "p", pont);
    }

    kartya() {
        var osztaly = "kartya";
        var gomb = "Elolvastam";

        if (this.getOlvasva()) {
            osztaly = "kartya olvasott";
            gomb = "Mégsem olvastam";
        }

        var csillagok = "";

        for (var i = 1; i <= 5; i++) {
            var jel = i <= this.getErtekeles() ? "★" : "☆";
            csillagok += `<span class="csillag" onclick="lista.pontoz('${this.kulcs}',${i})">${jel}</span>`;
        }

        return `<div class="${osztaly}">
        <h3 class="kartyacim">${this.getCim()}</h3>
        <p class="adat">${this.getSzerzo()} | ${this.getKategoria()}</p>
        <p>${this.getTartalom()}</p>
        <p class="csillagok">${csillagok}</p>
        <button type="button" class="gomb"
            onclick="lista.olvas('${this.kulcs}')">
            ${gomb}
        </button>
    </div>`;
    }
}
class BlogLista {
    constructor() {
        this.BLOGOK = [];
        this.maximum = 0;
    }

    keres(kulcs) {
        for (var i = 0; i < this.BLOGOK.length; i++) {
            if (this.BLOGOK[i].kulcs == kulcs) return this.BLOGOK[i];
        }
    }

    olvas(kulcs) {
        this.keres(kulcs).olvasvaValt();
        this.kiir();
    }

    pontoz(kulcs, pont) {
        this.keres(kulcs).ertekel(pont);
        this.kiir();
    }

    kiir() {
        var kereses = ertek("#kereses", "");
        var kategoria = ertek("#kategoria", "mind");
        var allapot = ertek("#allapot", "mind");
        var kod = "";
        var szam = 0;

        for (var i = 0; i < this.BLOGOK.length; i++) {
            if (this.BLOGOK[i].talal(kereses, kategoria, allapot)) {
                if (this.maximum == 0 || szam < this.maximum) {
                    kod += this.BLOGOK[i].kartya();
                }
                szam++;
            }
        }

        document.querySelector("#blogok").innerHTML = kod;

        var darab = document.querySelector("#darab");
        if (darab != null) darab.innerHTML = "Találatok: " + szam;
    }
}

class Szerver {
    async blogok() {
        var valasz = await fetch(BLOGAPI);
        if (!valasz.ok) throw new Error("A blogok nem tölthetők be!");

        var adat = await valasz.json();
        var eredmeny = [];

        for (var i = 0; i < adat.length; i++) {
            var p = adat[i];

            eredmeny.push(new Blog("api" + p.id, p.title,
                "Valaki " + p.userId, KATEGORIAK[p.userId % 5], p.body));
        }

        return eredmeny;
    }

    async sajatBlogok() {
        var valasz = await fetch(API + "/blogok");
        if (!valasz.ok) throw new Error("A saját blogok nem tölthetők be!");

        var adat = await valasz.json();
        var eredmeny = [];

        for (var i = adat.length - 1; i >= 0; i--) {
            var b = adat[i];

            if (b.cim != null && b.tartalom != null) {
                eredmeny.push(new Blog("user" + i, b.cim,
                    b.szerzo, b.kategoria, b.tartalom));
            }
        }

        return eredmeny;
    }

    async kuldes(adat) {
        var valasz = await fetch(API + "/blogok", {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify(adat)
        });

        if (!valasz.ok) throw new Error("A szerver nem fogadta el az adatokat!");
        return true;
    }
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