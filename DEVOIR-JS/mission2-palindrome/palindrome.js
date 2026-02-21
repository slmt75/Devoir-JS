function verifier() {
    // On récupère le mot écrit dans l'input
    let mot = document.getElementById("mot").value.toLowerCase();
    
    // On crée l'inverse (on coupe, on inverse, on recolle)
    let inverse = mot.split("").reverse().join("");
    
    let zoneResultat = document.getElementById("resultat");
    
    if (mot === "") {
        zoneResultat.innerText = "Veuillez entrer un mot.";
    } else if (mot === inverse) {
        zoneResultat.innerText = "C'est un palindrome ! ✅";
        zoneResultat.style.color = "green";
    } else {
        zoneResultat.innerText = "Ce n'est pas un palindrome. ❌";
        zoneResultat.style.color = "red";
    }
}