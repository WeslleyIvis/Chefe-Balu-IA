import { createBrowserRouter } from "react-router-dom";
import { Login } from "./app/pages/Login/Login";
import {  HomePage  } from "./app/pages/HomePage/HomePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/login",
    element: <Login />, // Caso queira mapear dois caminhos para o mesmo lugar
  },
  {
    path: "/homePage",
    element: <HomePage />, // Caso queira mapear dois caminhos para o mesmo lugar
  },

]);