import{ Link } from "react-router-dom";
export default function Footer() {
    return (
        <footer className="footer">
        <div className="container footer__content">

            <section className="footer__col">
                <h3 className="footer__title">John Doe</h3>
                <address className="footer__adress">
                  <ul>
                    <li>40 rue Laure Dieblod</li>
                    <li>69009 Lyon, France</li>
                    <li><a href="tel:1020304050">10 20 30 40 50</a></li>
                    <li><a href="mailto:john.doe@gmail.com">john.doe@gmail.com</a></li>
                  </ul>
                </address>

                <ul className="footer__socials">
                    <li><a href="https://github.com/" aria-label="GitHub" target="_blank" rel="nofollow noopener noreferrer"><i className="bi bi-github"></i></a></li>
                    <li><a href="https://linkedin.com/" aria-label="Linkedin" target="_blank" rel="nofollow noopener noreferrer"><i className="bi bi-linkedin"></i></a></li>
                    <li><a href="https://twitter.com/" aria-label="Twitter" target="_blank" rel="nofollow noopener noreferrer"><i className="bi bi-twitter"></i></a></li>
                </ul>
            </section>

            <section className="footer__col">
                <h3 className="footer__title">Liens utiles</h3>
                <ul className="footer__list">
                  <li><Link className="footer__link" to="/">Accueil</Link></li>
                  <li><Link className="footer__link" to="/services">Services</Link></li>
                  <li><Link className="footer__link" to="/portofolio">Portfolio</Link></li>
                  <li><Link className="footer__link" to="/contact">Me contatcer</Link></li>
                  <li><Link className="footer__link" to="/mentions-legales">Mentions légales</Link></li>
                </ul>
            </section>
            
            <section className="footer__col">
                <h3 className="footer__title">Mes dernières réalisations</h3>
                <ul className="footer__list">
                  <li>Fresh Food</li>
                  <li>Restaurant Akira</li>
                  <li>Espace bien-être</li>
                  <li>SEO</li>
                  <li>Création d'une API</li>
                  <li>Maquette d'un site</li>
                </ul>
            </section>

        </div>
    </footer>
    );
}