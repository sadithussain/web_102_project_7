import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient.js";

const EditHero = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hero, setHero] = useState({
    name: "",
    power_level: "",
    superpower: "",
  });

  useEffect(() => {
    const fetchHero = async () => {
      const { data, error } = await supabase
        .from("superheroes")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        navigate("/", { replace: true }); // Go home if hero not found
      }
      if (data) {
        setHero(data);
      }
    };
    fetchHero();
  }, [id, navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setHero((prevHero) => ({
      ...prevHero,
      [name]: value,
    }));
  };

  const updateHero = async (event) => {
    event.preventDefault();

    const { error } = await supabase
      .from("superheroes")
      .update({
        name: hero.name,
        power_level: hero.power_level,
        superpower: hero.superpower,
      })
      .eq("id", id);

    if (error) {
      alert("Error updating hero. Check console.");
      console.error(error);
    } else {
      alert("Hero Updated!");
    }
  };

  const deleteHero = async (event) => {
    event.preventDefault();

    if (window.confirm("Are you sure you want to delete this hero?")) {
      const { error } = await supabase
        .from("superheroes")
        .delete()
        .eq("id", id);

      if (error) {
        alert("Error deleting hero. Check console.");
        console.error(error);
      } else {
        alert("Hero Deleted!");
        navigate("/gallery"); // Go back to gallery after delete
      }
    }
  };

  return (
    <div className="CreateHero">
      <h1>Edit Hero</h1>
      <form onSubmit={updateHero}>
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
              checked={hero.superpower === "Flight"}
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
              checked={hero.superpower === "Super-Strength"}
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
              checked={hero.superpower === "Super-Speed"}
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
              checked={hero.superpower === "Telepathy"}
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
              checked={hero.superpower === "Other"}
              onChange={handleChange}
            />
            <label htmlFor="other">Other</label>
          </div>
        </div>

        <button type="submit" className="submit-btn">
          Save Changes
        </button>
        <button onClick={deleteHero} className="delete-btn">
          Delete Hero
        </button>
      </form>
    </div>
  );
};

export default EditHero;
