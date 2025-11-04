import {
    createBrowserRouter,
    RouterProvider,
} from "react-router";

import React from "react";
import ReactDOM from "react-dom/client";
import Home from "./pages/Homepage/Home";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home/>,
        children:[
            {
                path: "/home",
                element: <Home/>,
            }
        ]
    },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
    <RouterProvider router={router} />
);
