import {Link} from "react-router-dom"

function Navbar(){

return(

<div className="navbar">

<h2>🎬 Movie Search</h2>

<div>

<Link to="/">Home</Link>

<Link to="/favourites">Favourites ❤️</Link>

</div>

</div>

)

}

export default Navbar