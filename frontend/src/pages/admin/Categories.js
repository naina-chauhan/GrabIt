import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import './Admin.css';

const Categories = () => {
  const { userInfo } = useSelector(state => state.auth);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get('/api/categories');
      setCategories(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;
    
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.delete(`/api/categories/${id}`, config);
      toast.success('Category deleted successfully');
      fetchCategories();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete category');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast.error('Category name is required');
      return;
    }

    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      
      if (editMode) {
        await axios.put(`/api/categories/${editingId}`, formData, config);
        toast.success('Category updated successfully');
      } else {
        await axios.post('/api/categories', formData, config);
        toast.success('Category created successfully');
      }
      
      setFormData({ name: '', description: '' });
      setShowForm(false);
      setEditMode(false);
      setEditingId(null);
      fetchCategories();
    } catch (error) {
      toast.error(error.response?.data?.message || `Failed to ${editMode ? 'update' : 'create'} category`);
    }
  };

  const handleEdit = (category) => {
    setEditMode(true);
    setEditingId(category._id);
    setFormData({
      name: category.name,
      description: category.description || ''
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setFormData({ name: '', description: '' });
    setShowForm(false);
    setEditMode(false);
    setEditingId(null);
  };

  if (loading) return <div className="admin-page">Loading...</div>;

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Manage Categories</h1>
      </div>

      <div className="admin-nav">
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/products">Products</Link>
        <Link to="/admin/categories" className="active">Categories</Link>
        <Link to="/admin/orders">Orders</Link>
        <Link to="/admin/users">Users</Link>
      </div>

      <div className="admin-table">
        <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0 }}>
            {editMode ? 'Edit Category' : 'All Categories'} ({categories.length})
          </h2>
          <button className="btn-primary" onClick={() => editMode ? handleCancelEdit() : setShowForm(!showForm)}>
            {showForm ? 'Cancel' : '+ Add Category'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ padding: '1rem', borderBottom: '1px solid #e9ecef', background: editMode ? '#fff3cd' : '#f8f9fa' }}>
            {editMode && (
              <div style={{ marginBottom: '1rem', padding: '0.5rem', background: '#ffc107', color: '#000', borderRadius: '4px', fontWeight: '600' }}>
                ✏️ Editing Category
              </div>
            )}
            <div style={{ display: 'grid', gap: '1rem', maxWidth: '500px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                  Category Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Electronics"
                  style={{ width: '100%', padding: '0.6rem', border: '1px solid #ddd', borderRadius: '4px' }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                  Description (Optional)
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Category description..."
                  rows="3"
                  style={{ width: '100%', padding: '0.6rem', border: '1px solid #ddd', borderRadius: '4px' }}
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn-primary" style={{ width: 'fit-content' }}>
                  {editMode ? 'Update Category' : 'Create Category'}
                </button>
                {editMode && (
                  <button type="button" onClick={handleCancelEdit} className="btn-primary" style={{ width: 'fit-content', background: '#6c757d' }}>
                    Cancel Edit
                  </button>
                )}
              </div>
            </div>
          </form>
        )}
        
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Slug</th>
              <th>Products</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map(category => (
              <tr key={category._id}>
                <td>{category.name}</td>
                <td>{category.slug}</td>
                <td>{category.productCount || 0}</td>
                <td>
                  <div className="btn-group">
                    <button 
                      className="btn-sm btn-edit"
                      onClick={() => handleEdit(category)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn-sm btn-delete"
                      onClick={() => handleDelete(category._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Categories;
