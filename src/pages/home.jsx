import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [github, setGithub] = useState(null);
    useEffect(() => {
      fetch ("https://api.github.com/users/github-john-doe")
       .then((res) => res.json())
       .then((data) => setGithub(data))
       .catch(() => setGithub (null));
    }, []);
    function openModal(){
        setIsModalOpen(true);
    }
    function closeModal() {
        setIsModalOpen (false);
    }
    const avatarSrc = github?.avatar_url || "/images/john-doe-about.jpg";
    const profileUrl = github?.html_url || "https://github.com/github-john-doe";
    const name = github?.name || "John Doe";
    const location = github?.location || "";
    const bio =
    github?.bio ||
    "As we all know, John Doe's identity is unknown. I just wanted to contribute without being known.";
    const repos = github?.public_repos ?? 0;
    const followers = github?.followers ?? 0;
    const following = github?.following ?? 0;
    return (
    <>
    <main>
       <section className="hero">
        <img className="hero__img" src="/images/hero-bg.jpg" alt=""/>

        <div className="container hero__content">
            <h1 className="hero__title">Bonjour, je suis John Doe</h1>
            <h2 className="hero__subtitle">Developpeur web full stack</h2>
            <button type="button" className="btn btn-danger" onClick={openModal}>
                En savoir plus
            </button>
        </div>
       </section>
       {isModalOpen && (
         <div className="myModalOverlay" role="dialog" aria-modal="true" aria-labelledby="modalTitle" onClick={closeModal}>
         <article className="myModalBox" role="document" onClick={(e) => e.stopPropagation()}>

         <header className="myModalHeader">
         <h3 className="myModalTitle" id="modalTitle">Mon profil GitHub</h3>
         <button type="button" className="myModalClose" onClick={closeModal} aria-label="Fermer">
           ×
         </button>
        </header>

        <section className="myModalBody">
          <figure className="myModalMedia">
            <img className="myModalImg" src={avatarSrc} alt="Avatar" />
          </figure>

          <ul className="myModalInfos">
            <li className="myModalRow">
              <i className="bi bi-person-fill" aria-hidden="true">{" "}</i>
              <a className="myModalLink" href={profileUrl} target="_blank" rel="noreferrer" >
                {name}
              </a>
            </li>

            <hr className="myModalHr" />

            <li className="myModalRow">
              <i className="bi bi-geo-alt" aria-hidden="true"></i>
              <span>{location}</span>
            </li>

            <hr className="myModalHr" />

            <li className="myModalRow">
              <i className="bi bi-chat-left-text" aria-hidden="true">{" "}</i>
              <span>{bio}</span>
            </li>

            <hr className="myModalHr" />

            <li className="myModalRow">
              <i className="bi bi-box" aria-hidden="true">{" "}</i>
              <span>Repositories : {repos}</span>
            </li>

            <hr className="myModalHr" />

            <li className="myModalRow">
              <i className="bi bi-people" aria-hidden="true">{" "}</i>
              <span>Followers : {followers}</span>
            </li>

            <hr className="myModalHr"/>

            <li className="myModalRow">
              <i className="bi bi-person-plus" aria-hidden="true">{" "}</i>
              <span>Following : {following}</span>
            </li>
          </ul>
        </section>

        <footer className="myModalFooter">
          <button type="button" className="btn btn-light" onClick={closeModal}>
            Fermer
          </button>
        </footer>

        </article>
    </div>
  )}
       <section className="about-skills">
        <div className="container about--skills__content">
          <article className="about">
              <h2 className="section__title">A propos</h2>
              <figure className="about__media">
                <img className="about__img" src="/images/john-doe-about.jpg" alt="Photo de John Doe"/>
              </figure>
                <p>
                   Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae
                   sapienut libero venantis faucibus. Opito, necessitatibus consectetur tempore
                   perferendis nostrum.
                </p>
                <p>
                   Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae
                   sapienut libero venantis faucibus. Opito, necessitatibus consectetur tempore
                   perferendis nostrum.
                </p>
                <p>
                   Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae
                   sapienut libero venantis faucibus. Opito, necessitatibus consectetur tempore
                   perferendis nostrum.
                </p>
          </article>
       
          <section className="skills">
            <h2 className="section__title">Mes compétences</h2>

            <ul className="skills__list">
                <li className="skill skill--html">
                    <div className="skill__row">
                        <span>HTML5</span>
                        <span>90%</span>
                    </div>
                    <div className="skill__bar">
                        <span className="skill__progress" style={{width:"90%"}}></span>
                    </div>
                </li>
                
                <li className="skill skill--css">
                    <div className="skill__row">
                        <span>CSS3</span>
                        <span>80%</span>
                    </div>
                    <div className="skill__bar">
                        <span className="skill__progress" style={{width:"80%"}}></span>
                    </div>
                </li>

                <li className="skill skill--js">
                    <div className="skill__row">
                        <span>JAVASCRIPT</span>
                        <span>70%</span>
                    </div>
                    <div className="skill__bar">
                        <span className="skill__progress" style={{width:"70%"}}></span>
                    </div>
                </li>
                <li className="skill skill--php">
                    <div className="skill__row">
                        <span>PHP</span>
                        <span>60%</span>
                    </div>
                    <div className="skill__bar">
                        <span className="skill__progress" style={{width:"60%"}}></span>
                    </div>
                </li>

                <li className="skill skill--react">
                    <div className="skill__row">
                        <span>REACT</span>
                        <span>50%</span>
                    </div>
                    <div className="skill__bar">
                        <span className="skill__progress" style={{width:"50%"}}></span>
                    </div>
                </li>
            </ul>
          </section>
          
        </div>
       </section>
    </main>
    </>
    )
}