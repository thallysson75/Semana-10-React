import { useState } from 'react'

function Checkout({ carrinhoVazio, aoFinalizar }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState('')
  const [aviso, setAviso] = useState('')

  function enviar(evento) {
    evento.preventDefault()
    setSucesso('')
    setAviso('')

    if (!nome.trim()) {
      setErro('Preencha o seu nome.')
      return
    }
    if (carrinhoVazio) {
      setErro('')
      setAviso('Adicione um produto antes de finalizar.')
      return
    }

    setErro('')
    setSucesso(`Pedido confirmado, ${nome.trim()}!`)
    setNome('')
    aoFinalizar()
  }

  return (
    <form onSubmit={enviar} className="space-y-2 rounded-lg bg-white p-4 shadow">
      <h2 className="font-semibold">Checkout</h2>
      <input
        className={`w-full rounded border px-3 py-2 ${erro ? 'border-red-500' : 'border-slate-300'}`}
        placeholder="Seu nome"
        aria-label="Seu nome"
        value={nome}
        onChange={(e) => {
          setNome(e.target.value)
          setErro('')
        }}
      />
      {erro && <p className="text-sm text-red-600">{erro}</p>}
      <button type="submit" className="rounded bg-slate-800 px-4 py-2 text-white">Finalizar compra</button>
      {aviso && !sucesso && carrinhoVazio && <p className="text-yellow-700">{aviso}</p>}
      {sucesso && <p className="text-green-700">{sucesso}</p>}
    </form>
  )
}

export default Checkout
