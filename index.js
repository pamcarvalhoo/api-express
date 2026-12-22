const express = require('express');
const app = express();
app.use(express.json());

const port = 3000;

const users = [
  { id: 1, nome: 'Pam', email: 'pam@example.com' },
  { id: 2, nome: 'Aiden', email: 'aiden@example.com' },
  { id: 3, nome: 'Lucie', email: 'lucie@example.com' }
];

app.get('/users', (req, res) => {
  res.json(users);
});

app.get('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: 'User não encontrado' });
  }
  res.json(user);
});


app.post('/users', (req, res) => {
  const { nome, email } = req.body;

  const novoUser = {
    id: users.length + 1,
    nome,
    email
  };

  users.push(novoUser);

  res.status(201).json(novoUser);
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
