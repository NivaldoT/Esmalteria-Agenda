document.addEventListener('DOMContentLoaded', function(){
    const data = document.getElementById('data');

    let lista = document.querySelectorAll('.linha');
    console.log(lista[0].dataset.data)

    data.addEventListener('change', function(){

        for(let i=0; i<lista.length; i++){
            if(lista[i].dataset.data != data.value)
                lista[i].style.display = 'none';
        }
    })

    // if(lista[i].data == data.value){
})