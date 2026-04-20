import { useState, useEffect } from "react"

function App() {
  const [tarefa, setTarefa] = useState("")
  const [filtro, setFiltro] = useState("todas")

  const [tarefas, setTarefas] = useState(() => {
    const dadosSalvos = localStorage.getItem("tarefas")
    return dadosSalvos ? JSON.parse(dadosSalvos) : []
  })

  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas))
  }, [tarefas])

  function adicionarTarefa() {
    if (tarefa.trim() === "") return

    const novaTarefa = {
      texto: tarefa,
      concluida: false
    }

    setTarefas([...tarefas, novaTarefa])
    setTarefa("")
  }

  function concluirTarefa(index) {
    const novaLista = [...tarefas]
    novaLista[index].concluida = !novaLista[index].concluida
    setTarefas(novaLista)
  }

  function excluirTarefa(index) {
    const novaLista = tarefas.filter((_, i) => i !== index)
    setTarefas(novaLista)
  }

  const tarefasFiltradas = tarefas.filter((item) => {
    if (filtro === "pendentes") return !item.concluida
    if (filtro === "concluidas") return item.concluida
    return true
  })

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
        padding: "20px"
      }}
    >
      <div
        style={{
          backgroundColor: "#1e293b",
          width: "460px",
          padding: "30px",
          borderRadius: "18px"
        }}
      >
        <h1
          style={{
            color: "white",
            textAlign: "center",
            fontSize: "28px",
            marginBottom: "20px"
          }}
        >
          Sistema de Gestão de Tarefas
        </h1>

        <input
          type="text"
          placeholder="Digite uma tarefa..."
          value={tarefa}
          onChange={(e) => setTarefa(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") adicionarTarefa()
          }}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            marginBottom: "10px",
            boxSizing: "border-box"
          }}
        />

        <button
          onClick={adicionarTarefa}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "8px",
            marginBottom: "15px",
            cursor: "pointer"
          }}
        >
          Adicionar
        </button>

        <select
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            marginBottom: "18px"
          }}
        >
          <option value="todas">Todas</option>
          <option value="pendentes">Pendentes</option>
          <option value="concluidas">Concluídas</option>
        </select>

        {tarefasFiltradas.map((item, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "#334155",
              padding: "12px",
              borderRadius: "10px",
              marginBottom: "12px"
            }}
          >
            <p
              style={{
                color: "white",
                marginBottom: "10px",
                textDecoration: item.concluida ? "line-through" : "none",
                opacity: item.concluida ? 0.6 : 1
              }}
            >
              {item.texto}
            </p>

            <button
              onClick={() => concluirTarefa(index)}
              style={{
                marginRight: "8px",
                padding: "8px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              ✅
            </button>

            <button
              onClick={() => excluirTarefa(index)}
              style={{
                padding: "8px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              🗑️
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App