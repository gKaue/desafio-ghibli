import { useState, useEffect } from "react"
import { type Film } from "./types/Film";

function App() {
  const [hasLoaded, setHasLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const [filmList, setFilmList] = useState<Film[]>([]);

  useEffect(() => {
    const filmFetch = async () => {
      try {
        const response = await fetch("https://ghibliapi.vercel.app/films");

        if (!response.ok) {
          throw new Error("Erro ao carregar os filmes");
        }

        const films: Film[] = await response.json();
        const sortedFilms = [...films]
          .sort((a, b) => a.title.localeCompare(b.title))
          .slice(0, 12);

        setFilmList(sortedFilms);
      } catch (error) {
        console.error(error);
        setHasError(true);
      } finally {
        setHasLoaded(true);
      }
    };

    filmFetch();
  }, []);

  return (
    <>
      {/* BARRA DE NAVEGAÇÃO */}

      {hasError ? (
        //mensagem de erro
        <p>Erro ao carregar os filmes</p>
      ) : hasLoaded ? (
        //PÁGINA CARREGADA COM SUCESSO
        filmList.map((film)=>(
          <div>
            <img src={film.movie_banner} alt={film.title} />
            <h1>{film.title}</h1>
            <p>{film.release_date}</p>
            <p>{film.rt_score}</p>
            <a href="">
              <p>Ver mais...</p>
            </a>
          </div>
        ))
      ) : (
        //mensagem de carregamento
        <p>Carregando...</p>
      )}

      {/* RODAPÉ */}
    </>
  )
}

export default App
