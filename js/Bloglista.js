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