import {Link} from "react-router-dom"

function MovieCard({movie,addFavourite}){

return(

<div className="movie-card">

<Link to={`/movie/${movie.imdbID}`}>

<img src={movie.Poster} alt={movie.Title}/>

</Link>

<h3>{movie.Title}</h3>

<p>{movie.Year}</p>

<button onClick={()=>addFavourite(movie)}>
❤️ Favourite
</button>

</div>

)

}

export default MovieCard
