const AgendamentoModel = require('../models/agendamentoModel');
class agendamentoController{

    agendarView(req,res){
        res.render('agendamento/agendar');
    }
    async agendar(req,res){
        const nome = req.body.nome;
        const telefone = req.body.telefone;
        const data = req.body.data
        const hora = req.body.hora
        const agendamento = new AgendamentoModel(nome, telefone, data, hora)

        const result = await agendamento.agendar();
        if(result){
            res.send({ok: true, msg: 'Agendamento Concluído com Sucesso!'});
        }
        else
            res.send({ok: false, msg: 'Não foi possível agendar!'});

    }
}
module.exports = agendamentoController;