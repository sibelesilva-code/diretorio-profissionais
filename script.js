const botao = document.getElementById("botaoconsultar");
const mensagem = document.getElementById("mensagem");
botao.addEventListener("click", consutarProfissionais);

async function consutarProfissionais() {

    const resposta  = await fetch(
        "https://jsonplaceholder.typicode.com/users/1"
    ); 

    if (!resposta.ok) {
        mensagem.textContent = "a consulta falhou"
        return
    } 

    const profissionais = await resposta.json();

   if (profissionais) {
    nome.textContent = profissionais.name;
    usuario.textContent = profissionais.username;
    email.textContent = profissionais.email;
    telefone.textContent = profissionais.phone;
    site.textContent = profissionais.website;
} else {
    mensagem.textContent = "Profissional não encontrado.";
    return;
}

}
