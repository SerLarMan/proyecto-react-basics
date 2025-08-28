import "./Header.css";

function Header({ search, setSearch }) {
  return (
    <header className="header">
      <h1 className="title">Pokédex</h1>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Buscar Pokémon"
        className="search-input"
      />
    </header>
  );
}

export default Header;
