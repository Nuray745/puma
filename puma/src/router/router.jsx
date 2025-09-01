import { createRoutesFromChildren, Route } from "react-router";
import { createBrowserRouter } from "react-router";
import PublicPage from "../layouts/PublicPage";
import Home from "../pages/Home";
import Collection from "../pages/Collection";
import Details from "../pages/Details";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Basket from "../pages/Basket";
import Wishlist from "../pages/WishList";
import Account from "../pages/Account";

export const router = createBrowserRouter(
    createRoutesFromChildren(
        <Route path="/" element={<PublicPage />}>
            <Route path="/" element={<Home />} />
            <Route path="/collection/:id" element={<Collection />} />
            <Route path="/details/:id" element={<Details />} />
            <Route path="/login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="/basket" element={<Basket />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/account" element={<Account/>}/>
        </Route>
    )
)