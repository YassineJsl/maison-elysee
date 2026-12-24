/* =========================
   CARTE DU RESTAURANT
========================= */

const menu = {

    entrees: {

        title: "Les entrées",
        img: "entree",

        items: [

            [
                "Saint-JacquKes nacrées",
                "Crème de céleri, huile de persil, citron confit",
                "28 €"
            ],

            [
                "Betteraves en variations",
                "Chèvre frais, noisettes torréfiées, vinaigrette fruitée",
                "22 €"
            ],

            [
                "Velouté de champignons",
                "Œuf parfait, croûtons dorés, émulsion forestière",
                "24 €"
            ]

        ]

    },

    plats: {

        title: "Les plats",
        img: "plat",

        items: [

            [
                "Magret de canard rôti",
                "Purée de panais, légumes de saison, jus corsé",
                "43 €"
            ],

            [
                "Turbot de nos côtes",
                "Poireaux fondants, beurre citronné, herbes fraîches",
                "48 €"
            ],

            [
                "Risotto de petit épeautre",
                "Champignons des bois, copeaux de parmesan",
                "34 €"
            ],

            [
                "Filet de bœuf",
                "Pommes fondantes, carottes glacées, jus réduit",
                "49 €"
            ]

        ]

    },

    desserts: {

        title: "Les desserts",
        img: "dessert",

        items: [

            [
                "Chocolat grand cru",
                "Ganache onctueuse, praliné noisette, glace cacao",
                "16 €"
            ],

            [
                "Poire en textures",
                "Vanille, sablé croustillant, sorbet poire",
                "15 €"
            ],

            [
                "Citron & meringue",
                "Crémeux citron, biscuit amande, meringue légère",
                "14 €"
            ]

        ]

    },

    menus: {

        title: "Les menus dégustation",
        img: "plat",

        items: [

            [
                "Menu Découverte — 3 temps",
                "Entrée, plat et dessert au choix parmi une sélection du chef",
                "69 €"
            ],

            [
                "Menu Élysée — 5 temps",
                "Une succession de créations de saison et de douceurs",
                "105 €"
            ],

            [
                "Menu Signature — 7 temps",
                "Un parcours complet imaginé par le chef",
                "135 €"
            ]

        ]

    },

    boissons: {

    title: "Les boissons",

    img: "table",

    items: [

        [
            "Eau minérale",
            "Plate ou pétillante — 75 cl",
            "6 €"
        ],

        [
            "Coca-Cola / Coca-Cola Zero",
            "Servi frais — 33 cl",
            "5 €"
        ],

        [
            "Limonade artisanale",
            "Citron frais et menthe",
            "6 €"
        ],

        [
            "Jus de fruits artisanaux",
            "Orange, pomme ou fruits de saison",
            "7 €"
        ],

        [
            "Mocktail Signature Élysée",
            "Pomme, gingembre, verveine et citron",
            "12 €"
        ],

        [
            "Infusion glacée",
            "Agrumes et romarin",
            "8 €"
        ],

        [
            "Café & sélection de thés",
            "Espresso, café allongé et thés de la maison",
            "5 €"
        ]

    ]

}

};


const qs = s => document.querySelector(s);

const qsa = s => [...document.querySelectorAll(s)];


/* =========================
   AFFICHAGE DE LA CARTE
========================= */

function renderMenu(key) {

    const m = menu[key];

    qs("#menu-img").src = "assets/" + m.img + ".webp";

    qs("#menu-img").alt = m.title;

    qs("#menu-caption").textContent = m.title;

    qs("#menu-list").replaceChildren(

        ...m.items.map(([n, d, p]) => {

            const el = document.createElement("article");
            el.className = "dish";

            const h = document.createElement("h3");
            h.className = "dish-title";

            const a = document.createElement("span");
            a.textContent = n;

            const price = document.createElement("span");
            price.className = "dish-price";
            price.textContent = p;

            h.append(a, price);

            const desc = document.createElement("p");
            desc.textContent = d;

            el.append(h, desc);

            return el;

        })

    );

    qsa("[data-tab]").forEach(b => {

        b.setAttribute(
            "aria-selected",
            String(b.dataset.tab === key)
        );

    });

}


