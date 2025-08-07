import { CONTENT } from "../constants";

type ResetTourProps = {
  resetTours: () => void;
};

export const ResetTour = ({ resetTours }: ResetTourProps) => {
  return (
    <button className="btn btn-block" onClick={() => resetTours()}>
      {CONTENT.resetTours}
    </button>
  );
};
