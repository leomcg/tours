import React, { useState, useEffect } from "react";
import Loading from "./Loading";
import Tours from "./Tours";
// ATTENTION!!!!!!!!!!
// I SWITCHED TO PERMANENT DOMAIN
const url = "/react-tours-project";

function App() {
  const [loading, setLoading] = useState(true);
  const [tours, setTours] = useState([]);

  function handleRemoveTour(id) {
    setTours((tours) => tours.filter((tour) => tour.id != id));
  }

  async function fetchTours() {
    setLoading(true);
    try {
      const res = await fetch(url);
      const data = await res.json();
      setTours(data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  }

  useEffect(() => {
    fetchTours();
  }, []);

  return (
    <main>
      {loading && <Loading />}
      {!loading && tours.length && (
        <Tours tours={tours} onRemoveTour={handleRemoveTour} />
      )}
      {!loading && !tours.length && (
        <div className="title">
          <h2>no tours left</h2>
          <button className="btn" onClick={fetchTours}>
            refresh
          </button>
        </div>
      )}
    </main>
  );
}

export default App;
