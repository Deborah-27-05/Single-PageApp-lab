import SearchBar from "./SearchBar";

const Header = ({ searchTerm, setSearchTerm }) => {
  return (
    <header className="header">
      <h1>Creative Portfolio</h1>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
    </header>
  );
};

export default Header;
