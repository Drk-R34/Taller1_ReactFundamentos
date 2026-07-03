import { useState } from 'react'
import './App.css'

function Pelicula({ titulo }) {
  const [esFavorita, setEsFavorita] = useState(false);
  return (
    <div style={{
      border: '1px solid gray',
      padding: '10px',
      margin: '5px',
      cursor: 'pointer',
      backgroundColor: esFavorita ? "#ffeaa7" : "#f5f5f5"
    }}
      onClick={() => setEsFavorita(!esFavorita)}>
      <p>{titulo}{esFavorita ? "⭐" : ""}</p>
    </div >

  )
}
function App() {
  const [peliculas, setPeliculas] = useState(['El senor de los anillos', '60 Segundos', 'Sword Art Online: Ordinal Scale', 'Interstellar'])
  const [nuevaPelicula, setNuevaPelicula] = useState('')

  function agregarPelicula() {
    if (nuevaPelicula.trim() == '') {
      return
    } else {
      setPeliculas([...peliculas, nuevaPelicula])

      setNuevaPelicula('')
    }
  }
  return (
    <div>
      <h1>Mis peliculas favoritas</h1>
      <div>
        <input type='text' value={nuevaPelicula} onChange={(e) => setNuevaPelicula(e.target.value)} style={{ flex: 1, padding: '8px' }} />
        <button onClick={agregarPelicula}> Agregar </button>
      </div>
      {peliculas.map((pelicula, indice) => (<Pelicula key={indice} titulo={pelicula} />))}
    </div>
  )
}

export default App
