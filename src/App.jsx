import React from "react";
import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";

import Home from "./components/Home.jsx";
import CreateHero from "./components/CreateHero.jsx";
import HeroGallery from "./components/HeroGallery.jsx";
import EditHero from "./components/EditHero.jsx";
import HeroDetail from "./components/HeroDetail.jsx"; // 1. Import

const Layout = () => {
  return (
    <div>
      <nav className="App-nav">
        <Link to="/">Home</Link>
        <Link to="/create">Create a Hero</Link>
        <Link to="/gallery">Hero Gallery</Link>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index={true} element={<Home />} />
          <Route path="/create" element={<CreateHero />} />
          <Route path="/gallery" element={<HeroGallery />} />
          <Route path="/edit/:id" element={<EditHero />} />
          <Route path="/detail/:id" element={<HeroDetail />} />{" "}
          {/* 2. Add route */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
