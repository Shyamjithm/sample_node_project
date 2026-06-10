//import './App.css'
import {createBrowserRouter, RouterProvider} from "react-router";
import router from'./router/Router'
// import { useState } from "react";
// import Login from "./auth/login";
// import Signup from "./auth/signup";

function App() {

    // const [page, setPage] = useState("login");

    return (
        <>
            <RouterProvider router = {router}/>
          
        </>
    );
}

export default App;