fetch('http://localhost:3000/pessoas')
    .then(resposta => resposta.json())
    .then(dados => {
        const tabelaCorpo = document.getElementById('tabela-corpo')
        tabelaCorpo.innerHTML = dados.map(pessoa => `
<tr>
<td>${pessoa.id}</td>
<td>${pessoa.nome}</td>
<td>${pessoa.idade}</td>
<td>${pessoa.telefone}</td>
</tr>
        `).join('')
    })