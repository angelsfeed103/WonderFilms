import { Link } from "react-router";

const NotFoundPage = () => {
    return (
        <div className="not-found">
            <span className="not-found-badge">★ ERROR 404 ★</span>
            <h1>404 - Page Not Found</h1>
            <p>
                Oops! The page you're looking for is not on our marquee or does not exist.
            </p>
            <div className="not-found-ticket">
                <h3>Status: Scene Missing</h3>
                <h4>Please return to the main lobby to continue browsing.</h4>
            </div>
            <Link to="/" className="not-found-btn">
                Back to Home
            </Link>
        </div>
    );
};

export default NotFoundPage;