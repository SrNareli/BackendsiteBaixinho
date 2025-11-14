const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const produtos = [
  {
    id: 1,
    nome: "iPhone 15 128GB",
    ofertas: [
      { loja: "LojaX", preco: 6499.0, freteBase: 39.0 },
      { loja: "LojaY", preco: 6599.0, freteBase: 0.0 },
      { loja: "LojaZ", preco: 6400.0, freteBase: 80.0 },
    ],
  },
  {
    id: 2,
    nome: "Samsung Galaxy S24",
    ofertas: [
      { loja: "LojaX", preco: 4499.0, freteBase: 39.0 },
      { loja: "LojaY", preco: 4400.0, freteBase: 59.0 },
    ],
  },
];

function estimarFrete(base, cep) {
  const regiao = cep ? cep.slice(0, 2) : "00";
  let adicional = 0;
  if (["01", "02", "03", "04"].includes(regiao)) adicional = 10;
  else if (["20", "21", "22"].includes(regiao)) adicional = 30;
  else adicional = 50;
  return base + adicional;
}

app.get("/search", (req, res) => {
  const q = (req.query.q || "").toString();
  const cep = (req.query.cep || "").toString();

  if (!q) return res.status(400).json({ erro: "Parâmetro q é obrigatório" });

  const resultados = produtos
    .filter((p) => p.nome.toLowerCase().includes(q.toLowerCase()))
    .map((p) => {
      const ofertas = p.ofertas.map((o) => {
        const frete = estimarFrete(o.freteBase, cep);
        const total = Number((o.preco + frete).toFixed(2));
        return { ...o, frete, total };
      });
      const melhor = ofertas.slice().sort((a, b) => a.total - b.total)[0];
      return { id: p.id, nome: p.nome, melhorOferta: melhor, ofertas };
    });

  res.json({ query: q, cep, resultados });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`🚀 API rodando em http://localhost:${port}`));
