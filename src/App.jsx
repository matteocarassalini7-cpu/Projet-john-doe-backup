import { Routes, Route } from "react-router-dom";
import Nav from "./components/nav.jsx";
import Footer from "./components/footer.jsx";

import Home from "./pages/home.jsx";
import Services from "./pages/services.jsx";
import Contact from "./pages/contact.jsx";
import MentionsLegales from "./pages/mentionslegales.jsx";
import Portofolio from "./pages/portofolio.jsx";

export default function App() {
  return (
  <div className="App">
    <Nav/>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/services" element={<Services/>}/>
            <Route path="/portofolio" element={<Portofolio/>}/>
            <Route path="/contact" element={<Contact/>}/>
            <Route path="/mentions-legales" element={<MentionsLegales/>}/>
        </Routes>
      <Footer/>
    </div>
  );
}