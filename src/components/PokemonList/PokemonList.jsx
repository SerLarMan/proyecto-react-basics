import PokemonCard from "../PokemonCard/PokemonCard";
import "./PokemonList.css";

function PokemonList({ pokemons }) {
  return (
    <section className="pokemon-grid">
      {pokemons.map((p) => (
        <PokemonCard key={p.id} pokemon={p} />
      ))}
    </section>
  );
}

export default PokemonList;
