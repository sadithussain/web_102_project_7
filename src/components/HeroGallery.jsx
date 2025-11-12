import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient.js";
import { Link } from "react-router-dom";

const HeroGallery = () => {
  const [heroes, setHeroes] = useState([]);

  useEffect(() => {
    const fetchHeroes = async () => {
      const { data } = await supabase
        .from("superheroes")
        .select("*")
        .order("created_at", { ascending: false });

      if (data) {
        setHeroes(data);
      }
    };

    fetchHeroes();
  }, []);

  return (
    <div className="HeroGallery">
      <h1>Your Hero Roster</h1>
      <div className="gallery-container">
        {heroes && heroes.length > 0 ? (
          heroes.map((hero) => (
            <div key={hero.id} className="hero-card">
              <Link to={"/detail/" + hero.id} className="hero-name-link">
                <h3>{hero.name}</h3>
              </Link>
              <p>Power Level: {hero.power_level}</p>
              <p>Superpower: {hero.superpower}</p>

              <Link to={"/edit/" + hero.id}>
                <button className="edit-btn">Edit Hero</button>
              </Link>
            </div>
          ))
        ) : (
          <h2>No Heroes Yet! Go create one.</h2>
        )}
      </div>
    </div>
  );
};

export default HeroGallery;
