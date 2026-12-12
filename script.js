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

const boutonMenu = document.getElementById("menu-button");
const listeMenu = document.getElementById("menu-liste");
boutonMenu.addEventListener("click", () => {
    listeMenu.classList.toggle("cache");
})