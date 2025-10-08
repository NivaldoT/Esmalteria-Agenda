const agendamentoModel = require('../models/agendamentoModel');
class adminController{
    
    async adminView(req,res){

        let agendamento = new agendamentoModel();
        let lista = await agendamento.listar()
        res.render('admin/admin',{lista:lista});
    }   
}

module.exports = adminController;