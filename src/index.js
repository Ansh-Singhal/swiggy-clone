import React from "react";
import ReactDOm, { createRoot } from "react-dom/client"
import Restaurant from "./component/restuarant.js";
import{BrowserRouter,Routes,Route} from "react-router";
import Home from "./component/home.js";
import RestaurantMenu from "./component/RestaurantMenu.js";


function App(){
     
    return(
        <>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home></Home>}></Route>
            <Route path="/restaurant" element={<Restaurant></Restaurant>}></Route>
            <Route path="/city/delhi/:id" element={<RestaurantMenu></RestaurantMenu>}></Route>
        </Routes>
        </BrowserRouter>
        </>
    )
}

ReactDOm.createRoot(document.getElementById("root")).render(<App/>)




// https://www.swiggy.com/dapi/restaurants/list/v5?lat=30.3275&lng=78.0325&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING