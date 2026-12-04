import './PortfolioPreview.css';
function PortfolioPreview({ portfolio, onBack }) {
  if (!portfolio) return null;

  return (
    <div className="preview-page">
      <nav className="preview-nav">
        <h2>✦ FolioSpace</h2>
        <button onClick={onBack}>← Back to Dashboard</button>
      </nav>

      <main className="preview-content">
        <section className="preview-hero">
          <p className="preview-label">PORTFOLIO</p>
          <h1>{portfolio.title}</h1>
          <h2>{portfolio.professional_title}</h2>
          <p>{portfolio.bio || 'Your introduction will appear here.'}</p>
        </section>

        <section className="preview-section">
          <h2>About Me</h2>
          <p>{portfolio.bio || 'Add your bio to introduce yourself.'}</p>
        </section>

        <section className="preview-section">
          <h2>My Skills</h2>
          <div className="preview-skills">
            {portfolio.skills?.length ? (
              portfolio.skills.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))
            ) : (
              <p>No skills added yet.</p>
            )}
          </div>
        </section>

        <section className="preview-section">
          <h2>My Projects</h2>
          {portfolio.projects?.length ? (
            portfolio.projects.map((project, index) => (
              <div className="preview-project" key={index}>
                <h3>{project.title || 'Untitled Project'}</h3>
                <p>{project.description || ''}</p>
              </div>
            ))
          ) : (
            <p>Projects will appear here when added.</p>
          )}
        </section>

        <footer className="preview-footer">
          Made with ✦ FolioSpace
        </footer>
      </main>
    </div>
  );
}

export default PortfolioPreview;