qsa("[data-tab]").forEach((b, i) => {

    b.addEventListener("click", () => {

        renderMenu(b.dataset.tab);

    });

    b.addEventListener("keydown", e => {

        if (!["ArrowLeft", "ArrowRight"].includes(e.key)) {
            return;
        }

        e.preventDefault();

        const tabs = qsa("[data-tab]");

        const next = tabs[
            (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length)
            % tabs.length
        ];

        next.focus();

        renderMenu(next.dataset.tab);

    });

});


renderMenu("entrees");


/* =========================
   NAVIGATION MOBILE
========================= */

const nav = qs(".header nav");

const toggle = qs(".navtoggle");


toggle.addEventListener("click", () => {

    const open = nav.classList.toggle("open");

    toggle.setAttribute("aria-expanded", String(open));

});


qsa(".header nav a").forEach(a => {

    a.addEventListener("click", () => {

        nav.classList.remove("open");

        toggle.setAttribute("aria-expanded", "false");

    });

});


/* =========================
   FENÊTRES MODALES
========================= */

const reviewDialog = qs("#review-dialog");

const reserveDialog = qs("#reserve-dialog");


qsa("[data-close]").forEach(b => {

    b.addEventListener("click", () => {

        b.closest("dialog").close();

    });

});


qsa("dialog").forEach(d => {

    d.addEventListener("click", e => {

        if (e.target === d) {

            d.close();

        }

    });

});


/* =========================
   SAUVEGARDE DES AVIS
========================= */

let reviews = [];

try {

    const saved = JSON.parse(
        localStorage.getItem("elysee-reviews-v1") || "[]"
    );

    if (Array.isArray(saved)) {

        reviews = saved.filter(r =>

            typeof r.name === "string" &&
            typeof r.text === "string" &&
            Number.isInteger(r.rating) &&
            r.rating >= 1 &&
            r.rating <= 5

        );

    }

} catch {}

/* =========================
   AVIS DE DÉMONSTRATION
========================= */

try {

    if (!localStorage.getItem("demo-reviews-added")) {

        const demoReviews = [

            {
                name: "Camille D. — Avis fictif",
                text: "Une expérience exceptionnelle. Des assiettes raffinées, un service attentionné et un cadre magnifique. Une très belle découverte.",
                rating: 5,
                date: "Avis de démonstration"
            },

            {
                name: "Antoine M. — Avis fictif",
                text: "Une cuisine créative et savoureuse. Mention spéciale pour le menu Élysée et la qualité de la présentation des plats.",
                rating: 5,
                date: "Avis de démonstration"
            }

        ];

        reviews = [...reviews, ...demoReviews];

        localStorage.setItem(
            "elysee-reviews-v1",
            JSON.stringify(reviews)
        );

        localStorage.setItem("demo-reviews-added", "true");

    }

} catch {}
const stars = n => "★".repeat(n) + "☆".repeat(5 - n);

let rating = 0;


/* =========================
   AFFICHAGE DES AVIS
========================= */

function renderReviews() {

    const grid = qs("#review-grid");

    grid.replaceChildren();

    let avg = reviews.length
        ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
        : 0;

    qs("#avg").textContent = reviews.length
        ? avg.toFixed(1).replace(".", ",") + "/5"
        : "—";

    qs("#rating-stars").textContent = stars(Math.round(avg));

    qs("#count").textContent = reviews.length
        ? reviews.length + " avis"
        : "Aucun avis";


    if (!reviews.length) {

        const empty = document.createElement("p");

        empty.className = "empty-review";

        empty.textContent =
            "Aucun avis pour le moment. Soyez le premier à partager votre expérience !";

        grid.append(empty);

        return;

    }


    reviews.forEach(r => {

        const card = document.createElement("article");

        card.className = "review-card";


        const s = document.createElement("div");

        s.className = "review-stars";

        s.textContent = stars(r.rating);

        s.setAttribute("aria-label", r.rating + " sur 5");


        const p = document.createElement("p");

        p.textContent = r.text;


        const h = document.createElement("h3");

        h.textContent = r.name;


        const d = document.createElement("small");

        d.textContent = r.date;


        const deleteButton = document.createElement("button");

deleteButton.type = "button";

deleteButton.className = "delete-review";

deleteButton.textContent = "Supprimer";


deleteButton.addEventListener("click", () => {

    const confirmation = confirm(
        "Voulez-vous vraiment supprimer cet avis ?"
    );

    if (!confirmation) {
        return;
    }

    const updatedReviews = reviews.filter(
        review => review !== r
    );

    try {

        localStorage.setItem(
            "elysee-reviews-v1",
            JSON.stringify(updatedReviews)
        );

        reviews = updatedReviews;

        renderReviews();

    } catch {

        alert("Impossible de supprimer cet avis.");

    }

});


card.append(s, p, h, d);

if (r.own === true) {
    card.appendChild(deleteButton);
}

        grid.append(card);

    });

}


