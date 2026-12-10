var KATEGORIAK = ["Technológia", "Utazás", "Életmód", "Sport", "Étel"];
var API = "https://reeldev.hu/api/6b16aef73a0bb086703117";
var BLOGAPI = "https://jsonplaceholder.typicode.com/posts";

function ertek(id, alap) {
    var mezo = document.querySelector(id);
    if (mezo == null) return alap;
    return mezo.value;
}