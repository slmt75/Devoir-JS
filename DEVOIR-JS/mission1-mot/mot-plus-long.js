function trouverMot() {
    // 1. On récupère la phrase
    let phrase = document.getElementById("citation").innerText;
    
    // 2. On sépare les mots
    let mots = phrase.replace(/[.,]/g, "").split(" ");
    let plusLong = "";

    // 3. On cherche le plus long
    for (let mot of mots) {
        if (mot.length > plusLong.length) {
            plusLong = mot;
        }
    }

    // 4. On l'affiche dans le paragraphe 'resultat'
    document.getElementById("resultat").innerText = "Le mot le plus long est : " + plusLong;
}