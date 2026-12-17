// Le script de tout le site, chargé par chaque page avec defer.
// Récupération du bouton du thème
const themeButton = document.getElementById("theme-button");

// Changement du mode sombre / clair
themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Mode clair";
    } else {
        themeButton.textContent = "Mode sombre";
    }

});

window.addEventListener("click", () => {
    if (!listeMenu.classList.contains("cache")){
        listeMenu.classList.add("cache");
    }
});


const darkpattern = document.querySelector('.darkpattern');
const boutons = darkpattern.querySelectorAll('button');
boutons[0].addEventListener('click', () =>{
    alert("Dommage ! Vous avez choisi de ne pas découvrir le Stratego.");
});
boutons[1].addEventListener('click', () => {
    darkpattern.classList.add('cache');
});





// ==========================================
// CHANGEMENT DE LANGUE FRANÇAIS / ANGLAIS
// ==========================================

// Récupère le bouton de changement de langue
const languageButton = document.getElementById("language-button");

// Vérifie que le bouton existe
if (languageButton) {

    // Détecte le clic sur le bouton FR / EN
    languageButton.addEventListener("click", function () {

        // Récupère le nom de la page actuelle
        const pageActuelle = window.location.pathname.split("/").pop();

        // Liste des pages françaises et anglaises
        const pages = {
            "index.html": "index-en.html", 
            "pieces.html": "pieces-en.html", 
            "strategies.html": "strategies-en.html",

            "index-en.html": "index.html",
            "pieces-en.html": "pieces.html",
            "strategies-en.html": "strategies.html"

        };

        // Si la page actuelle existe dans la liste
        if (pages[pageActuelle]) {

            // Redirige vers la page dans l'autre langue
            window.location.href = pages[pageActuelle];

        }

    });
}     


