import React, { useState } from "react";
import { supabase } from "../supabaseClient.js";

const CreateHero = () => {
  const [hero, setHero] = useState({
    name: "",
    power_level: "",
    superpower: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setHero((prevHero) => ({
      ...prevHero,
      [name]: value,
    }));
  };

  const createHero = async (event) => {
    event.preventDefault();

    const { data, error } = await supabase
      .from("superheroes")
      .insert([
        {
          name: hero.name,
          power_level: hero.power_level,
          superpower: hero.superpower,
        },
      ])
      .select();

    if (error) {
      console.error("Error creating hero:", error);
      alert(`Error: Could not create hero. Check the console.`);
    }

    if (data) {
      alert("Hero Created!");
      setHero({ name: "", power_level: "", superpower: "" });
    }
  };

  return (
    <div className="CreateHero">
      <h1>Create a New Superhero</h1>
      <form onSubmit={createHero}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={hero.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="power_level">Power Level (e.g., 1-100):</label>
          <input
            type="number"
            id="power_level"
            name="power_level"
            value={hero.power_level}
            onChange={handleChange}
            required
          />
        </div>

        <div className="radio-group">
          <h3>Superpower:</h3>

          <div className="radio-option">
            <input
              type="radio"
              id="flight"
              name="superpower"
              value="Flight"
              onChange={handleChange}
              required
            />
            <label htmlFor="flight">Flight</label>
          </div>

          <div className="radio-option">
            <input
              type="radio"
              id="strength"
              name="superpower"
              value="Super-Strength"
              onChange={handleChange}
            />
            <label htmlFor="strength">Super-Strength</label>
          </div>

          <div className="radio-option">
            <input
              type="radio"
              id="speed"
              name="superpower"
              value="Super-Speed"
              onChange={handleChange}
            />
            <label htmlFor="speed">Super-Speed</label>
          </div>

          <div className="radio-option">
            <input
              type="radio"
              id="telepathy"
              name="superpower"
              value="Telepathy"
              onChange={handleChange}
            />
            <label htmlFor="telepathy">Telepathy</label>
          </div>

          <div className="radio-option">
            <input
              type="radio"
              id="other"
              name="superpower"
              value="Other"
              onChange={handleChange}
            />
            <label htmlFor="other">Other</label>
          </div>
        </div>

        <button type="submit" className="submit-btn">
          Create Hero
        </button>
      </form>
    </div>
  );
};

export default CreateHero;
