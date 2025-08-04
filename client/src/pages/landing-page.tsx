import Home from './home';
import About from './about';
import Skills from './skills';
import Projects from './projects';
import Education from './education';
import Blog from './blog';
import Contact from './contact';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Home />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Blog />
      <Contact />
    </div>
  );
};

export default LandingPage;
