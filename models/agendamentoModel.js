const Database = require('../utils/database');
class agendamentoModel{
    #nome;
    #telefone;
    #data;
    #hora;

    get nome(){return this.#nome}set nome(value){this.#nome = value}
    get telefone(){return this.#telefone}set telefone(value){this.#telefone = value}
    get data(){return this.#data}set data(value){this.#data = value}
    get hora(){return this.#hora}set hora(value){this.#hora = value}

    constructor(nome, telefone, data, hora){
        this.#nome = nome;
        this.#telefone = telefone;
        this.#data = data;
        this.#hora = hora;
    }

    async agendar(){
        const sql = 'insert into tb_agendamento(ag_nome, ag_telefone, ag_data, ag_hora) values(?,?,?,?)';
        const valores = [this.#nome, this.#telefone, this.#data, this.#hora];
        const banco = new Database();

        const result = await banco.ExecutaComandoNonQuery(sql,valores);
        return result;
    }
    async listar(){
        const sql = 'select * from tb_agendamento';
        const banco = new Database();
        let rows = await banco.ExecutaComando(sql);

        let lista = [];
        let data;
        for(let i=0; i<rows.length; i++){
            lista.push(new agendamentoModel(rows[i]['ag_nome'], rows[i]['ag_telefone'], rows[i]['ag_data'], rows[i]['ag_hora']));
        }
        return lista;
    }
}

module.exports = agendamentoModel;