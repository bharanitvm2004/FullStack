import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { createProject, updateProject, fetchProjects } from '../redux/projectSlice';

function ProjectForm() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const projects = useSelector((state) => state.projects.items);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: '',
    status: 'Open'
  });

  useEffect(() => {
    if (id) {
      const project = projects.find(p => p._id === id);
      if (project) {
        setFormData({
          title: project.title,
          description: project.description,
          budget: project.budget,
          status: project.status
        });
      } else {
        dispatch(fetchProjects());
      }
    }
  }, [id, projects, dispatch]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (id) {
      await dispatch(updateProject({ id, data: formData }));
    } else {
      await dispatch(createProject(formData));
    }
    
    navigate('/');
  };

  return (
    <div className="form-container">
      <h2>{id ? 'Edit Project' : 'Create New Project'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Description:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label>Budget ($):</label>
          <input
            type="number"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Status:</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {id ? 'Update' : 'Create'} Project
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/')}
            className="btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProjectForm;