import { useEffect } from "react";

export default function MentionsLegales() {
  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "robots");
      document.head.appendChild(meta);
    }

    const previous = meta.getAttribute("content");
    meta.setAttribute("content", "noindex, nofollow");

    return () => {
      if (previous) meta.setAttribute("content", previous);
      else meta.remove();
    };
  }, []);

  return (
    <main className="mentions">
      <div className="container py-5">
        <header className="text-center mb-5">
          <h1 className="mentions__title">Mentions légales</h1>
          <div className="mentions__bar mx-auto" />
        </header>

        <div className="mentions__wrapper mx-auto">
          <div className="accordion mentions__accordion" id="accordionMentions">
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingEditor">
                <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseEditor" aria-expanded="true" aria-controls="collapseEditor">
                  Editeur du site
                </button>
              </h2>

              <div
                id="collapseEditor"
                className="accordion-collapse collapse show"
                aria-labelledby="headingEditor"
                data-bs-parent="#accordionMentions"
              >
                <div className="accordion-body">
                  <h3 className="h5 mb-3">John Doe</h3>

                  <ul className="list-unstyled mb-0 mentions__list">
                    <li>
                      <i className="bi bi-geo-alt me-2" aria-hidden="true"></i>
                      40 rue Laure Diebold
                    </li>
                    <li>
                      <i className="bi bi-pin-map me-2" aria-hidden="true"></i>
                      69009 Lyon, France
                    </li>
                    <li>
                      <i className="bi bi-telephone me-2" aria-hidden="true"></i>
                      <a href="tel:1020304050">10 20 30 40 50</a>
                    </li>
                    <li>
                      <i className="bi bi-envelope me-2" aria-hidden="true"></i>
                      <a href="mailto:john.doe@gmail.com">john.doe@gmail.com</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="headingHost">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseHost"
                  aria-expanded="false"
                  aria-controls="collapseHost"
                >
                  Hébergeur
                </button>
              </h2>

              <div
                id="collapseHost"
                className="accordion-collapse collapse"
                aria-labelledby="headingHost"
                data-bs-parent="#accordionMentions"
              >
                <div className="accordion-body">
                  <h3 className="h5 mb-3 fw-bold">alwaysdata</h3>
                  <ul className="list-unstyled mb-0 mentions__list">
                    <li>91 Rue du Faubourg Saint-Honoré, 75008 Paris</li>
                    <li>
                      <i className="bi bi-globe me-2" aria-hidden="true"></i>
                      <a
                        className="mentions__link"
                        href="https://www.alwaysdata.com"
                        target="_blank"
                        rel="noreferrer"
                      >
                        www.alwaysdata.com
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="headingCredits">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseCredits"
                  aria-expanded="false"
                  aria-controls="collapseCredits"
                >
                  Crédits
                </button>
              </h2>

              <div
                id="collapseCredits"
                className="accordion-collapse collapse"
                aria-labelledby="headingCredits"
                data-bs-parent="#accordionMentions"
              >
                <div className="accordion-body">
                  <h3 className="h5 mb-3 fw-bold">Crédits</h3>

                  <p className="mb-2">
                    Ce site a été réalisé par John Doe, étudiant au{" "}
                    <a
                      className="mentions__link"
                      href="https://www.centre-europeen-formation.fr/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Centre Européen de formation
                    </a>
                    .
                  </p>

                  <p className="mb-2">
                    Les images utilisées sur ce site sont libres de droits et ont été obtenues sur{" "}
                    <a
                      className="mentions__link"
                      href="https://pixabay.com/fr/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Pixabay
                    </a>
                    .
                  </p>

                  <p className="mb-0">
                    La favicon de ce site a été fournie par{" "}
                    <a
                      className="mentions__link"
                      href="https://www.flaticon.com/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      john doe icons erstellt von Freepik - Flaticon
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}