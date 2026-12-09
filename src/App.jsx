import { lazy, Suspense, useCallback, useContext, useEffect, useMemo, useState, useTransition } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeContext } from './context/ThemeContext.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Card from './components/Card.jsx';
import Modal from './components/Modal.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import withLogger from './components/withLogger.jsx';
import Home from './pages/Home.jsx';
import { projects, statuses } from './data/projects.js';
import styles from './App.module.css';

// React.lazy + Suspense: these pages are only downloaded when the visitor opens them.
const About = lazy(() => import('./pages/About.jsx'));
const Gallery = lazy(() => import('./pages/Gallery.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Feedback = lazy(() => import('./pages/Feedback.jsx'));

const pageTitles = {
  '/': 'Home',
  '/about': 'About',
  '/projects': 'Projects',
  '/gallery': 'Gallery',
  '/contact': 'Contact',
  '/feedback': 'Feedback',
};

// Projects page: filter buttons, useTransition, useMemo, useCallback, and .map() over ProjectCard
const Projects = () => {
  const { mode } = useContext(ThemeContext);
  const [filter, setFilter] = useState('All');
  const [openProject, setOpenProject] = useState(null);
  const [isPending, startTransition] = useTransition();

  // filtering is a non-urgent update, so the buttons stay responsive
  const handleFilter = useCallback((status) => {
    startTransition(() => setFilter(status));
  }, []);

  const closeModal = useCallback(() => setOpenProject(null), []);

  const visibleProjects = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.status === filter)),
    [filter]
  );

  // CSS-in-JS style objects that depend on the theme
  const filterStyle = (status) => {
    const active = filter === status;
    return {
      background: active ? 'var(--btn-bg)' : 'transparent',
      color: active ? 'var(--btn-text)' : 'var(--text)',
      border: `2px solid ${mode === 'dark' ? 'var(--apc-gold)' : 'var(--apc-blue)'}`,
    };
  };

  return (
    <div className={styles.projects}>
      <h1 className="sr-only">My projects</h1>
      <div className={styles.filters} role="group" aria-label="Filter projects by status">
        {statuses.map((status) => (
          <button
            key={status}
            type="button"
            className={styles.filter}
            style={filterStyle(status)}
            aria-pressed={filter === status}
            onClick={() => handleFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      <div className={styles.list} style={{ opacity: isPending ? 0.6 : 1 }}>
        {visibleProjects.map(({ id, title, course, status, description, details, tools }) => (
          <ProjectCard
            key={id}
            title={title}
            course={course}
            status={status}
            description={description}
            mode={mode}
            onOpen={() => setOpenProject({ title, course, status, details, tools })}
          />
        ))}
      </div>

      {openProject ? (
        <Modal title={openProject.title} onClose={closeModal}>
          <p>
            <strong>{openProject.course}</strong> · {openProject.status}
          </p>
          <p>{openProject.details}</p>
          <p>
            <strong>Tools:</strong> {openProject.tools.join(', ')}
          </p>
        </Modal>
      ) : null}
    </div>
  );
};

const NotFound = () => (
  <Card size="sm" title="Oops">
    <h1>Page not found</h1>
    <p>
      That page does not exist. <Link to="/">Go back home</Link>.
    </p>
  </Card>
);

const ProjectsPage = withLogger(Projects, 'Projects');

const App = () => {
  const { pathname } = useLocation();

  // update the browser tab title on every route change
  useEffect(() => {
    document.title = `${pageTitles[pathname] || 'Not found'} | Isabel Pionan`;
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app">
      <div className="bg bg-sun" aria-hidden="true" />
      <div className="bg bg-moon" aria-hidden="true" />
      <Header />
      <main className="stage">
        <Suspense fallback={<p className="page-loading">Loading…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default App;