/* =========================
   SYSTÈME D'ÉTOILES
========================= */

function paintStars() {

    qsa(".stars button").forEach((b, i) => {

        b.textContent = i < rating ? "★" : "☆";

        b.setAttribute(
            "aria-pressed",
            String(i + 1 === rating)
        );

    });

}


for (let i = 1; i <= 5; i++) {

    const b = document.createElement("button");

    b.type = "button";

    b.setAttribute(
        "aria-label",
        i + " étoile" + (i > 1 ? "s" : "")
    );


    b.addEventListener("click", () => {

        rating = i;

        paintStars();

        qs("#review-error").textContent = "";

    });

    qs(".stars").append(b);

}


paintStars();

renderReviews();


/* =========================
   PUBLICATION D'UN AVIS
========================= */

qs("#write-review").addEventListener("click", () => {

    rating = 0;

    paintStars();

    qs("#review-form").reset();

    qs("#review-error").textContent = "";

    reviewDialog.showModal();

});


qs("#review-form").addEventListener("submit", e => {

    e.preventDefault();


    const name = qs("#review-name").value.trim();

    const text = qs("#review-text").value.trim();


    if (!rating || !name || !text) {

        qs("#review-error").textContent =
            "Veuillez renseigner une note, un prénom et un commentaire.";

        return;

    }


    const item = {

    own: true,
        name,

        text,

        rating,

        date: new Date().toLocaleDateString("fr-FR", {

            day: "numeric",

            month: "long",

            year: "numeric"

        })

    };


    try {

        localStorage.setItem(
            "elysee-reviews-v1",
            JSON.stringify([item, ...reviews])
        );

    } catch {

        qs("#review-error").textContent =
            "Le navigateur ne permet pas de conserver cet avis.";

        return;

    }


    reviews.unshift(item);

    renderReviews();

    reviewDialog.close();

});


/* =========================
   DATE DE RÉSERVATION
========================= */

function localDate() {

    const d = new Date();

    return [

        d.getFullYear(),

        String(d.getMonth() + 1).padStart(2, "0"),

        String(d.getDate()).padStart(2, "0")

    ].join("-");

}


/* =========================
   FORMULAIRE DE RÉSERVATION
========================= */

qsa("[data-reserve]").forEach(b => {

    b.addEventListener("click", () => {

        qs("#reserve-form").reset();

        qs("#date").min = localDate();

        qs("#reserve-success").textContent = "";

        qs("#reserve-error").textContent = "";

        reserveDialog.showModal();

    });

});


qs("#reserve-form").addEventListener("submit", e => {

    e.preventDefault();


    const d = new Date(
        qs("#date").value + "T12:00:00"
    );


    if ([0, 1].includes(d.getDay())) {

        qs("#reserve-error").textContent =
            "La maison est fermée le dimanche et le lundi.";

        return;

    }


    qs("#reserve-error").textContent = "";


    qs("#reserve-success").textContent =

        "Votre demande de démonstration pour " +

        qs("#guests").value +

        " le " +

        d.toLocaleDateString("fr-FR") +

        " à " +

        qs("#time").value +

        " a été enregistrée à l’écran. Aucun envoi réel.";

});

/* =========================
   CHANGEMENT DES PHOTOS
   DE LA CARTE
========================= */

