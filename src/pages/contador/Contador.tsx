import { useState } from "react"

function Contador() {
  const [contador, setContador] = useState<number>(0);

  // function incremento(){
  //   setContador(contador +1);
  // }



  return (
    <div>
      <p>Valor iniciao = {contador}</p>
      <button onClick={() => setContador(contador + 1)}>Sobe mais</button>
    </div>
  )
}

export default Contador