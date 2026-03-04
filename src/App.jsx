import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Feedback from './components/Feedback';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectsPage from './routes/ProjectsPage';

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Feedback />
      <Contact />
    </>
  );
}

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
