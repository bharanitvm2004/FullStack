import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProjects } from '../redux/projectSlice';

function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const project = useSelector((state) => 
    state.projects.items.find(p => p._id === id)
  );

  useEffect(() => {
    if (!project) {
      dispatch(fetchProjects());
    }
  }, [project, dispatch]);

  if (!project) {
    return <div className="loading">Loading project details...</div>;
  }

  return (
    <div className="project-details">
      <button onClick={() => navigate('/')} className="btn-back">
        ← Back to Projects
      </button>
      
      <div className="details-card">
        <h1>{project.title}</h1>
        
        <div className="detail-row">
          <strong>Description:</strong>
          <p>{project.description}</p>
        </div>
        
        <div className="detail-row">
          <strong>Budget:</strong>
          <p>${project.budget}</p>
        </div>
        
        <div className="detail-row">
          <strong>Status:</strong>
          <span className={`status status-${project.status.toLowerCase().replace(' ', '-')}`}>
            {project.status}
          </span>
        </div>
        
        <div className="detail-row">
          <strong>Created:</strong>
          <p>{new Date(project.createdAt).toLocaleDateString()}</p>
        </div>
        
        <div className="detail-actions">
          <button 
            onClick={() => navigate(`/edit/${project._id}`)}
            className="btn-primary"
          >
            Edit Project
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;