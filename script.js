// On récupère le bouton et le compteur dans la page HTML
const boutonLike = document.getElementById('bouton-like');
const compteurLikes = document.getElementById('compteur-likes');

let nombreDeLikes = 0;

// On écoute le clic sur le bouton
boutonLike.addEventListener('click', () => {
    // On augmente le compteur de 1
    nombreDeLikes++;
    
    // On met à jour le texte affiché sur la page
    compteurLikes.textContent = nombreDeLikes;
    
    // Petite animation visuelle du bouton lors du clic
    boutonLike.style.transform = "scale(1.1)";
    setTimeout(() => {
        boutonLike.style.transform = "scale(1)";
    }, 100);
});