// function Favourites({favourites}){

// return(

// <div className="container">

// <h2>Your Favourite Movies ❤️</h2>

// {favourites.map(movie=>(

// <div key={movie.imdbID}>

// <h3>{movie.Title}</h3>

// </div>

// ))}

// </div>

// )

// }

// export default Favourites
function Favourites({ favourites, removeFavourite }) {

return(

<div className="container">

<h2>Your Favourite Movies ❤️</h2>

{favourites.length === 0 && <p>No favourite movies</p>}

{favourites.map(movie => (

<div key={movie.imdbID} className="movie-card">

<img src={movie.Poster} alt={movie.Title} width="150"/>

<h3>{movie.Title}</h3>

<p>{movie.Year}</p>

<button onClick={()=>removeFavourite(movie.imdbID)}>
❌ Remove
</button>

</div>

))}

</div>

)

}

export default Favourites