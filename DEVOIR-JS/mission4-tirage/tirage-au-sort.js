function lancerTirage() {
    // On définit la liste des choix possibles
    let liste = ["SNK", "Naruto", "Boruto", "Dragon Ball", "Eyshid21"];
    
    // On choisit un index au hasard
    let auHasard = Math.floor(Math.random() * liste.length);
    
    // On affiche le gagnant dans le paragraphe 'elu'
    document.getElementById("elu").innerText = "L'élu est : " + liste[auHasard];
}