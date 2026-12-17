// Page actuelle
const currentPage = window.location.pathname.split("/").pop();

// Vérifier la connexion pour les pages privées
function verifierSession() {
    const isLogged = localStorage.getItem("isLoggedIn");
    const pagesPubliques = ["index.html", "about.html", "contact.html"];
    if (!pagesPubliques.includes(currentPage) && isLogged !== "true") {
        window.location.href = "index.html";
    }
}
verifierSession();

// Connexion
const AUTH_EMAIL = "user@club.tn";
const AUTH_PASS = "1234";
const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const email = document.getElementById("email").value.trim();
        const pass = document.getElementById("password").value;
        const errorDiv = document.getElementById("error-message");
        if (email === AUTH_EMAIL && pass === AUTH_PASS) {
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("userEmail", email);
            window.location.href = "home.html";
        } else {
            errorDiv.textContent = "Email ou mot de passe incorrect !";
        }
    });
}

// Déconnexion
const btnLogout = document.getElementById("logout-btn");
if (btnLogout) {
    btnLogout.addEventListener("click", function () {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("userEmail");
        window.location.href = "index.html";
    });
}

// Liste des événements
const listeEvenements = [
    { id: 1, titre: "Soirée Gnawa", image: "image/soiree gnawa accueil.jpg", date: "15 mars 2026", lieu: "Médina de Tunis", page: "soiree-gnawa.html" },
    { id: 2, titre: "Soirée Poésie", image: "image/soiree poesie accueil.jpg", date: "20 mars 2026", lieu: "Théâtre municipal", page: "soiree-poesie.html" },
    { id: 3, titre: "Exposition Art", image: "image/exposition art accueil.jpg", date: "25 mars 2026", lieu: "Galerie d'art", page: "exposition-art.html" },
    { id: 4, titre: "Atelier Théâtre", image: "image/atelier theatre accueil.jpg", date: "30 mars 2026", lieu: "Maison de la culture", page: "atelier-theatre.html" }
];

// Afficher les événements si le conteneur est vide
const containerEvents = document.querySelector(".event-grid");
if (containerEvents && containerEvents.children.length === 0) {
    listeEvenements.forEach(function (event) {
        containerEvents.innerHTML += `<article class="card-event"><img src="${event.image}" alt="${event.titre}"><h3>${event.titre}</h3><p>Date : ${event.date} | Lieu : ${event.lieu}</p><a href="${event.page}" class="btn btn-primary">Voir détails</a></article>`;
    });
}

// Préselectionner l'événement choisi depuis sa page de détails
const params = new URLSearchParams(window.location.search);
const eventChoisi = params.get("event");
if (eventChoisi) {
    document.querySelectorAll('input[name="evenements"]').forEach(function (caseEvent) {
        if (caseEvent.value === eventChoisi) caseEvent.checked = true;
    });
}

// Inscription à un événement
const inscriptionForm = document.getElementById("inscription-form");
if (inscriptionForm) {
    inscriptionForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const nom = document.getElementById("nom").value.trim();
        const email = document.getElementById("email").value.trim();
        const telephone = document.getElementById("telephone").value.trim();
        const places = parseInt(document.getElementById("places").value, 10);
        const prix = document.getElementById("prix").value;
        const evenements = Array.from(document.querySelectorAll('input[name="evenements"]:checked')).map(c => c.value);
        const success = document.getElementById("success-message");
        const error = document.getElementById("error-message");
        success.style.display = "none";
        error.style.display = "none";
        if (evenements.length === 0) {
            error.textContent = "Veuillez choisir au moins un événement.";
            error.style.display = "block";
            return;
        }
        if (!Number.isInteger(places) || places < 1 || places > 10) {
            error.textContent = "Le nombre de places doit être entre 1 et 10.";
            error.style.display = "block";
            return;
        }
        const inscription = {
            nom: nom, email: email, telephone: telephone, places: places, prix: prix,
            evenements: evenements, informations: document.getElementById("info-perso").value.trim(),
            dateInscription: new Date().toLocaleDateString("fr-FR")
        };
        localStorage.setItem("inscription", JSON.stringify(inscription));
        localStorage.setItem("userEmail", email);
        success.textContent = "Votre inscription a été enregistrée avec succès !";
        success.style.display = "block";
        inscriptionForm.reset();
        setTimeout(function () { window.location.href = "profile.html"; }, 900);
    });
}

// Afficher les informations du profil
if (currentPage === "profile.html") {
    const email = localStorage.getItem("userEmail");
    const inscription = JSON.parse(localStorage.getItem("inscription") || "null");
    const emailElement = document.getElementById("user-email");
    const emailTop = document.getElementById("profile-email-top");
    if (emailElement) emailElement.textContent = email || "Non renseigné";
    if (emailTop) emailTop.textContent = email || "Non renseigné";
    if (inscription) {
        document.getElementById("user-nom").textContent = inscription.nom;
        document.getElementById("user-places").textContent = inscription.places;
        document.getElementById("user-events").textContent = inscription.evenements.join(", ");
        document.getElementById("user-price").textContent = inscription.prix;
    } else {
        document.getElementById("user-nom").textContent = "Aucune inscription";
        document.getElementById("user-places").textContent = "0";
        document.getElementById("user-events").textContent = "Aucun événement";
        document.getElementById("user-price").textContent = "-";
    }
}

// Supprimer l'inscription
const btnDelete = document.getElementById("delete-inscription");
if (btnDelete) btnDelete.addEventListener("click", function () {
    localStorage.removeItem("inscription");
    window.location.reload();
});

// Formulaire de contact : démonstration locale, sans envoi réel par e-mail
const contactForm = document.getElementById("contact-form");
if (contactForm) contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("contact-message").textContent = "Votre message est prêt. L'envoi réel nécessite un serveur ou un service d'e-mail.";
    contactForm.reset();
});

// Formulaire d'adhésion : sauvegarde locale
const adhesionForm = document.getElementById("adhesion-form");
if (adhesionForm) adhesionForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const adhesion = {
        nom: document.getElementById("nom").value.trim(),
        email: document.getElementById("email").value.trim(),
        telephone: document.getElementById("tel").value.trim(),
        dateNaissance: document.getElementById("date").value,
        interets: Array.from(document.getElementById("interets").selectedOptions).map(o => o.value || o.text),
        message: document.getElementById("message").value.trim()
    };
    localStorage.setItem("adhesion", JSON.stringify(adhesion));
    document.getElementById("adhesion-message").textContent = "Votre demande d'adhésion a été enregistrée sur cet appareil.";
    adhesionForm.reset();
});
