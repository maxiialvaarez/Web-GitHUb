
const formulari = document.getElementById("formulari");

formulari.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;

    const missatge = document.getElementById("missatge");


    // Comprovar que els camps no estiguin buits

    if (nom.trim() === "" || email.trim() === "") {

        missatge.textContent = "Has d'omplir tots els camps.";
        missatge.style.color = "red";

    }


    // Comprovar que el correu sigui correcte

    else if (
        !email.includes("@") ||
        !email.includes(".") ||
        email.indexOf("@") > email.lastIndexOf(".")
    ) {

        missatge.textContent = "Introdueix un correu electrònic vàlid.";
        missatge.style.color = "red";

    }


    // Si totes les dades són correctes

    else {

        missatge.textContent =
            "Inscripció realitzada correctament! T'esperem a la Fira DAW 2026.";

        missatge.style.color = "green";

        formulari.reset();

    }

});
