import { useState, useEffect } from "react";
import PokemonList from "../../components/PokemonList/PokemonList";
import Header from "../../components/Header/Header";
import "./Home.css";

function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchPokemons() {
      try {
        setLoading(true);
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
        const data = await res.json();

        const detailedPokemons = await Promise.all(
          data.results.map(async (p) => {
            const res = await fetch(p.url);
            return await res.json();
          })
        );

        setPokemons(detailedPokemons);
      } catch (err) {
        console.error("Error al cargar Pokémon:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemons();
  }, []);

  const filtered = pokemons.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="home-container">
      <Header search={search} setSearch={setSearch} />

      {loading ? (
        <p className="loading-text">Cargando Pokémon...</p>
      ) : (
        <PokemonList pokemons={filtered} />
      )}
    </main>
  );
}

export default Home;
