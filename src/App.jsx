import React, { useState } from "react";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Header from "./components/header";
import Register from "./pages/register";
import Corzin from "./pages/corzin";

function Layout({ children }) {
  return (
    <>
      <Header />
      <main style={{ padding: "20px" }}>{children}</main>
    </>
  );
}

function App() {
  const [total, setTotal] = useState(0);

  const buy = (price) => {
    setTotal(prev => prev + price);
  };
  const del = (price) => {
    setTotal(prev => prev - price);
  };
  

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <Layout>
          <Home />
        </Layout>
      ),
    },
    {
      path: "/products",
      element: (
        <Layout>
          <Products buy={buy} del={del}/>
        </Layout>
      ),
    },
    {
      path: "/about",
      element: (
        <Layout>
          <About />
        </Layout>
      ),
    },
    {
      path: "/register",
      element: (
        <Layout>
          <Register />
        </Layout>
      ),
    },
    {
      path: "/corzin",
      element: (
        <Layout>
          <Corzin total={total}  />
        </Layout>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
