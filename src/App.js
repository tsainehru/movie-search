import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Favourites from "./pages/Favourites";

function App(){

const [favourites,setFavourites]=useState([])

useEffect(()=>{
const saved=JSON.parse(localStorage.getItem("favourites"))||[]
setFavourites(saved)
},[])

// const addFavourite=(movie)=>{

// const updated=[...favourites,movie]

// setFavourites(updated)

// localStorage.setItem("favourites",JSON.stringify(updated))

// }
const addFavourite = (movie) => {

  const exists = favourites.some(
    m => m.imdbID === movie.imdbID
  );

  if(!exists){

    const updated = [...favourites, movie];

    setFavourites(updated);

    localStorage.setItem(
      "favourites",
      JSON.stringify(updated)
    );
  }
};

const removeFavourite = (id) => {

  const updated = favourites.filter(movie => movie.imdbID !== id);

  setFavourites(updated);

  localStorage.setItem("favourites", JSON.stringify(updated));
};

return(

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={<Home addFavourite={addFavourite}/>}/>

<Route path="/movie/:id" element={<MovieDetails/>}/>

{/* <Route path="/favourites" element={<Favourites favourites={favourites}/>}/> */}
<Route
  path="/favourites"
  element={
    <Favourites
      favourites={favourites}
      removeFavourite={removeFavourite}
    />

   
  }
/>

<Route
path="/"
element={
<Home
addFavourite={addFavourite}
removeFavourite={removeFavourite}
favourites={favourites}
/>
}
/>

</Routes>

</BrowserRouter>

)

}

export default App