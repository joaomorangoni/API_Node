import express from 'express';
import pkg from '@prisma/client';
import cors from 'cors';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const app = express();

app.use(express.json());
app.use(cors());

// Rota para atualizar um cadastro
app.put('/cadastro/:id', async (req, res) => {
  const { name, email, idade } = req.body; // Recebendo dados do front-end

  try {
    await prisma.usuario.update({
      where: { id: req.params.id },
      data: {
        name, // Alterar 'name' para 'nome' se necessário
        email,
        idade: idade || null, // A idade pode ser nula
      },
    });
    res.status(201).json({ message: "Usuário Atualizado" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao atualizar usuário" });
  }
});

// Rota para deletar um cadastro
app.delete('/cadastro/:id', async (req, res) => {
  try {
    await prisma.usuario.delete({
      where: { id: req.params.id },
    });
    res.status(201).json({ message: "Usuário Apagado" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao deletar usuário" });
  }
});

// Rota para criar um novo cadastro
app.post('/cadastro', async (req, res) => {
  const { name, email, idade } = req.body; // Recebendo dados do front-end

  try {
    await prisma.usuario.create({
      data: {
        name, // Alterar 'name' para 'nome' se necessário
        email,
        idade: idade || null, // Idade pode ser opcional
      },
    });
    res.status(201).json({ message: "Usuário Cadastrado", data: req.body });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao criar usuário" });
  }
});

// Rota para pegar todos os cadastros
app.get('/cadastro', async (req, res) => {
  try {
    const usuarios = await prisma.usuario.findMany();
    res.status(200).json(usuarios);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao buscar usuários" });
  }
});

// Iniciar o servidor
app.listen(3000, () => {
  console.log('SERVIDOR RODANDO NA PORTA 3000!');
});
