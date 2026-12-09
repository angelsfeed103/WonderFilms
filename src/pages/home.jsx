import { useState } from "react";
import FilmCard from "../components/FilmCard";
import FilterInput from "../components/FilterInput";

const HomePage = ({
    films,
    filter,
    setFilter,
    limit,
    setLimit,
    loading,
    error
}) => {
    const [selectedGenre, setSelectedGenre] = useState("");

    const genres = Array.from(
        new Set(films.flatMap((film) => film.genres || []))
    ).sort();

    const filterFilms = films.filter((film) => {
        const query = filter.toLowerCase();
        const matchesText =
            (film.name || "").toLowerCase().includes(query) ||
            (film.genres || []).join(" ").toLowerCase().includes(query);

        const matchesGenre =
            !selectedGenre || (film.genres || []).includes(selectedGenre);

        return matchesText && matchesGenre;
    });

    return (
        <div>
            <h1>WonderFilms</h1>

            {loading && <p>Loading...</p>}

            {error && <div className="error">{error}</div>}

            <div className="top-controls">
                <FilterInput
                    filter={filter}
                    onFilterChange={setFilter}
                />

                <div className="controls">
                    <label htmlFor="genre">Genre: </label>
                    <select
                        id="genre"
                        value={selectedGenre}
                        onChange={(e) => setSelectedGenre(e.target.value)}
                    >
                        <option value="">All genres</option>
                        {genres.map((genre) => (
                            <option key={genre} value={genre}>
                                {genre}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="controls">
                    <label htmlFor="limit">Show page: </label>

                    <select
                        value={limit}
                        id="limit"
                        onChange={(e) => setLimit(Number(e.target.value))}
                    >
                        <option value="0">Page 1</option>
                        <option value="1">Page 2</option>
                        <option value="2">Page 3</option>
                        <option value="3">Page 4</option>
                    </select>
                </div>
            </div>

            {!loading && !error && (
                <>
                    <main className="grid">
                        {filterFilms.map((film) => (
                            <FilmCard
                                film={film}
                                key={film.id}
                            />
                        ))}
                    </main>

                    {filterFilms.length === 0 && (
                        <p className="empty-state">
                            No se encontraron resultados con ese filtro.
                        </p>
                    )}
                </>
            )}
        </div>
    );
};

export default HomePage;