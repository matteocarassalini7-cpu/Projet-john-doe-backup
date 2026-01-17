export default function Services() {
  return (
    <main className="services">
        <div className="services__hero"></div>
        <div className="container py-5">
          <header className="text-center mb-5">
            <h1 className="services__title">Mon offre de services</h1>
            <p className="services__subtitle mb-3">
              Voici les prestations sur lesquelles je peux intervenir
            </p>
        <div className="services__bar mx-auto" />
        </header>

        <div className="row g-4">
          <div className="col-12 col-md-4">
            <article className="card services__card text-center h-100">
              <div className="card-body p-4">
                <i className="bi bi-pencil services__icon" aria-hidden="true"></i>
                <h2 className="services__cardTitle mt-3">UX Design</h2>
                <p className="services__text mb-0">
                  L&apos;UX Design est une discipline qui consiste à concevoir des produits
                  (sites web, applications mobiles, logiciels, objets connectés, etc.) en plaçant
                  l'utilisateur au centre des préoccupations. L'objectif est de rendre
                  l'expérience utilisateur la plus fluide et agréable possible.
                </p>
              </div>
            </article>
        </div>

        <div className="col-12 col-md-4">
            <article className="card services__card text-center h-100">
              <div className="card-body p-4">
                <i className="bi bi-code-slash services__icon" aria-hidden="true"></i>
                <h2 className="services__cardTitle mt-3">Développement web</h2>
                <p className="services__text mb-0">
                  Le développement de sites web consiste à créer des sites internet en utilisant des
                  langages de programmation (HTML, CSS, JavaScript, PHP, etc.) et des frameworks
                  (Bootstrap, React, Angular, etc.).
                </p>
              </div>
            </article>
        </div>

        <div className="col-12 col-md-4">
            <article className="card services__card text-center h-100">
              <div className="card-body p-4">
                <i className="bi bi-search services__icon" aria-hidden="true"></i>
                <h2 className="services__cardTitle mt-3">Référencement</h2>
                <p className="services__text mb-0">
                  Le référencement naturel (SEO) est une technique qui consiste à optimiser un site web
                  pour le faire remonter dans les résultats des moteurs de recherche (Google, Bing,
                  Yahoo, etc.). L'objectif est d'attirer un maximum de visiteurs qualifiés
                  sur le site.
                </p>
              </div>
            </article>
        </div>
        </div>
      </div>
    </main>
  );
}
