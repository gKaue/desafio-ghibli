import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { type Film } from "../types/Film";

function Details() {
    const { id } = useParams<{ id: string }>();
    const [film, setFilm] = useState<Film[] | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setError("ID do filme não informado.");
            setIsLoading(false);
            return;
        }

        const controller = new AbortController();

        async function fetchFilm() {
            setIsLoading(true);
            setError(null);
            setFilm(null);

            try {
                const response = await fetch(
                    `https://ghibliapi.vercel.app/films/${id}`,
                    { signal: controller.signal },
                );

                if (!response.ok) {
                    throw new Error("Não foi possível encontrar esse filme.");
                }

                const filmData: Film = await response.json();
                setFilm(filmData);
            } catch (error) {
                if (error instanceof DOMException && error.name === "AbortError") {
                    return;
                }

                setError(
                    error instanceof Error ? error.message : "Ocorreu um erro inesperado.",
                );
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        void fetchFilm();

        return () => controller.abort();
    }, [id]);

    if (isLoading) {
        return (
            <>
                <header className="bg-ghibli-brown text-ghibli-cream min-w-full min-h-[10vh] text-5xl font-bold flex items-center justify-center"></header>
                <div className="relative flex flex-col pt-30 items-center min-w-full min-h-[90vh] text-2xl text-ghibli-brown font-semibold gap-10 bg-ghibli-cream">
                    <p>Carregando detalhes...</p>
                </div>
            </>
        );
    }

    if (error) {
        return (
            <>
                <header className="bg-ghibli-brown text-ghibli-cream min-w-full min-h-[10vh] text-5xl font-bold flex items-center justify-center"></header>
                <main className="relative flex flex-col pt-30 items-center min-w-full min-h-[90vh] text-2xl text-ghibli-brown font-semibold gap-10 bg-ghibli-cream">
                    <p>{error}</p>


                    <Link to="/">
                        <button className="bg-ghibli-terracotta rounded-2xl w-60 h-20 p-3 text-ghibli-cream opacity-90 hover:opacity-100 hover:cursor-pointer hover:scale-103 transition-transform duration-300">
                            Voltar aos filmes
                        </button>
                    </Link>
                </main>
            </>
        );
    }

    if (!film) {
        return (
            <>
                <header className="bg-ghibli-brown text-ghibli-cream min-w-full min-h-[10vh] text-5xl font-bold flex items-center justify-center"></header>
                <div className="relative flex flex-col pt-30 items-center min-w-full min-h-[90vh] text-2xl text-ghibli-brown font-semibold gap-10 bg-ghibli-cream">
                    <p>Filme não encontrado.</p>
                </div>
            </>
        );
    }

    return (
        <>
            <header className="bg-ghibli-brown text-ghibli-cream min-w-full min-h-[10vh] text-5xl font-bold flex items-center justify-center">
                <h1>{film.title}</h1>
            </header>

            <section className="flex p-4 min-w-full min-h-[90vh] bg-ghibli-cream pt-[5vh] gap-4 justify-center">
                <div className="bg-ghibli-fading rounded-2xl p-4 h-[60vh] w-[50vw] overflow-hidden hover:scale-102 transition-transform duration-300 animate-[card-enter_600ms_ease-out_both]">
                    <img 
                        src={film.movie_banner} alt={`Banner de ${film.title}`}
                        className="rounded-2xl h-full w-full object-cover"
                    />
                </div>
                
                <ul className="bg-ghibli-peach rounded-2xl p-5 text-xl w-[25vw] h-[60vh] text-ghibli-brown font-semibold flex flex-col gap-3 transition-transform duration-300 animate-[card-enter_600ms_ease-out_both]">
                    <li className="hover:scale-103 transition-transform duration-300">
                        {film.description}
                    </li>
                    <li className="hover:scale-103 transition-transform duration-300">
                        <span className="text-ghibli-terracotta">Diretor:</span> {film.director}
                    </li>
                    <li className="hover:scale-103 transition-transform duration-300">
                        <span className="text-ghibli-terracotta"> Produtor:</span> {film.producer}
                    </li>
                    <li className="hover:scale-103 transition-transform duration-300">
                        <span className="text-ghibli-terracotta">Ano de lançamento:</span>{film.release_date}
                    </li>
                    <li className="hover:scale-103 transition-transform duration-300">
                        <span className="text-ghibli-terracotta">Avaliações:</span> {film.rt_score}/100 ★
                    </li>
                </ul>

                <Link to="/">
                    <button className="bg-ghibli-terracotta rounded-2xl w-auto h-auto p-3 text-ghibli-cream opacity-90 hover:opacity-100 hover:cursor-pointer text-xl absolute bottom-[10vh] right-[45vw] hover:scale-103 transition-transform duration-300">
                        Voltar aos filmes
                    </button>
                </Link>
            </section>
        </>
    );
}

export default Details;