const photosPlats = {

    // Entrées
    "Saint-Jacques nacrées": 6213714,
    "Betteraves en variations": 18229213,
    "Velouté de champignons": 4103375,

    // Plats
    "Magret de canard rôti": 28559554,
    "Turbot de nos côtes": 8963384,
    "Risotto de petit épeautre": 2067418,
    "Filet de bœuf": 1639563,

    // Desserts
    "Chocolat grand cru": 29978683,
    "Poire en textures": 18120050,
    "Citron & meringue": 31909819,

    // Menus
    "Menu Découverte — 3 temps": 37322905,
    "Menu Élysée — 5 temps": 30469688,
    "Menu Signature — 7 temps": 31682351,

    // Boissons
    // Boissons

"Eau minérale": 6387835,

"Coca-Cola / Coca-Cola Zero": 8879626,

"Limonade artisanale": 33107436,

"Jus de fruits artisanaux": 4871113,

"Mocktail Signature Élysée": 16557598,

"Infusion glacée": 5461670,

"Café & sélection de thés": 4906251

};


document.getElementById("menu-list").addEventListener("click", function(event) {

    const plat = event.target.closest(".dish");

    if (!plat) {
        return;
    }

    const titre = plat.querySelector(".dish-title span");

    if (!titre) {
        return;
    }

    const nom = titre.textContent.trim();

    const id = photosPlats[nom];

    if (!id) {
        return;
    }

    const image = document.getElementById("menu-img");

    image.src =
        "https://images.pexels.com/photos/" +
        id +
        "/pexels-photo-" +
        id +
        ".jpeg?auto=compress&cs=tinysrgb&w=1200";

    image.alt = "Photo d'illustration — " + nom;

    document.getElementById("menu-caption").textContent = nom;

    document.querySelectorAll(".dish").forEach(element => {

        element.classList.remove("selected");

    });

    plat.classList.add("selected");

});

/* =========================
   PRÉCHARGEMENT DES PHOTOS
========================= */

const preloadedPhotos = [];

window.addEventListener("load", () => {

    Object.values(photosPlats).forEach((id, index) => {

        setTimeout(() => {

            const photo = new Image();

            photo.src =
                "https://images.pexels.com/photos/" +
                id +
                "/pexels-photo-" +
                id +
                ".jpeg?auto=compress&cs=tinysrgb&w=1200";

            preloadedPhotos.push(photo);

        }, index * 150);

    });

});

/* =========================
   ANIMATIONS AU DÉFILEMENT
========================= */

if (
    "IntersectionObserver" in window &&
    !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches
) {

    const scrollElements = document.querySelectorAll(

        ".intro-img, " +
        ".intro-copy, " +
        ".section-heading, " +
        ".chef-image, " +
        ".chef-copy, " +
        ".review-summary, " +
        ".contact-copy, " +
        ".contact-img"

    );


    const scrollObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    scrollElements.forEach(element => {

        element.classList.add("reveal");

        if (
            element.matches(
                ".intro-img, .chef-image, .contact-copy"
            )
        ) {

            element.classList.add("reveal-left");

        }

        if (
            element.matches(
                ".intro-copy, .chef-copy, .contact-img"
            )
        ) {

            element.classList.add("reveal-right");

        }

        scrollObserver.observe(element);

    });

}

/* =========================
   FAQ INTERACTIVE
========================= */

const faqItems = document.querySelectorAll(".faq-item");


faqItems.forEach(item => {

    item.addEventListener("toggle", () => {

        if (!item.open) {
            return;
        }

        faqItems.forEach(otherItem => {

            if (otherItem !== item) {

                otherItem.open = false;

            }

        });

    });

});
document.querySelector(".backtop").addEventListener("click", event => {

    event.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
/* ===== ACCESSIBILITÉ DE LA CARTE ===== */

(() => {
    const menuList = document.getElementById("menu-list");

    if (!menuList) return;

    function updateAccessibility() {
        const selectedTab = document.querySelector(
            '[role="tab"][aria-selected="true"]'
        );

        const categories = ["Entrées", "Plats", "Desserts"];

        if (!selectedTab ||
            !categories.includes(selectedTab.textContent.trim())) {
            return;
        }

        menuList.querySelectorAll("article").forEach(article => {
            article.setAttribute("tabindex", "0");
            article.setAttribute("role", "button");
        });
    }

    menuList.addEventListener("keydown", event => {
        const article = event.target.closest('article[role="button"]');

        if (article && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            (article.querySelector("h3") || article).click();
        }
    });

    new MutationObserver(updateAccessibility).observe(menuList, {
        childList: true,
        subtree: true
    });

    updateAccessibility();
})();