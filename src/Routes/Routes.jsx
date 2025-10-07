import { createBrowserRouter } from "react-router";
import MainRoot from "../Layouts/MainRoot";
import Home from "../Pages/Home";
import ErrorPage from "../Pages/Error";
import Products from "../Pages/ProductsPage";
import CardDeatails from "../Components/CardDeatails";
import Wishlist from "../Pages/Wishlist";

export const route = createBrowserRouter([
    {
        path : '/',
        Component : MainRoot,
        errorElement: <ErrorPage></ErrorPage>,
        children : [
            {
                index : true,
                loader:()=> fetch('https://raw.githubusercontent.com/shakilahmedatik/homeDecor/refs/heads/main/public/furnitureData.json'),
                Component : Home
            },
            {
                path : "Products",
                element : <Products></Products>
            },
            {
                path : "Card-details/:id",
                Component : CardDeatails
            },
            {
                path : 'wishlist',
                element : <Wishlist></Wishlist>
            }
        ]
    }
])