const formPessoa = document.querySelector("#formPessoa");
const resultado = document.querySelector("#resultado");
const info = document.querySelector("#info");
const btnFinalizar = document.querySelector("#btnFinalizar");

let contador = 0;
let contadorHomens = 0;
let contadorMulheres = 0;

let somaSalarioHomens = 0;
let mulheresRendaMedia = 0;  

let homensAcima2000 = 0;
let mulheresAcima2000 = 0;

formPessoa.addEventListener("submit", (evt) => {
    evt.preventDefault();

    const dados = new FormData(formPessoa);

    const sexo = dados.get("sexo");
    const renda = Number(dados.get("renda"));

    if (sexo === "M") {
        contadorHomens++;
        somaSalarioHomens += renda;
        if (renda >= 2000) homensAcima2000++;

    } else {
        contadorMulheres++;
        if (renda >= 1000 && renda <= 3000) mulheresRendaMedia++;
        if (renda >= 2000) mulheresAcima2000++;
    }

    contador++;
    info.textContent = `Pessoa ${contador} registrada.`;
    formPessoa.reset();
});

btnFinalizar.addEventListener("click", () => {
    if (contador === 0) {
        resultado.innerHTML = "<p>Nenhuma pessoa registrada.</p>";
        return;
    }

    const mediaSalarioHomens = contadorHomens > 0
        ? (somaSalarioHomens / contadorHomens).toFixed(2)
        : 0;

    const totalAcima2000 = homensAcima2000 + mulheresAcima2000;
    const percentualHomensAcima2000 = ((homensAcima2000 / contador) * 100).toFixed(1);
    const percentualMulheresAcima2000 = ((mulheresAcima2000 / contador) * 100).toFixed(1);

    resultado.innerHTML = `
        <p>a. Total de pessoas: ${contador}</p>
        <p>b. Média salarial masculina: R$ ${mediaSalarioHomens}</p>
        <p>c. Mulheres com renda entre R$ 1000 e R$ 3000: ${mulheresRendaMedia}</p>
        <p>d. Homens com salário ≥ R$ 2000: ${percentualHomensAcima2000}% | Mulheres com salário ≥ R$ 2000: ${percentualMulheresAcima2000}%</p>
    `;

    formPessoa.querySelector("button[type='submit']").disabled = true;
    btnFinalizar.disabled = true;
    info.textContent = "Pesquisa encerrada.";
});