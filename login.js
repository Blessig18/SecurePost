// Sélection du formulaire

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const identifiant = document.getElementById("identifiant").value.trim();
    const password = document.getElementById("password").value.trim();

    if(identifiant === "" || password === "")
    {
        alert("Veuillez remplir tous les champs.");
        return;
    }

    // Simulation de connexion

    alert("Connexion réussie");

    window.location.href = "dashboard.html";

});
function togglePassword(){

    const password = document.getElementById("password");

    if(password.type === "password")
    {
        password.type = "text";
    }
    else
    {
        password.type = "password";
    }

}