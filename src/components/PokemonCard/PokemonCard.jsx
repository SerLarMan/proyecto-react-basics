import { Link } from "react-router-dom";
import "./PokemonCard.css";

function PokemonCard({ pokemon }) {
  return (
    <Link to={`/pokemon/${pokemon.id}`} className="pokemon-link">
      <article className="pokemon-card">
        <img
          src={pokemon.sprites.other["official-artwork"].front_default}
          alt={pokemon.name}
          className="pokemon-image"
        />
        <h2 className="pokemon-name">{pokemon.name}</h2>
        <p className="pokemon-types">
          {pokemon.types.map((t) => t.type.name).join(" / ")}
        </p>
      </article>
    </Link>
  );
}

export default PokemonCard;
