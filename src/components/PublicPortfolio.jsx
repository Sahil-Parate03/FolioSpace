
import { useEffect, useState } from 'react';
import './PublicPortfolio.css';
import supabase from '../supabase';

function PublicPortfolio({ slug }) {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPortfolio = async () => {
      setLoading(true);
      setError('');

      const { data, error } = await supabase
        .from('portfolios')
        .select('title, professional_title, bio, skills, projects, template')
        .eq('slug', slug)
        .eq('is_published', true)
        .maybeSingle();

      if (error) setError('Something went wrong while loading this portfolio.');
      else if (!data) setError('This portfolio does not exist or is not published.');
      else setPortfolio(data);

      setLoading(false);
    };

    fetchPortfolio();
  }, [slug]);

  if (loading || error || !portfolio) {
    return (
      <div className="public-message">
        <h2>✦ FolioSpace</h2>
        <h1>{loading ? 'Loading portfolio...' : 'Portfolio unavailable'}</h1>
        {!loading && <p>{error || 'This portfolio could not be found.'}</p>}
        {!loading && <a href="/">Visit FolioSpace</a>}
      </div>
    );
  }

  const skills = portfolio.skills || [];
  const projects = portfolio.projects || [];
  const template = ['modern', 'minimal', 'creative'].includes(portfolio.template) ? portfolio.template : 'modern';

  return (
    <div className={`public-page public-${template}`}>
      <nav className="public-nav">
        <a href="/">✦ FolioSpace</a>
        <span>PORTFOLIO</span>
      </nav>

      <main className="public-container">
        <section className="public-hero">
          <p className="public-eyebrow">{template === 'creative' ? '✦ WELCOME TO MY WORLD' : "HELLO, I'M"}</p>
          <h1>{portfolio.title}</h1>
          <h2>{portfolio.professional_title}</h2>
          <p className="public-bio">{portfolio.bio || 'Welcome to my portfolio.'}</p>
          <a className="public-contact-button" href="#public-contact">Let's Connect ↗</a>
        </section>

        <section className="public-section">
          <p className="public-eyebrow">GET TO KNOW ME</p>
          <h2>About Me</h2>
          <p>{portfolio.bio || 'More about me coming soon.'}</p>
        </section>

        <section className="public-section">
          <p className="public-eyebrow">WHAT I DO</p>
          <h2>My Skills</h2>
          <div className="public-skills">
            {skills.length ? skills.map((skill, i) => <span key={i}>{skill}</span>) : <p>Skills coming soon.</p>}
          </div>
        </section>

        <section className="public-section">
          <p className="public-eyebrow">MY WORK</p>
          <h2>Featured Projects</h2>
          {projects.length ? (
            <div className="public-project-grid">
              {projects.map((project, i) => {
                let projectLink = '';

                try {
                  const url = new URL(project.link);
                  if (['http:', 'https:'].includes(url.protocol)) projectLink = url.href;
                } catch {}

                return (
                  <article className="public-project" key={i}>
                    <span className="public-project-number">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{project.title || 'Untitled Project'}</h3>
                    <p>{project.description || ''}</p>
                    {project.technologies?.length > 0 && (
                      <div className="public-project-technologies">
                        {project.technologies.map((tech, j) => <span key={j}>{tech}</span>)}
                      </div>
                    )}
                    {projectLink && (
                      <a className="public-project-link" href={projectLink} target="_blank" rel="noopener noreferrer">
                        View Project ↗
                      </a>
                    )}
                  </article>
                );
              })}
            </div>
          ) : <p>Projects coming soon.</p>}
        </section>

        <section className="public-section public-contact" id="public-contact">
          <p className="public-eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>Let's create something amazing.</h2>
          <p>Thanks for visiting my portfolio.</p>
        </section>
      </main>

      <footer className="public-footer">Made with ✦ FolioSpace</footer>
    </div>
  );
}

export default PublicPortfolio;
