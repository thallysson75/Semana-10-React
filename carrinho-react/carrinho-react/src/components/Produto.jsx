import { useState } from 'react'

function Produto({ produto, aoAdicionar }) {
  const [adicionado, setAdicionado] = useState(false)

  function clicar() {
    aoAdicionar(produto)
    setAdicionado(true)
    setTimeout(() => setAdicionado(false), 1000)
  }

  return (
    <li className="flex items-center justify-between py-2">
      <span>{produto.nome} - R$ {produto.preco.toFixed(2)}</span>
      <button
        className={`rounded px-3 py-1 text-white ${adicionado ? 'bg-green-600' : 'bg-blue-600'}`}
        onClick={clicar}
        disabled={adicionado}
      >
        {adicionado ? 'Adicionado ✓' : 'Adicionar'}
      </button>
    </li>
  )
}

export default Produto
