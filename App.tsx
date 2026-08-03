import { useEffect, useState } from "react";

function App() {

  const [pokemons, setPokemons] = useState<any[]>([]);


  useEffect(() => {

    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then(res => res.json())
      .then(data => {
        setPokemons(data.results);
      });

  }, []);


  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold text-center mb-8">
        Lista de Pokemons
      </h1>


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">

        {pokemons.map((pokemon) => (

          <div
            key={pokemon.name}
            className="bg-white rounded-lg shadow-md p-5 text-center"
          >

            <img
              src={
                `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.url.split("/")[6]}.png`
              }
              alt={pokemon.name}
              className="mx-auto"
            />

            <h2 className="text-xl font-bold capitalize">
              {pokemon.name}
            </h2>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;