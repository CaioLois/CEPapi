const btnSearch = document.getElementById("buscar");
const btnClear = document.getElementById("limpar");
const inputCep = document.getElementById("cep");
const result = document.getElementById("resultado");

btnSearch.addEventListener("click", () => {

    const cep = inputCep.value;

    if (cep === "") {
        alert("Digite um CEP!");
        return;
    }

    const url = `https://viacep.com.br/ws/${cep}/json/`;

    fetch(url)
        .then(res => res.json())
        .then(dados => {

            if (dados.erro) {
                result.innerHTML = "CEP não encontrado! Tente novamente.";
                return;
            }

            result.innerHTML = `
                <p><strong>CEP:</strong> ${dados.cep}</p>
                <p><strong>Logradouro:</strong> ${dados.logradouro}</p>
                <p><strong>Bairro:</strong> ${dados.bairro}</p>
                <p><strong>Cidade:</strong> ${dados.localidade}</p>
                <p><strong>Estado:</strong> ${dados.uf}</p>
            `;
        })
        .catch(erro => {
            result.innerHTML = "Erro na requisição!";
            console.log(erro);
        });
});

btnClear.addEventListener("click", () => {
    inputCep.value = "";
    result.innerHTML = "";
});