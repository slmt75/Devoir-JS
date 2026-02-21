function tracer() {
    let n = document.getElementById("nb").value;
    let etages = "";
    for (let i = 1; i <= n; i++) {
        etages += "*".repeat(i) + "<br>";
    }
    document.getElementById("resultat").innerHTML = etages;
}