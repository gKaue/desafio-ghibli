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
        return <p>Carregando detalhes...</p>;
    }

    if (error) {
        return (
            <main>
                <p>{error}</p>
                <Link to="/">Voltar aos filmes</Link>
            </main>
        );
    }

    if (!film) {
        return <p>Filme não encontrado.</p>;
    }

    return (
        <main>
            <Link to="/">Voltar aos filmes</Link>
            <h1>{film.title}</h1>
            <img src={film.movie_banner} alt={`Banner de ${film.title}`} />
            <p>{film.description}</p>
            <p>Diretor: {film.director}</p>
            <p>Produtor: {film.producer}</p>
            <p>Ano de lançamento: {film.release_date}</p>
            <p>Nota do Rotten Tomatoes: {film.rt_score}/100</p>
        </main>
    );
}

export default Details;