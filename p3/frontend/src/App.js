import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [formData, setFormData] = useState({ name: '', price: '', quantity: '', category_id: '' });
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  const fetchCategories = async () => {
    const res = await axios.get('http://localhost:5000/categories');
    setCategories(res.data);
  };

  const fetchProducts = async () => {
    const res = await axios.get('http://localhost:5000/products');
    setProducts(res.data);
  };

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const { name, price, quantity, category_id } = formData;

    if (!name || !price || !quantity || !category_id) return alert("All fields are required!");
    if (isNaN(price) || isNaN(quantity) || price <= 0 || quantity < 0) return alert("Invalid values!");

    if (editingId) {
      await axios.put(`http://localhost:5000/products/${editingId}`, formData);
      setMessage("Product updated successfully!");
    } else {
      await axios.post('http://localhost:5000/products', formData);
      setMessage("Product added successfully!");
    }

    setFormData({ name: '', price: '', quantity: '', category_id: '' });
    setEditingId(null);
    fetchProducts();
  };

  const handleDelete = async id => {
    await axios.delete(`http://localhost:5000/products/${id}`);
    fetchProducts();
  };

  const handleEdit = (product) => {
    const category = categories.find(c => c.name === product.category);
    setFormData({
      name: product.name,
      price: product.price,
      quantity: product.quantity,
      category_id: category ? category.id : ''
    });
    setEditingId(product.id);
    setMessage('');
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Product Management System</h2>

      {/* Form */}
      <div className="card p-3 mb-4">
        <h5>{editingId ? "Update Product" : "Add New Product"}</h5>
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-2">
            <input type="text" name="name" className="form-control" placeholder="Product Name" value={formData.name} onChange={handleChange} />
          </div>
          <div className="form-group mb-2">
            <input type="number" name="price" className="form-control" placeholder="Price" value={formData.price} onChange={handleChange} />
          </div>
          <div className="form-group mb-2">
            <input type="number" name="quantity" className="form-control" placeholder="Quantity" value={formData.quantity} onChange={handleChange} />
          </div>
          <div className="form-group mb-2">
            <select name="category_id" className="form-control" value={formData.category_id} onChange={handleChange}>
              <option value="">Select Category</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <button className="btn btn-primary mt-2">{editingId ? "Update" : "Add Product"}</button>
          {message && <div className="alert alert-success mt-2">{message}</div>}
        </form>
      </div>

      {/* Table */}
      <div className="table-responsive">
        <h5>Product List</h5>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Category</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.price}</td>
                <td>{product.quantity}</td>
                <td>{product.category}</td>
                <td>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(product)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(product.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {products.length === 0 && <tr><td colSpan="5" className="text-center">No products found.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;