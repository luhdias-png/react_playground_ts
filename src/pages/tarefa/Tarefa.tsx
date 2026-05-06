import { useEffect, useState } from "react"

function Tarefa() {

  const[completo, setCompleto] = useState<boolean>(false);
  const[tarefa, setTarefa] = useState<string>("");


  useEffect(()=>{
    if(completo){
      setTarefa("Tarefa concluida")
    }else{
      setTarefa("Tarefa nao concluida")
    }
  },[completo]);


  return (
    <div style={{marginTop: "100px"}}>
      <h2>Componente tarefa.</h2>
      <h3>{tarefa}</h3>
      <p>conclua a tarefa</p>
      <button onClick={() => setCompleto(!completo)} style={{backgroundColor: "green"}}>{completo ? "Nao concluido" : "Concluido"}</button>
    </div>
  )
}

export default Tarefa