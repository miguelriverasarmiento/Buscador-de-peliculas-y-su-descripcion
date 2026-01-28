import { useEffect, useState } from "react";

const BuscadorPeliculas = () => {
  const urlBase = "https://api.themoviedb.org/3/search/movie";
  const API_KEY = "2f87a1c182b6186f497e1f731385de7a";
  const PER_PAGE = 6;

  const [busqueda, setBusqueda] = useState("");
  const [peliculas, setPeliculas] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const handleInputChange = (event) => {
    setBusqueda(event.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPage(1);
  };

  useEffect(() => {
    const fetchPeliculas = async () => {
      try {
        const response = await fetch(
          `${urlBase}?query=${busqueda}&api_key=${API_KEY}&page=${page}}`,
        );
        const data = await response.json();
        console.log(data);
        setPeliculas(data.results);
        setTotalPages(Math.ceil(data.total_results / PER_PAGE));
      } catch (error) {
        console.log("Ocurrio un error", error);
      }
    };
    fetchPeliculas();
  }, [page, busqueda]);

  return (
    <div className="container">
      <h1 className="title">Buscador de peliculas</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" value={busqueda} onChange={handleInputChange} />
        <button type="submit" className="search-button">
          Buscar
        </button>
      </form>
      <div className="movie-list">
        {peliculas.map((pelicula) => (
          <div key={pelicula.id} className="movie-card">
            <img
              src={`https://image.tmdb.org/t/p/w500${pelicula.poster_path}`}
              alt={pelicula.title}
            />
            <h2>{pelicula.title}</h2>
            <p>{pelicula.overview}</p>
          </div>
        ))}
      </div>
      {busqueda && (
        <div className="div-button">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Prev
          </button>
          <span>
            Pagina {page} de {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default BuscadorPeliculas;
