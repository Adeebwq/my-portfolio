import { useState } from "react"; // <-- Make sure this is here!
import Hero from "../components/sections/hero.jsx";
import About from "../components/sections/about.jsx";
import Desktop from "../components/sections/desktop.jsx";
import Navbar from "../components/Navbar.jsx";

const Home = () => {
    const [contactOpen, setContactOpen] = useState(false);

    return (
        <>
            <Navbar setContactOpen={setContactOpen} />
            <Hero />
            <About />
            <Desktop contactOpen={contactOpen} setContactOpen={setContactOpen} />
        </>
    );
};

export default Home;