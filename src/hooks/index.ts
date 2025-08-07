import { useEffect, useState } from "react";
import { ERROR_MASSAGES, TOURS_URL } from "../constants";
import type { TourType } from "../types";

export const useFetchTours = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [tours, setTours] = useState<TourType[] | []>([]);

  const getData = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(TOURS_URL);
      if (!response.ok) throw new Error(ERROR_MASSAGES.fetchData);
      const data = await response.json();
      setTours(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const removeTour = (id: TourType["id"]) =>
    setTours(tours.filter((tour) => tour.id !== id));

  const resetTours = () => getData();

  useEffect(() => {
    getData();
  }, []);

  return { tours, isLoading, removeTour, resetTours };
};
