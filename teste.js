require("dotenv").config()

async function buscarDados(url, token) {
  const resposta = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  if (!resposta.ok) {
    console.log("Erro:", resposta.status)
    return
  }

  const dados = await resposta.json()
  console.log(dados)
}

buscarDados(process.env.BRASILSAT_URL, process.env.BRASILSAT_TOKEN)