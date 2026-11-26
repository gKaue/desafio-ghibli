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
      {/* CABEÇALHO */}
      <header className="bg-ghibli-brown text-ghibli-cream min-w-full min-h-[10vh] text-5xl font-bold flex items-center justify-center">
        Filmes do Ghibli
      </header>

      <main className="min-w-full min-h-[80vh] flex">
        {hasError ? (
          //mensagem de erro
          <div className="relative top-12 flex justify-center w-full h-10 text-2xl text-ghibli-brown font-semibold">
            <p>Erro ao carregar os filmes</p>
          </div>
        ) : hasLoaded ? (
          //PÁGINA CARREGADA COM SUCESSO
          filmList.map((film) => (
            <article 
              key={film.id}
            >
              <img src={film.movie_banner} alt={film.title} />
              <h2>{film.title}</h2>
              <p>{film.release_date}</p>
              <p>{film.rt_score}</p>
              <a href="">
                <p>Ver mais...</p>
              </a>
            </article>
          ))
        ) : (
          //mensagem de carregamento
          <div className="relative top-12 flex justify-center w-full h-10 text-2xl text-ghibli-brown font-semibold">
            <p>Carregando filmes...</p>
          </div>
        )}
      </main>

      {/* RODAPÉ */}
      <footer className="min-w-full min-h-[10vh] bg-ghibli-terracotta text-ghibli-cream">
        {/* TODO: adicionar botoes de pular pagina quando implementar o router */}
      </footer>
    </>
  )
}

export default App
