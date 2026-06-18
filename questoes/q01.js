const divResulado = document.querySelector("#resultado")
    var contador = 0

    for(i = 1; i <= 1000; i++){
        if(i % 7 === 0){
            contador++
        }
    }
    divResulado.innerHTML = `<p>Existem ${contador} números entre 1 e 1000 que são múltiplos de 7.</p>`