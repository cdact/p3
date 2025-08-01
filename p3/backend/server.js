const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Update with your actual MySQL credentials
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Parth@001',
  database: 'product_exam'
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected!");
});

// Get all products with category name
app.get('/products', (req, res) => {
  const query = `SELECT products.id, products.name, products.price, products.quantity, categories.name AS category 
                 FROM products JOIN categories ON products.category_id = categories.id`;
  db.query(query, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Get all categories
app.get('/categories', (req, res) => {
  db.query("SELECT * FROM categories", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Add a new product
app.post('/products', (req, res) => {
  const { name, price, quantity, category_id } = req.body;
  const query = "INSERT INTO products (name, price, quantity, category_id) VALUES (?, ?, ?, ?)";
  db.query(query, [name, price, quantity, category_id], (err) => {
    if (err) return res.status(500).send(err);
    res.status(201).send("Product added successfully!");
  });
});

// Update a product
app.put('/products/:id', (req, res) => {
  const { id } = req.params;
  const { name, price, quantity, category_id } = req.body;
  const query = `UPDATE products SET name = ?, price = ?, quantity = ?, category_id = ? WHERE id = ?`;
  db.query(query, [name, price, quantity, category_id, id], (err) => {
    if (err) return res.status(500).send(err);
    res.send("Product updated successfully!");
  });
});

// Delete a product
app.delete('/products/:id', (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM products WHERE id = ?";
  db.query(query, [id], (err) => {
    if (err) return res.status(500).send(err);
    res.send("Product deleted successfully!");
  });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
