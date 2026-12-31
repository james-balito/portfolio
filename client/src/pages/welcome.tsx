import About from "../components/ui/about";
import NavBar from "../components/ui/nav-bar";
import WorkExperience from "../components/ui/work-experience";
import Contact from "../components/ui/contact";
import Projects from "../components/ui/project";
import Home from "../components/ui/home";
import Certifications from "../components/ui/certifications";
import TechStackCarousel from "../components/ui/techstack-carousel";
import Footer from "../components/ui/footer";
import BackToTop from "../components/ui/back-to-top";

export default function Body() {
  return (
    <>
      <div className="mx-5 md:mx-10 xl:mx-60">
        <NavBar />
        <Home />
        <TechStackCarousel />
        <About />
        <Certifications />
        <WorkExperience />
        <Projects />
        <Contact />
      </div>
      <Footer />
      <BackToTop />
    </>
  );
}
