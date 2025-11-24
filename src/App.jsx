import React from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import ALL_PRODUCTS from "./pages/ALL_PRODUCTS";
import ABOUT_SEEDRA from "./pages/ABOUT_SEEDRA";
import OUR_BLOG from "./pages/OUR_BLOG";
import CONTACTS from "./pages/CONTACTS";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/praducts" element={<ALL_PRODUCTS />} />
          <Route path="/about" element={<ABOUT_SEEDRA />} />
          <Route path="/blog" element={<OUR_BLOG />} />
          <Route path="/contact" element={<CONTACTS />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
