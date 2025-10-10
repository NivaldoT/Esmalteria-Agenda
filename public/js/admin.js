document.addEventListener('DOMContentLoaded', function(){
    const dataSelect = document.getElementById('data');
    let data;
    console.log(data)
    let lista = document.querySelectorAll('.linha');

    dataSelect.addEventListener('change', function(){

        data = new Date(dataSelect.value+' 00:00:00').toDateString(); // PELO QUE ENTENDI ESSA FUNÇÃO SIMPLIFICA AÍ CONSEGUIU COMPARAR DIREITO
        let dataAgendada;
        for(let i=0; i<lista.length; i++){
            dataAgendada = new Date(lista[i].dataset.data).toDateString();
            //console.log(dataAgendada+'\n'+data, dataAgendada == data)
            if(dataAgendada != data)
                lista[i].style.display = 'none';
            else
                lista[i].style.display = 'table-row';
        }
    })
})