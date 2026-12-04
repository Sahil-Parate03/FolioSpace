
import { useState } from 'react';
import './CreatePortfolio.css';
import supabase from '../supabase';

const templates = [
  { id: 'modern', name: 'Modern', description: 'Dark, elegant and professional', className: 'template-modern' },
  { id: 'minimal', name: 'Minimal', description: 'Clean, simple and elegant', className: 'template-minimal' },
  { id: 'creative', name: 'Creative', description: 'Bold colours and expressive design', className: 'template-creative' }
];

const emptyProject = {
  title: '',
  description: '',
  technologies: '',
  link: ''
};

function CreatePortfolio({ user, onBack, onCreated }) {
  const [title, setTitle] = useState('');
  const [professionalTitle, setProfessionalTitle] = useState('');
  const [bio, setBio] = useState('');
  const [skills, setSkills] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [projects, setProjects] = useState([]);
  const [projectForm, setProjectForm] = useState(emptyProject);
  const [editingIndex, setEditingIndex] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const updateProjectForm = (field, value) => {
    setProjectForm(prev => ({ ...prev, [field]: value }));
  };

  const resetProjectForm = () => {
    setProjectForm(emptyProject);
    setEditingIndex(null);
  };

  const handleProjectSubmit = (e) => {
    e.preventDefault();

    const project = {
      ...projectForm,
      technologies: projectForm.technologies
        .split(',')
        .map(item => item.trim())
        .filter(Boolean)
    };

    setProjects(prev =>
      editingIndex !== null
        ? prev.map((item, index) => index === editingIndex ? project : item)
        : [...prev, project]
    );

    resetProjectForm();
  };

  const editProject = (index) => {
    const project = projects[index];

    setProjectForm({
      ...project,
      technologies: (project.technologies || []).join(', ')
    });

    setEditingIndex(index);
  };

  const deleteProject = (index) => {
    setProjects(prev => prev.filter((_, i) => i !== index));

    if (editingIndex === index) resetProjectForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const slugBase = title.toLowerCase().trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const slug = `${slugBase}-${crypto.randomUUID().slice(0, 8)}`;

    try {
      const { data, error } = await supabase
        .from('portfolios')
        .insert({
          user_id: user.id,
          title,
          professional_title: professionalTitle,
          bio,
          skills: skills.split(',').map(skill => skill.trim()).filter(Boolean),
          projects,
          template: selectedTemplate,
          slug
        })
        .select()
        .single();

      if (error) throw error;
      onCreated(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="builder-page">
      <header className="builder-header">
        <button className="builder-back" onClick={onBack}>
          ← Back to Dashboard
        </button>
        <span>✦ FolioSpace</span>
      </header>

      <main className="builder-container">
        <p className="builder-eyebrow">LET'S GET STARTED</p>
        <h1>Create your <span>portfolio.</span></h1>
        <p className="builder-description">
          Tell the world about yourself and showcase your work.
        </p>

        <form className="builder-form" onSubmit={handleSubmit}>
          <div className="builder-field">
            <label>Choose Your Template *</label>
            <p className="template-selection-description">
              Select a design that represents your personality.
            </p>

            <div className="template-selection-grid">
              {templates.map(template => (
                <button
                  type="button"
                  key={template.id}
                  className={`template-choice ${selectedTemplate === template.id ? 'selected' : ''}`}
                  onClick={() => setSelectedTemplate(template.id)}
                  aria-pressed={selectedTemplate === template.id}
                >
                  <div className={`template-thumbnail ${template.className}`}>
                    <div className="thumbnail-top">
                      <span></span><span></span><span></span>
                    </div>
                    <div className="thumbnail-content">
                      <div className="thumbnail-line"></div>
                      <div className="thumbnail-heading"></div>
                      <div className="thumbnail-heading short"></div>
                      <div className="thumbnail-description"></div>
                      <div className="thumbnail-blocks">
                        <i></i><i></i><i></i>
                      </div>
                    </div>
                  </div>

                  <div className="template-choice-info">
                    <div>
                      <strong>{template.name}</strong>
                      <small>{template.description}</small>
                    </div>
                    <span className="template-check">
                      {selectedTemplate === template.id ? '✓' : ''}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="builder-field">
            <label>Portfolio Name *</label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Sahil's Portfolio"
              required
              maxLength={60}
            />
          </div>

          <div className="builder-field">
            <label>Professional Title *</label>
            <input
              value={professionalTitle}
              onChange={e => setProfessionalTitle(e.target.value)}
              placeholder="e.g. Frontend Developer"
              required
              maxLength={100}
            />
          </div>

          <div className="builder-field">
            <label>About You</label>
            <textarea
              value={bio}
              onChange={e => setBio(e.target.value)}
              placeholder="Write a short introduction about yourself..."
              rows={5}
              maxLength={1000}
            />
          </div>

          <div className="builder-field">
            <label>Skills</label>
            <input
              value={skills}
              onChange={e => setSkills(e.target.value)}
              placeholder="React, JavaScript, HTML, CSS"
            />
            <small>Separate each skill with a comma.</small>
          </div>

          <div className="builder-field">
            <label>My Projects</label>
            <small>Add projects you want to showcase in your portfolio.</small>

            {projects.map((project, index) => (
              <div className="project-editor-card" key={index}>
                <strong>{project.title}</strong>
                <p>{project.description}</p>
                <div className="project-editor-actions">
                  <button type="button" onClick={() => editProject(index)}>Edit</button>
                  <button type="button" onClick={() => deleteProject(index)}>Delete</button>
                </div>
              </div>
            ))}

            <div className="project-form">
              <input
                placeholder="Project name"
                value={projectForm.title}
                onChange={e => updateProjectForm('title', e.target.value)}
              />

              <textarea
                placeholder="Project description"
                rows={3}
                value={projectForm.description}
                onChange={e => updateProjectForm('description', e.target.value)}
              />

              <input
                placeholder="Technologies (React, Node.js, etc.)"
                value={projectForm.technologies}
                onChange={e => updateProjectForm('technologies', e.target.value)}
              />

              <input
                type="url"
                placeholder="Project link (optional)"
                value={projectForm.link}
                onChange={e => updateProjectForm('link', e.target.value)}
              />

              <button
                type="button"
                className="builder-submit"
                disabled={!projectForm.title.trim()}
                onClick={handleProjectSubmit}
              >
                {editingIndex !== null ? 'Update Project' : '+ Add Project'}
              </button>

              {editingIndex !== null && (
                <button type="button" className="builder-cancel" onClick={resetProjectForm}>
                  Cancel Edit
                </button>
              )}
            </div>
          </div>

          {message && <p className="builder-error">{message}</p>}

          <div className="builder-actions">
            <button type="button" className="builder-cancel" onClick={onBack}>
              Cancel
            </button>
            <button type="submit" className="builder-submit" disabled={loading}>
              {loading ? 'Saving...' : 'Save Portfolio →'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default CreatePortfolio;
