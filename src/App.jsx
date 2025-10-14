import React, { useState } from 'react';
import './App.css';
import imageRickandMorty from './img/rick-morty.png';
import Character from './componets/Characters';

const App = () => {
  // Agregamos un estado para almacenar los datos
  const [characters, setCharacters] = useState(null);
  const reqAPI = async () => {
    // Realizamos la petición a la API
    const api = await fetch('https://rickandmortyapi.com/api/character');
    // Recuperamos los personajes
    const charactersAPI = await api.json();
    console.log(charactersAPI);
    setCharacters(charactersAPI.results);
  }

  return (
    <div className="App">
      <header>
        <h1 className="title">Rick and Morty</h1>
        
        {
          characters ? (
            <Character characters={characters} setCaracters={setCharacters} />
          ) : (
            <>
              <img src={imageRickandMorty} alt="Rick&Morty" className="img-home" />
              <br></br>
              <button onClick={reqAPI} className="btn-search">Buscar Personajes</button>
            </>  
          )
        }

      </header>
    </div>
  );
}

export default App;
