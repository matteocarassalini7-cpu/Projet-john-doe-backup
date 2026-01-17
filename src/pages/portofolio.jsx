export default function Portfolio() {
  const projects = [
    {title: "Fresh Food",
      subtitle: "Site de vente de produits frais en ligne",
      tech: "Site réalisé avec PHP et MySQL",
      img: "/images/portfolio/fresh-food.jpg",
      link: "#",
    },
    { title: "Restaurant Akira",
      subtitle: "Site de vente de produits frais en ligne",
      tech: "Site réalisé avec WordPress",
      img: "/images/portfolio/restaurant-japonais.jpg",
      link: "#",
    },
    { title: "Espace bien-être",
      subtitle: "Site de vente de produits frais en ligne",
      tech: "Site réalisé avec LARAVEL",
      img: "/images/portfolio/espace-bien-etre.jpg",
      link: "#",
    },
    { title: "SEO",
      subtitle: "Amélioration du référencement d’un site e-commerce",
      tech: "Utilisation des outils SEO",
      img: "/images/portfolio/seo.jpg",
      link: "#",
    },
    { title: "Création d'une API",
      subtitle: "Création d’une API RESTFULL publique",
      tech: "PHP - SYMFONY",
      img: "/images/portfolio/coder.jpg",
      link: "#",
    },
    { title: "Maquette d'un site web",
      subtitle: "Création du prototype d’un site",
      tech: "Réalisé avec FIGMA",
      img: "/images/portfolio/screens.jpg",
      link: "#",
    },
  ];

  return (
    <main className="portfolio">
      <div className="portfolio__banner" aria-hidden="true"></div>

      <div className="container py-5">
        <header className="text-center mb-5">
          <h1 className="portfolio__title">Portfolio</h1>
          <p className="portfolio__subtitle">Voici quelques-unes de mes réalisations</p>
          <div className="portfolio__bar mx-auto" />
        </header>

        <div className="row g-4">
          {projects.map((p) => (
            <div className="col-12 col-md-4" key={p.title}>
              <div className="card portfolio__card h-100">
                <img src={p.img} className="card-img-top portfolio__img" alt={p.title} />

                <div className="card-body text-center d-flex flex-column">
                  <h2 className="h5 card-title mb-1">{p.title}</h2>
                  <p className="card-text mb-2">{p.subtitle}</p>

                  <a
                    className="btn btn-primary portfolio__btn mx-auto mt-auto"
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Voir le site
                  </a>

                  <p className="portfolio__tech mt-3 mb-0">{p.tech}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}