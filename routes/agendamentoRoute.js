const express = require('express');
const router = express.Router();
const AgendamentoController = require('../controllers/agendamentoController');

const agendamentoController = new AgendamentoController();
router.get('/', agendamentoController.agendarView);
router.post('/', agendamentoController.agendar);




module.exports = router;