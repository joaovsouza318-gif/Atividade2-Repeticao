const formPessoa = document.querySelector("#formPessoa");
const resultado = document.querySelector("#resultado");

let contador = 0;
let podemDoar = 0;
let naoPodemDoar = 0;

formPessoa.addEventListener("submit", (evt) => {
    evt.preventDefault();

    const dados = new FormData(formPessoa);

    const idade = Number(dados.get("idade"));
    const peso = Number(dados.get("peso"));

    contador++;

    if (idade >= 18 && idade <= 60 && peso > 50) {
        podemDoar++;

        resultado.innerHTML += `
            <p>Pessoa ${contador}: Poderá doar sangue.</p>
        `;
    } else {
        naoPodemDoar++;

        resultado.innerHTML += `
            <p>Pessoa ${contador}: Não poderá doar sangue.</p>
        `;
    }

    if (contador === 12) {
        resultado.innerHTML += `
            <hr>
            <p><strong>Total que podem doar:</strong> ${podemDoar}</p>
            <p><strong>Total que não podem doar:</strong> ${naoPodemDoar}</p>
        `;

        formPessoa.querySelector("button").disabled = true;
    }

    formPessoa.reset();
});