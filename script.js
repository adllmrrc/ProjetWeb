function calculerScore() {
    let score = 0

    if (document.getElementById("bonne1").checked) {
        score = score + 1
    }

    if (document.getElementById("bonne2").checked) {
        score = score + 1
    }

    if (document.getElementById("bonne3").checked) {
        score = score + 1
    }

    if (document.getElementById("bonne4").checked) {
        score = score + 1
    }

    if (document.getElementById("bonne5").checked) {
        score = score + 1
    }

    if (document.getElementById("bonne6").checked) {
        score = score + 1
    }

    if (document.getElementById("bonne7").checked) {
        score = score + 1
    }

    if (document.getElementById("bonne8").checked) {
        score = score + 1
    }

    if (document.getElementById("bonne9").checked) {
        score = score + 1
    }

    if (document.getElementById("bonne10").checked) {
        score = score + 1
    }

    let resultat = document.getElementById("resultat")

    if (score < 5) {
        resultat.textContent = "Ton score est de " + score + " sur 10. Tu peux encore découvrir la série."
    }
    else {
        if (score < 8) {
            resultat.textContent = "Ton score est de " + score + " sur 10. Pas mal du tout."
        }
        else {
            resultat.textContent = "Ton score est de " + score + " sur 10. Bravo, tu connais bien Stranger Things."
        }
    }
}
