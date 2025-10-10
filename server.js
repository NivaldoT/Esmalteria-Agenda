const express = require('express');
const expressEjsLayouts = require('express-ejs-layouts');
const routerHome = require("./routes/homeRoute");
const routerAdmin = require("./routes/adminRoute");
const routerAgendamento = require("./routes/agendamentoRoute");

// const routerUsuario = require("./routes/usuarioRoute");
const server = express();

require('dotenv').config()   // CONFIGURAÇÃO DOTENV
//console.log(process.env) // remove this after you've confirmed it is working


//configurações do EJS
server.set("view engine", 'ejs')

//Expor a pasta de estilização/script para o navegador
server.use(express.static('public'));

//Configuração arquivo de Layout
server.set('layout', './layout.ejs');
server.use(expressEjsLayouts);

//Configuração para as requisições POST (Submissão)
server.use(express.urlencoded({extended: true}));
//Configurar a possibilidade de fazer parse em uma string JSON
server.use(express.json());


server.use("/", routerHome);
server.use('/admin', routerAdmin);
server.use('/agendamento', routerAgendamento);

// server.use('/usuario',routerUsuario);

server.listen(5000, function() {
    console.log("servidor web em funcionamento na porta 5000!");
})
