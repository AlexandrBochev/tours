import { CONTENT } from "../constants";
import { useFetchTours } from "../hooks";
import { Heading } from "./Heading";
import { Loading } from "./Loading";
import { ResetTour } from "./ResetTour";
import { Tour } from "./Tour";

export const Tours = () => {
  const { tours, isLoading, removeTour, resetTours } = useFetchTours();
  const numberOfTours = tours.length
  if (isLoading) return <Loading />;
  return (
    <>
      <Heading />
      {!numberOfTours && (
        <>
          <h5 className="title" style={{ margin: "1.25rem"}}>{CONTENT.noTours}</h5>
          <ResetTour resetTours={resetTours} />
        </>
      )}
      <section className="tours">
        {tours?.map((tour) => (
          <Tour key={tour.id} {...tour} removeTour={removeTour} />
        ))}
      </section>
    </>
  );
};
