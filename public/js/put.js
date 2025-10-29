function buscarDados() {
    var id = document.getElementById('identificador').value

    fetch(`http://localhost:3000/pessoas`, {
        method: 'GET'
    })
    .then(response => response.json())
    .then(dados => {
        var pessoaEncontrada = dados.find(pessoa => pessoa.id == id)

        if(pessoaEncontrada) {
            document.getElementById('nomeAtualizar').value = pessoaEncontrada.nome
            document.getElementById('idadeAtualizar').value = pessoaEncontrada.idade
            document.getElementById('telefoneAtualizar').value = pessoaEncontrada.telefone
            document.getElementById('identificador').value = pessoaEncontrada.id
        } else {
            alert('Pessoa não encontrada!');
        }
    })
}

function atualizarDados() {
    var id = document.getElementById('identificador').value
    var nome = document.getElementById('nomeAtualizar').value
    var idade = document.getElementById('idadeAtualizar').value
    var telefone = document.getElementById('telefoneAtualizar').value

    fetch(`http://localhost:3000/pessoas/${id}`,{
        method: 'PUT',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify({nome: nome, idade: idade, telefone: telefone})
    })
    .then(response => response.json())
}