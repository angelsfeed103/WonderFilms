
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";

const API_URL = "https://api.tvmaze.com/shows";

const FilmDetailsPage = () => {
    const { id } = useParams();

    const [film, setFilm] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    console.log(API_URL);
    console.log(id);

    useEffect(() => {
        const fetchFilm = async () => {
            try {
                console.log(API_URL);

                const res = await fetch(`${API_URL}/${id}`);

                if (!res.ok) {
                    throw new Error("Failed to fetch the data");
                }

                const data = await res.json();

                console.log(data);
                setFilm(data);
            } catch (err) {
                console.log(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchFilm();
    }, [id]);

    return (
        <div className="coin-details-container">
            <Link to="/">Back to Home</Link>

            <h1 className="coin-detail-title">
                {film ? film.name : "Series Details"}
            </h1>

            {loading && <p>Loading...</p>}

            {error && <div className="error">{error}</div>}

            {!loading && !error && film && (
                <>
                    {film.image && (
                        <img
                            src={film.image.original || film.image.medium}
                            alt={film.name}
                            className="coin-details-image"
                        />
                    )}

                    <p>
                        {film.summary
                            ? film.summary.replace(/<[^>]*>/g, "")
                            : "No description available."}
                    </p>

                    <div className="coin-details-info">
                        <h3>Language: {film.language}</h3>

                        <h4>Genres: {film.genres.join(", ")}</h4>

                        <h4>Status: {film.status}</h4>

                        <h4>Premiered: {film.premiered || "Unknown"}</h4>

                        <h4>Ended: {film.ended || "Ongoing"}</h4>

                        <h4>Runtime: {film.runtime || "Unknown"} minutes</h4>

                        <h4>
                            Rating: {film.rating.average || "Not rated"}
                        </h4>

                        <h4>Network: {film.network?.name || "Unknown"}</h4>

                        <h4>Official website: {film.officialSite || "Not available"}</h4>
                    </div>
                </>
            )}

            {!loading && !error && !film && (
                <p>No Data Found!</p>
            )}
        </div>
    );
};

export default FilmDetailsPage;
