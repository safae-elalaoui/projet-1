
const properties = {
    1: {
        title: "Villa Moderne à Marrakech",
        type: "house",
        transaction: "location",
        price: "12 000 DH/mois",
        address: "Palmeraie, Marrakech, Maroc",
        description: "Magnifique villa moderne de 180m² située dans le quartier résidentiel de la Palmeraie à Marrakech. La propriété comprend 3 chambres spacieuses, 2 salles de bain, un salon lumineux, une cuisine équipée et un jardin privé avec piscine. Parfaitement meublée et équipée, cette villa offre tout le confort moderne dans un environnement calme et sécurisé. Proche des commodités, des écoles internationales et à 15 minutes du centre-ville.",
        size: "180 m²",
        bedrooms: "3",
        bathrooms: "2",
        floor: "RDC + 1",
        furnished: "Oui",
        ac: "Oui",
        parking: "2 places",
        year: "2020",
        mainImage: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    2: {
        title: "Appartement de Luxe à Casablanca",
        type: "apartment",
        transaction: "location",
        price: "8 500 DH/mois",
        address: "Centre Ville, Casablanca, Maroc",
        description: "Appartement moderne de 120m² avec vue mer, situé au cœur de Casablanca. Comprend 2 chambres, 2 salles de bain, un salon séjour spacieux et une cuisine américaine entièrement équipée. L'immeuble dispose d'une piscine, d'une salle de sport et d'un parking sécurisé. Proche des centres commerciaux, restaurants et transports en commun.",
        size: "120 m²",
        bedrooms: "2",
        bathrooms: "2",
        floor: "5ème étage",
        furnished: "Oui",
        ac: "Oui",
        parking: "1 place",
        year: "2019",
        mainImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    3: {
        title: "Chambre Cozy au Centre de Rabat",
        type: "room",
        transaction: "location",
        price: "3 500 DH/mois",
        address: "Agdal, Rabat, Maroc",
        description: "Chambre privée meublée dans un appartement partagé de 4 chambres. Idéale pour étudiants ou jeunes professionnels. La chambre comprend un lit double, un bureau, une armoire et un accès à une cuisine équipée partagée, un salon et deux salles de bain. WiFi haute vitesse inclus. Proche de l'université Mohammed V et des transports en commun.",
        size: "35 m²",
        bedrooms: "1",
        bathrooms: "Partagée",
        floor: "3ème étage",
        furnished: "Oui",
        ac: "Non",
        parking: "Non",
        year: "2018",
        mainImage: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    // SALE Properties
    4: {
        title: "Villa de Luxe avec Jardin à Marrakech",
        type: "house",
        transaction: "vente",
        price: "3 500 000 DH",
        address: "Palmeraie, Marrakech, Maroc",
        description: "Splendide villa de 350m² avec piscine, jardin paysager de 500m² et finitions haut de gamme. 5 chambres spacieuses dont une suite parentale avec dressing, 3 salles de bain modernes, double salon avec cheminée, cuisine équipée haut de gamme. Garage double, système de sécurité complet, climatisation centralisée. Titre foncier disponible.",
        size: "350 m²",
        bedrooms: "5",
        bathrooms: "3",
        floor: "RDC + 1",
        furnished: "Non",
        ac: "Oui",
        parking: "2 places",
        year: "2021",
        mainImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    5: {
        title: "Appartement F4 Haut Standing à Rabat",
        type: "apartment",
        transaction: "vente",
        price: "1 850 000 DH",
        address: "Agdal, Rabat, Maroc",
        description: "Bel appartement F4 de 140m² dans une résidence sécurisée avec parking souterrain. 3 chambres dont une suite parentale, 2 salles de bain, grand salon-séjour lumineux, cuisine américaine. Vue sur jardin, proche commodités et embassades. Charges de copropriété raisonnables. Titre foncier en règle.",
        size: "140 m²",
        bedrooms: "3",
        bathrooms: "2",
        floor: "4ème étage",
        furnished: "Non",
        ac: "Oui",
        parking: "1 place",
        year: "2017",
        mainImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    6: {
        title: "Riad Traditionnel Rénové à Fès Médina",
        type: "house",
        transaction: "vente",
        price: "2 200 000 DH",
        address: "Médina, Fès, Maroc",
        description: "Magnifique riad rénové avec goût dans la médina de Fès. Patio central avec fontaine, 4 chambres décorées avec finitions artisanales (zellige, tadellakt, plâtre sculpté), 3 salles de bain, terrasse panoramique avec vue sur la médina. Idéal pour maison d'hôtes ou résidence secondaire. Titre foncier disponible.",
        size: "220 m²",
        bedrooms: "4",
        bathrooms: "3",
        floor: "RDC + 2",
        furnished: "Partiellement",
        ac: "Oui",
        parking: "Non",
        year: "Rénové 2020",
        mainImage: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    7: {
        title: "Appartement Standing à Casablanca",
        type: "apartment",
        transaction: "vente",
        price: "2 800 000 DH",
        address: "Ain Diab, Casablanca, Maroc",
        description: "Superbe appartement vue mer de 160m² dans une résidence de standing avec sécurité 24/7. 3 chambres dont une suite parentale, 2 salles de bain, grand salon avec terrasse panoramique, cuisine équipée. Piscine commune, salle de sport, parking double. Proche corniche et restaurants. Titre foncier disponible.",
        size: "160 m²",
        bedrooms: "3",
        bathrooms: "2",
        floor: "6ème étage",
        furnished: "Non",
        ac: "Oui",
        parking: "2 places",
        year: "2019",
        mainImage: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    8: {
        title: "Terrain Constructible à Marrakech",
        type: "terrain",
        transaction: "vente",
        price: "4 500 000 DH",
        address: "Route de l'Ourika, Marrakech, Maroc",
        description: "Terrain viabilisé de 800m² sur la route de l'Ourika, idéal pour projet résidentiel ou riad. Titre foncier individuel, accès route goudronnée, eau et électricité disponibles. Environnement calme et paysager, proche de la palmeraie. Zone constructible avec permis délivrable.",
        size: "800 m²",
        bedrooms: "-",
        bathrooms: "-",
        floor: "-",
        furnished: "-",
        ac: "-",
        parking: "-",
        year: "-",
        mainImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
};


function showPropertyDetail(propertyId) {
    const property = properties[propertyId];
    if (!property) return;
    
    // Store in localStorage for the details page
    localStorage.setItem('selectedProperty', JSON.stringify(property));
    localStorage.setItem('propertyId', propertyId);
    
    // Navigate to details page
    window.location.href = 'detailles.html';
}


function changeMainImage(src) {
    document.getElementById('main-property-image').src = src;
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
    });
    event.target.classList.add('active');
}


document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const email = document.getElementById('email').value;
            const subjectEl = document.getElementById('subject') || document.getElementById('propertyInterest');
            const subject = subjectEl ? subjectEl.value : 'votre demande';
            const message = document.getElementById('message').value;
            
            alert(`Merci ${name} ! Votre message a bien été envoyé.\n\nNous vous contacterons au ${phone} ou à ${email} concernant : ${subject}`);
            
            this.reset();
        });
    }
});
