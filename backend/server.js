const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const items = [
  { id: 1, title: 'Clean Architecture', category: 'Libros' },
  { id: 2, title: 'TypeScript Handbook', category: 'Guías' },
  { id: 3, title: 'Redux Essentials', category: 'Estado' },
  { id: 4, title: 'Express Routing', category: 'Backend' }
];

// Endpoint GET con filtrado por querystring: /items?q=redux
app.get('/items', (req, res) => {
  const q = (req.query.q || '').toString().trim().toLowerCase();

  if (!q) {
    return res.json(items);
  }

  const filtered = items.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
  );

  res.json(filtered);
});

app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PORT}`);
});
