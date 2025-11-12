import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../supabaseClient.js";

const HeroDetail = () => {
  const { id } = useParams();
  const [hero, setHero] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHero = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("superheroes")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error("Error fetching hero", error);
      }
      if (data) {
        setHero(data);
      }
      setLoading(false);
    };

    fetchHero();
  }, [id]);

  if (loading)
    return (
      <div className="HeroDetail">
        <h1>Loading...</h1>
      </div>
    );
  if (!hero)
    return (
      <div className="HeroDetail">
        <h1>Hero not found</h1>
      </div>
    );

  return (
    <div className="HeroDetail">
      <h1>{hero.name}</h1>
      <div className="detail-card">
        <h2>Power Level: {hero.power_level}</h2>
        <h2>Superpower: {hero.superpower}</h2>
        <p>Created on: {new Date(hero.created_at).toLocaleDateString()}</p>

        {/* The Edit button has been removed from this page */}
      </div>
    </div>
  );
};

export default HeroDetail;
