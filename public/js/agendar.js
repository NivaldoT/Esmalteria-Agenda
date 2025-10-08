document.addEventListener('DOMContentLoaded', function(){
    const btn = document.getElementById('agendar');
    const msgErro = document.getElementById('msgErro');

    const dataInput = document.getElementById('data');
    // console.log(dataInput.attributes)
    let hoje = new Date();
    console.log(hoje);
    let dia = hoje.getDate().toString();
    dia = dia.padStart(2,'0');
    let mes2 = (hoje.getMonth()+3).toString();
    mes2 = mes2.padStart(2,'0');
    let mes = (hoje.getMonth()+1).toString();
    mes = mes.padStart(2,'0');
    let ano = hoje.getFullYear().toString();

    let dataMaxima = ano+'-'+mes2+'-'+dia;
    let dataMinima = ano+'-'+mes+'-'+dia;

    dataInput.max = dataMaxima;
    dataInput.min = dataMinima;

    btn.addEventListener('click', function(){
        event.preventDefault();
        const nome = document.getElementById('nome');
        const telefone = document.getElementById('telefone');
        const data = document.getElementById('data');
        const hora = document.getElementById('hora');

        let vetVal = [];
        if(nome.value.length<12){vetVal.push(nome)}else{nome.style.borderColor = ''}
        if(telefone.value.length<9 || telefone.value.length>11 || isNaN(telefone.value)){vetVal.push(telefone)}else{telefone.style.borderColor = ''}
        if(!data.value || data.value > dataMaxima || data.value < dataMinima){vetVal.push(data)}else{data.style.borderColor = ''}

        
        if(!hora.value){vetVal.push(hora)}else{hora.style.borderColor = ''}

        if(vetVal.length>0){
            for(let i=0;i<vetVal.length;i++){
                vetVal[i].style.borderColor = 'red';
            }
            msgErro.hidden = false;
            msgErro.innerHTML = 'Favor preencher os campos corretamente!';
            msgErro.classList = 'alert alert-danger';
        }
        else{
            let obj = {
                nome: nome.value,
                telefone: telefone.value,
                data: data.value,
                hora: hora.value
            }
            fetch('/agendamento',{
                method: 'POST',
                headers: {
                    'Content-type': 'application/json'
                },
                body: JSON.stringify(obj)
                })
                .then(function(resposta) {//recebe a resposta como retorno do fetch
                    return resposta.json(); //converte o corpo da resposta para json (gera uma nova promise)
                })
                .then(function(corpo) {//recebe o corpo em formato de obj genérico
                    if(corpo.ok){
                        msgErro.classList = 'alert alert-success';
                        msgErro.innerHTML = corpo.msg;
                        msgErro.hidden = false;
                    }
                    nome.value='';
                    telefone.value ='';
                    data.value = '';
                    hora.value = '';
            })
        }
    })
})