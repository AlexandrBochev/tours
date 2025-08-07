import { useState } from "react";
import { CONTENT } from "../constants";
import type { TourType } from "../types";
import { cutString } from "../utils";

type TourProps = TourType & {
  removeTour: (id: TourType['id']) => void
}

export const Tour = ({ id, name, info, image, price, removeTour }: TourProps) => {
  const [isCut, setIsCut] = useState(true)
  return (
    <article className="single-tour">
      <img src={image} alt={name} className="img" />
      <span className="tour-price">${price}</span>
      <div className="tour-info">
        <h5>{name}</h5>
        <p>
          {isCut ? `${info.substring(0, CONTENT.charLimit)}...` : info}
          {/* {isCut ? cutString(info, CONTENT.charLimit) : info} */}
        </p>
        <button className="btn info-btn" onClick={() => setIsCut(!isCut)}>
          {isCut ? CONTENT.showMore : CONTENT.showLess}
        </button>
        <button className="btn delete-btn btn-block" onClick={() => removeTour(id)}>
          {CONTENT.notInterested}
        </button>
      </div>
    </article>
  );
};
