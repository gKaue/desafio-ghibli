import { useState, useEffect } from "react"
import { type Film } from "../types/Film";
import { Link } from "react-router";

function Home() {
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
                const sortedFilms = [...films].sort((a, b) => a.title.localeCompare(b.title))

                setFilmList(sortedFilms);
                setTotalPages(Math.ceil(films.length / 8));
            } catch (error) {
                console.error(error);
                setHasError(true);
            } finally {
                setHasLoaded(true);
            }
        };

        filmFetch();
    }, []);

    const filmStartIndex = currentPage * 8;
    const visibleFilms = filmList.slice(filmStartIndex, filmStartIndex + 8);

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
                            visibleFilms.map((film) => (
                                <Link
                                    key={film.id}
                                    to={`/films/${film.id}`}
                                    className="text-ghibli-brown no-underline"
                                >
                                    <article
                                        className="bg-ghibli-cream hover:bg-ghibli-peach hover:scale-105 transition-transform duration-300 p-4 rounded-4xl animate-[card-enter_600ms_ease-out_both] flex flex-col items-center gap-1 hover:cursor-pointer"
                                    >
                                        <img src={film.movie_banner} alt={film.title} className="rounded-2xl gap-4" />
                                        <div className="flex justify-center items-center">
                                            <h2 className="text-xl font-bold text-ghibli-terracotta justify-center text-center flex">
                                                {film.title}
                                            </h2>
                                            <p className="pl-2 text-center justify-center text-ghibli-fading flex">
                                                ({film.release_date})
                                            </p>
                                        </div>
                                        <div className="flex gap-10">
                                            <p className="text-center justify-center text-ghibli-brown items-center flex text-lg font-semibold">
                                                {film.rt_score}/100 ★
                                            </p>
                                            <button className="text-center justify-center bg-ghibli-terracotta rounded-xl h-10 flex items-center w-25 opacity-90 hover:opacity-100 text-ghibli-cream font-semibold">
                                                Ver mais...
                                            </button>
                                        </div>
                                    </article>
                                </Link>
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

            {/* NAVEGAÇÃO */}
            {hasLoaded && !hasError && totalPages > 1 && (
                <nav
                    className="min-w-full min-h-[10vh] bg-ghibli-terracotta text-ghibli-cream col-span-full flex items-center justify-center gap-6 text-xl"
                    aria-label="Paginação dos filmes">
                    <button
                        type="button"
                        onClick={() => setCurrentPage(0)}
                        disabled={currentPage === 0}
                        className="hover:font-bold hover:cursor-pointer text-xl"
                        aria-label="Primeira Página"
                    >
                        &lt;&lt;
                    </button>

                    <button
                        type="button"
                        onClick={() => setCurrentPage((page) => page - 1)}
                        disabled={currentPage === 0}
                        className="hover:font-bold hover:cursor-pointer text-xl"
                        aria-label="Página Anterior"
                    >
                        &lt;
                    </button>

                    <span>
                        Página {currentPage + 1} de {totalPages}
                    </span>

                    <button
                        type="button"
                        onClick={() => setCurrentPage((page) => page + 1)}
                        disabled={currentPage >= totalPages - 1}
                        className="hover:font-bold hover:cursor-pointer text-xl"
                        aria-label="Próxima Página"
                    >
                        &gt;
                    </button>

                    <button
                        type="button"
                        onClick={() => setCurrentPage(totalPages - 1)}
                        disabled={currentPage >= totalPages - 1}
                        className="hover:font-bold hover:cursor-pointer text-xl"
                        aria-label="Última Página"
                    >
                        &gt;&gt;
                    </button>
                </nav>
            )}
        </>
    )
}

export default Home;