import {useState} from "react"
import MovieCard from "../components/MovieCard"

function Home({addFavourite,removeFavourite,favourites}){

const[search,setSearch]=useState("")
const[movies,setMovies]=useState([])

const fetchMovies=async()=>{

const res=await fetch(`https://www.omdbapi.com/?s=${search}&apikey=${process.env.REACT_APP_OMDB_API_KEY}`)

const data=await res.json()

if(data.Search){

setMovies(data.Search)

}

}

return(

<div className="container">

<div className="search-box">

<input
type="text"
placeholder="Search movie..."
value={search}
onChange={(e)=>setSearch(e.target.value)}

onKeyDown={(e)=>{
if(e.key==="Enter"){
fetchMovies()
}
}}

/>

<button onClick={fetchMovies}>Search</button>

</div>

<div className="movies">

{movies.map(movie=>(

// {/* <MovieCard
// key={movie.imdbID}
// movie={movie}
// addFavourite={addFavourite}
// /> */}
<MovieCard
key={movie.imdbID}
movie={movie}
addFavourite={addFavourite}
removeFavourite={removeFavourite}
favourites={favourites}
/>
))}

</div>

</div>

)

}

export default Home


