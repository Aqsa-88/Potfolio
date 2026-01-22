import Navbar from './components/Navbar';
import Landing from './components/Landing';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ProjectShowcase from './components/ProjectShowcase';

function App() {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />

      <Landing id="home" />

      <About id="about" />

      {/* Skills Section Wrapper */}
      <section id="skills" className="min-h-screen py-20 px-4 flex items-center justify-center relative">
        <div className="max-w-7xl w-full">
          {/* Reusing existing Skills component but ensuring it takes full width if needed */}
          <Skills />
        </div>
      </section>

      {/* Projects Section Wrapper */}
      <section id="projects" className="min-h-screen py-20 px-4 flex flex-col items-center justify-center bg-neutral-900/10">
        <div className="max-w-7xl w-full">
          <h2 className="text-4xl font-bold text-center mb-12">Featured Projects</h2>
          <Projects />
        </div>
      </section>

      {/* New Mobile/Desktop Showcase Section */}
      <ProjectShowcase id="showcase" />

      <Contact id="contact" />

      <footer className="py-8 text-center text-neutral-600 text-sm bg-neutral-950">
        <p>© 2025 Aqsa Farooq. Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
}

export default App;
