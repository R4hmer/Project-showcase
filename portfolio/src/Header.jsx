function Header({ searchText, setSearchText, removeProject }) {
  return (
    <header>
      <div className="logo">
        <h1>Elixer</h1>
      </div>

      <div className="search">
        <input
          type="text"
          placeholder="Search projects..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <button onClick={removeProject}>Remove Project</button>
    </header>
  );
}

export default Header;
