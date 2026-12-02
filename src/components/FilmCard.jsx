import { Link } from "react-router";

const FilmCard = ({ film }) => {
    return (
        <Link to={`/film/${film.id}`}>
            <div className="coin-card">
                <div className="coin-header">
                    <img
                        src={film.image?.medium}
                        alt={film.name}
                        className="coin-image"
                    />

                    <div>
                        <h2>{film.name}</h2>
                        <p className="symbol">{film.premiered}</p>
                    </div>
                </div>

                <p>Genres: {film.genres.join(", ")}</p>

                <p>Status: {film.status}</p>

                <p>Rating: {film.rating.average || "Not rated"}</p>
            </div>
        </Link>
    );
};

export default FilmCard;
