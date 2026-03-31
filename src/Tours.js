import React from "react";
import Tour from "./Tour";
const Tours = ({ tours, onRemoveTour }) => {
  return (
    <section>
      <div className="title">
        <h2>our tours</h2>
        <div className="underline"></div>
      </div>
      <div>
        {tours.map((tour) => (
          <Tour {...tour} key={tour.id} onRemoveTour={onRemoveTour} />
        ))}
      </div>
    </section>
  );
};

export default Tours;
