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
