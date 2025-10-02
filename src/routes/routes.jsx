
import About from "../Pages/About/About";
import HomePage from "../Pages/home/HomePage";
import {
  createBrowserRouter
} from "react-router-dom";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <HomePage></HomePage>,
    },
    {
        path: "/about",
        element: <About></About>
    },
])