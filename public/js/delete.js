function deletarDados() {
    var id = document.getElementById('identificador').value;

    if (confirm("Você tem certeza que deseja deletar esta pessoa?")) {
        fetch(`http://localhost:3000/pessoas/${id}`, {
            method: 'DELETE'
        })
        .then(response => {
            if (response.ok) {
                alert('Pessoa deletada com sucesso!');
                document.getElementById('identificador').value = ''; // Limpa o campo
            } else {
                alert('Erro ao deletar a pessoa. Verifique o ID.');
            }
        })
        .catch(error => {
            console.error('Erro na requisição:', error);
            alert('Ocorreu um erro de comunicação com o servidor.');
        });
    }
}
