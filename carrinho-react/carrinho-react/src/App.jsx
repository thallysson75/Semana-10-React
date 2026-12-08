import { useState } from 'react'
import Contador from './components/Contador.jsx'
import Produto from './components/Produto.jsx'
import Checkout from './components/Checkout.jsx'

const produtos = [
  { id: 1, nome: 'Teclado', preco: 120 },
  { id: 2, nome: 'Mouse', preco: 60 },
  { id: 3, nome: 'Fone de ouvido', preco: 90 },
]

function App() {
  const [carrinho, setCarrinho] = useState([])
  const total = carrinho.reduce((soma, item) => soma + item.preco, 0)

  function adicionar(produto) {
    setCarrinho((atual) => [...atual, { ...produto, uid: crypto.randomUUID() }])
  }

  function remover(uid) {
    setCarrinho((atual) => atual.filter((item) => item.uid !== uid))
  }

  return (
    <main className="mx-auto max-w-lg space-y-4 p-4">
      <h1 className="text-2xl font-bold">Carrinho de compras</h1>
      <Contador />

      <section className="rounded-lg bg-white p-4 shadow">
        <h2 className="font-semibold">Produtos</h2>
        <ul>
          {produtos.map((produto) => (
            <Produto key={produto.id} produto={produto} aoAdicionar={adicionar} />
          ))}
        </ul>
      </section>

      <section className="rounded-lg bg-white p-4 shadow">
        <h2 className="font-semibold">Seu carrinho</h2>
        {carrinho.length === 0 && <p className="text-slate-500">Adicione um produto da lista.</p>}
        <ul>
          {carrinho.map((item) => (
            <li key={item.uid} className="flex justify-between py-1">
              <span>{item.nome} - R$ {item.preco.toFixed(2)}</span>
              <button className="text-red-600" onClick={() => remover(item.uid)}>Remover</button>
            </li>
          ))}
        </ul>
        <p className="mt-2 font-bold">Total: R$ {total.toFixed(2)}</p>
      </section>

      <Checkout carrinhoVazio={carrinho.length === 0} aoFinalizar={() => setCarrinho([])} />
    </main>
  )
}

export default App
