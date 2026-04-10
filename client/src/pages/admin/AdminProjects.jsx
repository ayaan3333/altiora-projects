import React, { useState, useEffect } from 'react';
import { projectService } from '../../api';
import Loader from '../../components/ui/Loader';
import Button from '../../components/ui/Button';
import { Trash2, Edit, Plus, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '', client: '', location: '', sector: '', description: '', status: 'Planned'
  });
  const [imagesList, setImagesList] = useState(null);

  const fetchProjects = async () => {
    try {
      const { data } = await projectService.getAll();
      setProjects(data);
    } catch (error) {
       alert('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  
  const handleFileChange = (e) => setImagesList(e.target.files);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    if (imagesList) {
      for (let i = 0; i < imagesList.length; i++) {
        data.append('imagesList', imagesList[i]);
      }
    }

    try {
      if (isEditing) {
        await projectService.update(currentId, data);
        alert('Project updated successfully');
      } else {
        await projectService.create(data);
        alert('Project created successfully');
      }
      setIsModalOpen(false);
      fetchProjects();
      resetForm();
    } catch (error) {
      alert('Error saving project');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await projectService.delete(id);
        fetchProjects();
      } catch (error) {
        alert('Failed to delete project');
      }
    }
  };

  const resetForm = () => {
     setFormData({ name: '', client: '', location: '', sector: '', description: '', status: 'Planned' });
     setImagesList(null);
     setIsEditing(false);
     setCurrentId(null);
  };

  const openEditModal = (project) => {
     setFormData({
         name: project.name, client: project.client, location: project.location, 
         sector: project.sector, description: project.description, status: project.status
     });
     setCurrentId(project.id);
     setIsEditing(true);
     setIsModalOpen(true);
  };

  return (
    <div className="container-custom py-8">
      <div className="flex justify-between items-center mb-8 border-b pb-4">
        <h1 className="text-2xl font-bold text-altiora-dark">Manage Projects</h1>
        <Button onClick={() => { resetForm(); setIsModalOpen(true); }} className="flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Project
        </Button>
      </div>

      {loading ? <Loader /> : (
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b text-sm text-gray-600">
                <th className="p-4 font-semibold">Name</th>
                <th className="p-4 font-semibold">Client</th>
                <th className="p-4 font-semibold">Sector</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map(project => (
                <tr key={project.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 font-medium text-altiora-dark">{project.name}</td>
                  <td className="p-4 text-sm text-gray-600">{project.client}</td>
                  <td className="p-4 text-sm text-gray-600">{project.sector}</td>
                  <td className="p-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${project.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                          {project.status}
                      </span>
                  </td>
                  <td className="p-4 text-right flex justify-end gap-3">
                    <Link to={`/projects/${project.id}`} target="_blank" className="text-gray-500 hover:text-altiora-cobalt">
                      <ExternalLink className="w-5 h-5" />
                    </Link>
                    <button onClick={() => openEditModal(project)} className="text-blue-500 hover:text-blue-700">
                      <Edit className="w-5 h-5" />
                    </button>
                    <button onClick={() => handleDelete(project.id)} className="text-red-500 hover:text-red-700">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
              {projects.length === 0 && (
                  <tr><td colSpan="5" className="p-8 text-center text-gray-500">No projects found. Create one!</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal for Create/Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] px-4">
          <div className="bg-white p-8 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6">{isEditing ? 'Edit Project' : 'New Project'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="block text-sm font-medium mb-1">Project Name</label>
                   <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border p-2 rounded" />
                 </div>
                 <div>
                   <label className="block text-sm font-medium mb-1">Client Name</label>
                   <input required type="text" name="client" value={formData.client} onChange={handleChange} className="w-full border p-2 rounded" />
                 </div>
               </div>
               
               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="block text-sm font-medium mb-1">Location</label>
                   <input required type="text" name="location" value={formData.location} onChange={handleChange} className="w-full border p-2 rounded" />
                 </div>
                 <div>
                   <label className="block text-sm font-medium mb-1">Sector</label>
                   <input required type="text" name="sector" value={formData.sector} onChange={handleChange} className="w-full border p-2 rounded" placeholder="e.g. Electrical, Civil" />
                 </div>
               </div>

               <div>
                 <label className="block text-sm font-medium mb-1">Description</label>
                 <textarea required name="description" value={formData.description} onChange={handleChange} rows="3" className="w-full border p-2 rounded"></textarea>
               </div>

               <div className="grid grid-cols-2 gap-4 border-t pt-4 mt-4">
                 <div>
                   <label className="block text-sm font-medium mb-1">Status</label>
                   <select name="status" value={formData.status} onChange={handleChange} className="w-full border p-2 rounded">
                     <option value="Planned">Planned</option>
                     <option value="Ongoing">Ongoing</option>
                     <option value="Completed">Completed</option>
                   </select>
                 </div>
                 <div>
                   <label className="block text-sm font-medium mb-1">Upload Images (Max 5)</label>
                   <input type="file" multiple accept="image/*" onChange={handleFileChange} className="w-full border p-2 rounded text-sm file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                   {isEditing && <p className="text-xs text-gray-500 mt-1">Uploading new images will append to existing.</p>}
                 </div>
               </div>

               <div className="flex justify-end gap-4 mt-6">
                 <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                 <Button type="submit">{isEditing ? 'Save Changes' : 'Create Project'}</Button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProjects;
