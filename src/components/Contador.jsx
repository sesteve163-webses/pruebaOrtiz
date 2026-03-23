import { useEffect, useState } from 'react'
import '../App.css'

export default function Contador() {

const inicioConta = 0;
const online = false;

const [contador, setContador] = useState(inicioConta);
const [esOnline, setOnline] = useState(online);

useEffect(() => {
  console.log("El componente esta ativo...");
  console.log("Las veces que se ha apretado algun boton es de " + contador)
}, [contador]);

return (
  <div>
    <h2>El contador en este momento es de: {contador}</h2>
    <button onClick={() => (setContador (contador + 1))}>Incrementar</button>
    <button onClick={() => (setContador (contador - 1))}>Disiminuir</button>

    <h2>Esta usted ahora mismo: {esOnline ? 'Conectado' : 'Desconectado'}</h2>
    <button onClick={() => (setOnline (true))}>Conectar</button>
    <button onClick={() => (setOnline (false))}>Desconectar</button>
  </div>
);
}
