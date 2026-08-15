async function imagens() {

    try {
        const response = await fetch("/request/imagens");
        if (!response.ok) {
            throw new Error("Erro de busca de imagens");
        }
        const result = await response.json();
        result.forEach(imagem => {
            console.log(imagem.nome)
            const img = document.createElement("img");
            img.src = '/imagens/' + imagem.nome;
            document.body.appendChild(img);
        });
    }
    catch(error) {
        console.error(error);
    }
}   

const formulario = document.querySelector("#campo-inserir");
const arquivo = document.querySelector("#campo-imagem");
formulario.addEventListener("submit", async function(event) {
    event.preventDefault();
    const imagem = arquivo.files[0];
    if (!imagem) {
        alert("Adicione uma imagem!");
        return;
    }
    const dados = new FormData();
    dados.append("imagem", imagem)
    try {
        const resposta = await fetch("/request/upload", {method: "POST", body: dados})
        if (resposta.ok) {
            const texto = await resposta.text();
            console.log("Sucesso!" + texto);
        }
        else {
            console.log("Erro!");
        }
    }
    catch(error) {
        console.log(error);
    }
    location.reload();
});