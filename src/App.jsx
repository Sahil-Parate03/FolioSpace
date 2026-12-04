
import { useEffect, useState } from 'react';
import './App.css';

import Signup from './components/Signup';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import CreatePortfolio from './components/CreatePortfolio';
import EditPortfolio from './components/EditPortfolio';
import PortfolioPreview from './components/PortfolioPreview';
import PublicPortfolio from './components/PublicPortfolio';
import supabase from './supabase';

function App() {
  const [page, setPage] = useState('home');
  const [user, setUser] = useState(null);
  const [editingPortfolio, setEditingPortfolio] = useState(null);
  const [previewPortfolio, setPreviewPortfolio] = useState(null);

  const publicSlug = window.location.pathname.split('/').filter(Boolean)[0];

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setUser(data.session.user);
        setPage('dashboard');
      }
    });

    const { data } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user || null);

      if (!session) {
        setEditingPortfolio(null);
        setPreviewPortfolio(null);
        setPage('home');
      }
    });

    return () => data.subscription.unsubscribe();
  }, []);

  const resetToDashboard = () => {
    setEditingPortfolio(null);
    setPreviewPortfolio(null);
    setPage('dashboard');
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) return console.error(error.message);

    setUser(null);
    resetToDashboard();
    setPage('home');
  };

  const openEdit = (portfolio) => {
    setEditingPortfolio(portfolio);
    setPage('edit');
  };

  const openPreview = (portfolio) => {
    setPreviewPortfolio(portfolio);
    setPage('preview');
  };

  if (publicSlug) return <PublicPortfolio slug={publicSlug} />;

  if (page === 'signup') {
    return (
      <Signup
        onSwitchToLogin={() => setPage('login')}
        onBackToHome={() => setPage('home')}
      />
    );
  }

  if (page === 'login') {
    return (
      <Login
        onLogin={(user) => {
          setUser(user);
          setPage('dashboard');
        }}
        onSwitchToSignup={() => setPage('signup')}
        onBackToHome={() => setPage('home')}
      />
    );
  }

  if (page === 'create' && user) {
    return (
      <CreatePortfolio
        user={user}
        onBack={resetToDashboard}
        onCreated={resetToDashboard}
      />
    );
  }

  if (page === 'edit' && user && editingPortfolio) {
    return (
      <EditPortfolio
        user={user}
        portfolio={editingPortfolio}
        onBack={resetToDashboard}
        onUpdated={resetToDashboard}
      />
    );
  }

  if (page === 'preview' && user && previewPortfolio) {
    return (
      <PortfolioPreview
        portfolio={previewPortfolio}
        onBack={resetToDashboard}
      />
    );
  }

  if (page === 'dashboard' && user) {
    return (
      <Dashboard
        user={user}
        onLogout={handleLogout}
        onCreatePortfolio={() => setPage('create')}
        onEditPortfolio={openEdit}
        onPreviewPortfolio={openPreview}
      />
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <a className="logo" href="/">✦ FolioSpace</a>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#templates">Templates</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <button className="nav-login" onClick={() => setPage('login')}>
            Login
          </button>
          <button className="nav-button" onClick={() => setPage('signup')}>
            Get Started ↗
          </button>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="announcement">✨ Your creativity deserves a space</div>
            <p className="eyebrow">BUILD · SHOWCASE · GROW</p>
            <h1>Your work deserves<br /><span>a better spotlight.</span></h1>
            <p className="hero-description">
              Create a beautiful portfolio, showcase your skills
              and share your work with the world.
            </p>

            <div className="hero-actions">
              <button className="primary-button" onClick={() => setPage('signup')}>
                Create your portfolio ↗
              </button>
              <a className="secondary-button" href="#templates">
                Explore templates
              </a>
            </div>

            <div className="hero-note">No coding required · Free to get started</div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <p className="eyebrow">WHY FOLIOSPACE</p>
            <h2>Everything you need to <span>stand out.</span></h2>
            <p>One simple platform. Endless possibilities.</p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon">✦</div>
              <h3>Easy to build</h3>
              <p>Create your portfolio without complicated coding.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">◈</div>
              <h3>Beautiful templates</h3>
              <p>Choose layouts that match your personality and style.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">↗</div>
              <h3>Share with everyone</h3>
              <p>Publish your portfolio and share your unique link.</p>
            </article>
          </div>
        </section>

        <section className="templates" id="templates">
          <p className="eyebrow">MADE FOR CREATORS</p>
          <h2>Your story. Your style.</h2>
          <p>Choose a template and make it yours.</p>

          <div className="template-preview">
            <div className="preview-top">
              <span>● ● ●</span>
              <span>Portfolio Preview</span>
            </div>
            <div className="preview-content">
              <span>HELLO, I'M A CREATOR</span>
              <h3>Make your mark<br />on the internet.</h3>
              <div className="preview-line"></div>
              <p>Skills · Projects · Experience</p>
            </div>
          </div>
        </section>
      </main>

      <footer id="about">
        <a className="logo" href="/">✦ FolioSpace</a>
        <p>A space for everyone to showcase their work.</p>
        <span>© 2026 FolioSpace. Built for creators.</span>
      </footer>
    </div>
  );
}

export default App;
