/*

Entrar com um nome, idade e sexo de 20 pessoas. Imprimir:
a. Quantas pessoas tem idade inferior a 18;
b. Quantas pessoas acima de 65;
c. Total de pessoa cuja a idade esteja entre 18 e menor que 65
anos;
d. Quantas pessoas do sexo feminino e Masculino.

*/

const formPessoa = document.querySelector("#formPessoa");
const resultado = document.querySelector("#resultado");

let contador = 0;
let contadorHomens= 0;
let contadorMulheres = 0;
let menores = 0;
let adultos = 0;
let idosos = 0;

formPessoa.addEventListener("submit", (evt) => {
    evt.preventDefault();

    const dados = new FormData(formPessoa);

    const nome = dados.get("nome")
    const idade = Number(dados.get("idade"));
    const sexo = dados.get("sexo");

        if (idade < 18) {
            menores++;

        } else if(idade >= 18 && idade <= 60){
            adultos++;

        } else if(idade > 60){
            idosos++
        }

        if (sexo === "M") {
            contadorHomens++;
        } else if (sexo === "F") {
            contadorMulheres++;
        }
    
        contador++;
        formPessoa.reset();
        console.log(`Round ${contador} =
            Menores de 18: ${menores} | Adultos (18-64): ${adultos} | Idosos (65+): ${idosos}
            Homens: ${contadorHomens} | Mulheres: ${contadorMulheres}`);

        if(contador > 20){
            resultado.innerHTML = `
            <p>Menores de 18: ${menores}</p>
            <p>Adultos (18 a 64): ${adultos}</p>
            <p>Idosos (65+): ${idosos}</p>
            <p>Homens: ${contadorHomens}</p>
            <p>Mulheres: ${contadorMulheres}</p>
        `;
    }
    resultado.innerHTML += 'Concluído'

});