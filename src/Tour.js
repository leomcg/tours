import React, { useState } from "react";

const Tour = ({ name, image, info, price, id, onRemoveTour }) => {
  const [readMore, setReadMore] = useState(false);
  return (
    <article className="single-tour">
      <img src={image} alt="" />
      <footer>
        <div className="tour-info">
          <h4>{name}</h4>
          <h4 className="tour-price">${price}</h4>
        </div>
        <p>
          {readMore ? info : info.split(" ").slice(0, 25).join(" ") + "..."}
          <button onClick={() => setReadMore((rm) => !rm)}>
            {readMore ? "show less" : "show more"}
          </button>
        </p>
        <button className="delete-btn" onClick={() => onRemoveTour(id)}>
          not interested
        </button>
      </footer>
    </article>
  );
};

export default Tour;
