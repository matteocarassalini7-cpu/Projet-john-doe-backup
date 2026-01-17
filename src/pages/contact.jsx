import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);

    e.target.reset();

  }

  return (
    <main className="contact">
      <div className="container py-5"> 
        <header className="text-center mb-5">
          <h1 className="contact__title">Contact</h1>
          <p className="contact__subtitle mb-3">
            Pour me contacter en vue d'un entretien ou d'une future collaboration,
            merci de remplir le formulaire de contact
          </p>
          <div className="contact__bar mx-auto" />
        </header>
       <section className="contact__panel">
        <div className="row g-4">
          <div className="col-12 col-md-6">
            <h2 className="contact__sectionTitle">Formulaire de contact</h2>
            <div className="contact__sectionBar mb-3" />

            {sent && (
              <div className="alert alert-success" role="status">
                Message envoyé 
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="visually-hidden" htmlFor="name">Votre nom</label>
                <input id="name" type="text" className="form-control" placeholder="Votre nom" required/>
              </div>

              <div className="mb-3">
                <label className="visually-hidden" htmlFor="email">Votre adresse email</label>
                <input id="email" type="email" className="form-control" placeholder="Votre adresse email"required/>
              </div>

              <div className="mb-3">
                <label className="visually-hidden" htmlFor="phone">Votre numéro de téléphone</label>
                <input id="phone" type="tel" className="form-control" placeholder="Votre numéro de téléphone" required/>
              </div>

              <div className="mb-3">
                <label className="visually-hidden" htmlFor="subject">Sujet</label>
                <input id="subject" type="text" className="form-control" placeholder="Sujet" required/>
              </div>

              <div className="mb-3">
                <label className="visually-hidden" htmlFor="message">Votre message</label>
                <textarea id="message" className="form-control" placeholder="Votre message" rows="8" required/>
              </div>

              <button type="submit" className="btn btn-primary contact__btn">
                Envoyer
              </button>
            </form>
          </div>

          <div className="col-12 col-md-6">
            <h2 className="contact__sectionTitle">Mes coordonnées</h2>
            <div className="contact__sectionBar mb-3" />

            <div className="contact__coords">
              <h3 className="contact__name">John Doe</h3>

              <ul className="list-unstyled mb-0 contact__infos">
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

            <div className="ratio ratio-4x3 mt-3">
              <iframe title="Google Maps" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.627152462175!2d4.796403975287757!3d45.7786619710809!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4eb65edac5b3f%3A0xe01c47049cb2e2b9!2s40%20Rue%20Laure%20Diebold%2C%2069009%20Lyon!5e0!3m2!1sfr!2sfr!4v1768240188906!5m2!1sfr!2sfr"
                 allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>
        </div>
       </section>
      </div>
    </main>
  );
}