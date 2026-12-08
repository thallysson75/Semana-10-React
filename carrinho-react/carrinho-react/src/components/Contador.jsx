import { useState } from 'react'

function Contador() {
  const [valor, setValor] = useState(0)

  return (
    <section className="rounded-lg bg-white p-4 shadow">
      <h2 className="font-semibold">Contador: {valor}</h2>
      <button className="mt-2 rounded bg-slate-800 px-3 py-1 text-white" onClick={() => setValor(valor + 1)}>
        Somar 1
      </button>
    </section>
  )
}

export default Contador
