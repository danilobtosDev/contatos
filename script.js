document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-contato')
  const tabelaCorpo = document.querySelector('#tabela-contatos tbody')

  form.addEventListener('submit', (evento) => {
    evento.preventDefault() // Impede o recarregamento da página

    // Pega os valores dos campos
    const nome = document.getElementById('nome').value
    const telefone = document.getElementById('telefone').value
    const email = document.getElementById('email').value

    // Cria uma nova linha (tr)
    const novaLinha = document.createElement('tr')

    // Cria as células (td) para cada informação
    const celulaNome = document.createElement('td')
    celulaNome.textContent = nome

    const celulaTelefone = document.createElement('td')
    celulaTelefone.textContent = telefone

    const celulaEmail = document.createElement('td')
    celulaEmail.textContent = email

    // Adiciona as células na nova linha
    novaLinha.appendChild(celulaNome)
    novaLinha.appendChild(celulaTelefone)
    novaLinha.appendChild(celulaEmail)

    // Adiciona a nova linha no corpo da tabela
    tabelaCorpo.appendChild(novaLinha)

    // Limpa os campos do formulário para um novo cadastro
    form.reset()
  })
})
