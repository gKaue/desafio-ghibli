import { useState, useEffect } from "react"
import { type Film } from "./types/Film";

function App() {
  const [hasLoaded, setHasLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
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
          .slice(currentPage * 12, currentPage * 12 + 12);

        setFilmList(sortedFilms);
        setTotalPages(Math.ceil(films.length / 12));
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

      <main className="min-h-[80vh] flex bg-ghibli-cream">
        {hasError ? (
          //mensagem de erro
          <div className="relative top-12 flex justify-center w-full h-10 text-2xl text-ghibli-brown font-semibold">
            <p>Erro ao carregar os filmes</p>
          </div>
        ) : hasLoaded ? (
          //PÁGINA CARREGADA COM SUCESSO
          <section className="grid w-full grid-cols-2 gap-4 p-4 md:grid-cols-3 lg:grid-cols-4">
            {
              filmList.map((film) => (
                <article
                  key={film.id}
                  className="bg-ghibli-cream hover:bg-ghibli-peach hover:scale-105 transition-transform duration-300 p-4 rounded-4xl animate-[card-enter_600ms_ease-out_both]"
                >
                  <img src={film.movie_banner} alt={film.title} className="rounded-2xl"/>
                  <h2>{film.title}</h2>
                  <p>{film.release_date}</p>
                  <p>{film.rt_score}</p>
                  <a href="">
                    <p>Ver mais...</p>
                  </a>
                </article>
              ))
            }
          </section>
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
