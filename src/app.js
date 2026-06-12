const path = require('path');
const express = require('express');
const pageRoutes = require('./routes/pageRoutes');

const app = express();

// Configuracao do EJS como mecanismo de views.
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Arquivos estaticos: CSS, JavaScript e imagens.
app.use(express.static(path.join(__dirname, 'public')));

// Leitura de formularios enviados pelas views EJS.
app.use(express.urlencoded({ extended: false }));

// Rotas da aplicacao.
app.use('/', pageRoutes);

// Tratamento simples para rotas nao encontradas.
app.use((req, res) => {
  res.status(404).render('pages/not-found', {
    pageTitle: 'Pagina nao encontrada | Nossa Historia'
  });
});

module.exports = app;
