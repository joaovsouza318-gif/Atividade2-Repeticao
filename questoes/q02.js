const formNumeros = document.querySelector("#formNum")
const divDivisores = document.querySelector("#div-divisores")

formNumeros.addEventListener('submit', (evt) => {
    evt.preventDefault()
    const dadosForm = new FormData(formNumeros)

    const num = parseInt(dadosForm.get('numeros'))
    let divisores = ''

    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            divisores += `${i} `
        }
    }

    divDivisores.innerHTML = `<p>Os divisores de ${num} são: ${divisores}</p>`
})