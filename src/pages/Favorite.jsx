import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MoveiCard from "../components/MovieCard";

function Favorite() {
  const { favorites } = useMovieContext();

  if (favorites) {
    return (
      <div className="favorites">
        <h2>Your Favorites</h2>

        <div className="movies-grid">
          {favorites.map((movie) => (
            <MoveiCard movie={movie} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-empty">
      <h2>No Favorite Movies Yet</h2>
    </div>
  );
}

export default Favorite;
