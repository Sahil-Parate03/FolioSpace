
import { useEffect, useState } from 'react';
import './Dashboard.css';
import supabase from '../supabase';

function Dashboard({ user, onLogout, onCreatePortfolio, onEditPortfolio, onPreviewPortfolio }) {
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState('');
  const [copyMessage, setCopyMessage] = useState('');

  const fetchPortfolios = async () => {
    const { data, error } = await supabase
      .from('portfolios')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) setError(error.message);
    else setPortfolios(data || []);

    setLoading(false);
  };

  useEffect(() => {
    fetchPortfolios();
  }, [user.id]);

  const publishedCount = portfolios.filter(p => p.is_published).length;
  const getUrl = portfolio => `${window.location.origin}/${portfolio.slug}`;

  const showCopied = id => {
    setCopyMessage(id);
    setTimeout(() => setCopyMessage(''), 2500);
  };

  const handleCopy = async portfolio => {
    if (!portfolio.is_published) {
      setError('Publish your portfolio before copying its link.');
      return;
    }

    try {
      await navigator.clipboard.writeText(getUrl(portfolio));
      showCopied(portfolio.id);
    } catch {
      setError('Unable to copy link. Please copy it manually.');
    }
  };

  const handleShare = async portfolio => {
    if (!portfolio.is_published) {
      setError('Publish your portfolio before sharing it.');
      return;
    }

    try {
      if (navigator.share) {
        await navigator.share({
          title: portfolio.title,
          text: 'Check out my portfolio on FolioSpace!',
          url: getUrl(portfolio)
        });
      } else {
        await navigator.clipboard.writeText(getUrl(portfolio));
        showCopied(portfolio.id);
      }
    } catch (err) {
      if (err.name !== 'AbortError') setError('Unable to share this portfolio.');
    }
  };

  const updatePortfolio = async (portfolio, changes) => {
    setActionLoading(portfolio.id);
    setError('');

    const { error } = await supabase
      .from('portfolios')
      .update(changes)
      .eq('id', portfolio.id)
      .eq('user_id', user.id);

    if (error) setError(error.message);
    else await fetchPortfolios();

    setActionLoading('');
  };

  const handlePublish = portfolio =>
    updatePortfolio(portfolio, { is_published: !portfolio.is_published });

  const handleDelete = async portfolio => {
    if (!window.confirm(`Delete "${portfolio.title}"?`)) return;

    setActionLoading(portfolio.id);
    setError('');

    const { error } = await supabase
      .from('portfolios')
      .delete()
      .eq('id', portfolio.id)
      .eq('user_id', user.id);

    if (error) setError(error.message);
    else await fetchPortfolios();

    setActionLoading('');
  };

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <a className="dashboard-logo" href="/">✦ FolioSpace</a>

        <p className="sidebar-label">WORKSPACE</p>
        <a className="sidebar-link active" href="#">◈ Overview</a>
        <a className="sidebar-link" href="#portfolios">▣ My Portfolios</a>
        <a className="sidebar-link" href="#settings">⚙ Settings</a>

        <div className="sidebar-bottom">
          <div className="user-avatar">
            {(user?.email?.[0] || 'U').toUpperCase()}
          </div>
          <div className="user-info">
            <strong>{user?.user_metadata?.full_name || 'Creator'}</strong>
            <span>{user?.email}</span>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="dashboard-breadcrumb">WORKSPACE / OVERVIEW</p>
            <h1>Dashboard</h1>
          </div>
          <button className="logout-button" onClick={onLogout}>Log out ↗</button>
        </header>

        <section className="welcome-section">
          <div>
            <p className="welcome-label">YOUR CREATIVE SPACE</p>
            <h2>
              Welcome back,{' '}
              <span>{user?.user_metadata?.full_name?.split(' ')[0] || 'Creator'}.</span>
            </h2>
            <p>Ready to create something amazing today?</p>
          </div>
          <div className="welcome-icon">✦</div>
        </section>

        <section className="dashboard-stats">
          <div className="stat-card">
            <span>Total Portfolios</span>
            <h3>{loading ? '...' : portfolios.length}</h3>
            <p>Your created portfolios</p>
          </div>

          <div className="stat-card">
            <span>Published</span>
            <h3>{loading ? '...' : publishedCount}</h3>
            <p>Your public portfolios</p>
          </div>

          <div className="stat-card">
            <span>Total Views</span>
            <h3>0</h3>
            <p>Visitor tracking coming soon</p>
          </div>
        </section>

        <section className="portfolio-section" id="portfolios">
          <div className="portfolio-heading">
            <div>
              <h2>My Portfolios</h2>
              <p>Manage and showcase your creative work.</p>
            </div>
            <button className="create-button" onClick={onCreatePortfolio}>
              + Create Portfolio
            </button>
          </div>

          {error && <p className="portfolio-error">{error}</p>}

          {loading ? (
            <div className="empty-portfolio">
              <p>Loading your portfolios...</p>
            </div>
          ) : portfolios.length === 0 ? (
            <div className="empty-portfolio">
              <div className="empty-icon">✦</div>
              <h3>Your creative journey starts here.</h3>
              <p>You haven't created a portfolio yet.</p>
              <button className="create-button" onClick={onCreatePortfolio}>
                Create your first portfolio ↗
              </button>
            </div>
          ) : (
            <div className="portfolio-list">
              {portfolios.map(portfolio => (
                <article className="portfolio-item" key={portfolio.id}>
                  <div className="portfolio-details">
                    <h3>{portfolio.title}</h3>
                    <p>{portfolio.professional_title}</p>
                    <span className={`portfolio-status ${portfolio.is_published ? 'published' : ''}`}>
                      {portfolio.is_published ? 'Published' : 'Draft'}
                    </span>
                  </div>

                  <div className="portfolio-actions">
                    <button className="portfolio-action preview-action" onClick={() => onPreviewPortfolio(portfolio)}>
                      ◉ Preview
                    </button>
                    <button className="portfolio-action edit-action" onClick={() => onEditPortfolio(portfolio)}>
                      ✎ Edit
                    </button>
                    <button
                      className="portfolio-action publish-action"
                      disabled={actionLoading === portfolio.id}
                      onClick={() => handlePublish(portfolio)}
                    >
                      {actionLoading === portfolio.id ? 'Please wait...' : portfolio.is_published ? '↗ Unpublish' : '↗ Publish'}
                    </button>
                    <button
                      className="portfolio-action copy-action"
                      disabled={!portfolio.is_published}
                      onClick={() => handleCopy(portfolio)}
                    >
                      {copyMessage === portfolio.id ? '✓ Copied!' : '🔗 Copy Link'}
                    </button>
                    <button
                      className="portfolio-action share-action"
                      disabled={!portfolio.is_published}
                      onClick={() => handleShare(portfolio)}
                    >
                      ↗ Share
                    </button>
                    <button
                      className="portfolio-action delete-action"
                      disabled={actionLoading === portfolio.id}
                      onClick={() => handleDelete(portfolio)}
                    >
                      ♲ Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
