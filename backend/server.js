require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./config/db");
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "Karthi-Kart API is running",
    endpoints: ["/api/health", "/api/products", "/api/orders"],
  });
});

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "mysql2" });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
});

app.get("/api/products", async (req, res) => {
  try {
    const { category, search } = req.query;
    let sql = "SELECT * FROM products WHERE 1=1";
    const params = [];

    if (category) {
      sql += " AND category = ?";
      params.push(String(category));
    }
    if (search) {
      sql += " AND (name LIKE ? OR description LIKE ?)";
      const term = `%${String(search)}%`;
      params.push(term, term);
    }

    sql += " ORDER BY created_at DESC";
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/products", async (req, res) => {
  try {
    const { name, slug, description, price, stock, category, imageUrl } =
      req.body;
    const [result] = await pool.query(
      "INSERT INTO products (name, slug, description, price, stock, category, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [
        name,
        slug,
        description,
        Number(price),
        Number(stock || 0),
        category,
        imageUrl,
      ],
    );
    res
      .status(201)
      .json({
        id: result.insertId,
        name,
        slug,
        description,
        price,
        stock,
        category,
        imageUrl,
      });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put("/api/products/:id", async (req, res) => {
  try {
    const { name, description, price, stock, category, imageUrl } = req.body;
    await pool.query(
      "UPDATE products SET name = ?, description = ?, price = ?, stock = ?, category = ?, image_url = ? WHERE id = ?",
      [
        name,
        description || "",
        Number(price),
        Number(stock || 0),
        category || "General",
        imageUrl || "",
        req.params.id,
      ],
    );
    res.json({
      id: Number(req.params.id),
      name,
      description,
      price,
      stock,
      category,
      imageUrl,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/api/products/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM products WHERE id = ?", [req.params.id]);
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/orders", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM orders ORDER BY created_at DESC",
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Karthi-Kart MySQL2 API running on http://localhost:${PORT}`);
});
