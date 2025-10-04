import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchProjects, deleteProject } from '../redux/projectSlice';

function ProjectList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: projects, status } = useSelector((state) => state.projects);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      dispatch(deleteProject(id));
    }
  };

  if (status === 'loading') {
    return <div className="loading">Loading projects...</div>;
  }

  return (
    <div className="project-list">
      <div className="header">
        <h1>Freelancing Projects</h1>
        <button onClick={() => navigate('/create')} className="btn-primary">
          Add New Project
        </button>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project._id} className="project-card">
            <h3>{project.title}</h3>
            <p className="description">{project.description}</p>
            <div className="project-info">
              <span className="budget">Budget: ${project.budget}</span>
              <span className={`status status-${project.status.toLowerCase().replace(' ', '-')}`}>
                {project.status}
              </span>
            </div>
            <div className="project-actions">
              <button 
                onClick={() => navigate(`/project/${project._id}`)}
                className="btn-secondary"
              >
                View
              </button>
              <button 
                onClick={() => navigate(`/edit/${project._id}`)}
                className="btn-secondary"
              >
                Edit
              </button>
              <button 
                onClick={() => handleDelete(project._id)}
                className="btn-danger"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="empty-state">
          <p>No projects yet. Create your first project!</p>
        </div>
      )}
    </div>
  );
}

export default ProjectList;