import { createBrowserRouter } from "react-router-dom";
import { Login } from "./app/pages/Login/Login";
import {  HomePage  } from "./app/pages/HomePage/HomePage";
import { GenerateRecipes } from "./app/pages/GenerateRecipes/GenerateRecipes";
import { PrepareRecipe } from "./app/pages/PrepareRecipe/PrepareRecipe";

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
  {
    path: "/generateRecipes",
    element: <GenerateRecipes />, // Caso queira mapear dois caminhos para o mesmo lugar
  },
  {
    path: "/generateRecipes/preparo",
    element: <PrepareRecipe />, // Caso queira mapear dois caminhos para o mesmo lugar
  },

]);