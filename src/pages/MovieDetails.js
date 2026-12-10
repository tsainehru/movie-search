import {useParams} from "react-router-dom"
import {useState,useEffect} from "react"

function MovieDetails(){

const{id}=useParams()

const[movie,setMovie]=useState(null)

useEffect(()=>{

fetch(`https://www.omdbapi.com/?i=${id}&apikey=${process.env.REACT_APP_OMDB_API_KEY}`)
.then(res=>res.json())
.then(data=>setMovie(data))

},[id])

if(!movie) return <h2>Loading...</h2>

return(

<div className="details">

<h1>{movie.Title}</h1>

<img src={movie.Poster} alt={movie.Title}/>

<p>Year: {movie.Year}</p>

<p>Genre: {movie.Genre}</p>

<p>Rating ⭐ {movie.imdbRating}</p>

<p>{movie.Plot}</p>

</div>

)

}

export default MovieDetails