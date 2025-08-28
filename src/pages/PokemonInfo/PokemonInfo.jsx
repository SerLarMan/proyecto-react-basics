import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "./PokemonInfo.css";

function PokemonInfo() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPokemon() {
      try {
        setLoading(true);
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        if (!res.ok) throw new Error("Pokémon no encontrado");
        const data = await res.json();
        setPokemon(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();
  }, [id]);

  if (loading) return <p className="loading-text">Cargando Pokémon...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <main className="info-container">
      <Link to="/" className="back-link">
        ⬅ Volver
      </Link>

      <section className="info-card">
        <img
          src={pokemon.sprites.other["official-artwork"].front_default}
          alt={pokemon.name}
          className="info-image"
        />
        <h1 className="info-name">{pokemon.name}</h1>

        <div className="info-details">
          <p>
            <strong>Tipo:</strong>{" "}
            {pokemon.types.map((t) => t.type.name).join(" / ")}
          </p>
          <p>
            <strong>Altura:</strong> {pokemon.height / 10} m
          </p>
          <p>
            <strong>Peso:</strong> {pokemon.weight / 10} kg
          </p>
        </div>

        <div className="info-stats">
          <h2>Estadísticas</h2>
          <ul>
            {pokemon.stats.map((s) => (
              <li key={s.stat.name}>
                <strong>{s.stat.name}:</strong> {s.base_stat}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

export default PokemonInfo;
