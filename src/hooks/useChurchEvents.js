import { useEffect, useState } from "react";
import AxiosInstance from "../components/axios";

const useChurchEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    AxiosInstance.get("/events/", { signal: controller.signal })
      .then(({ data }) => {
        if (!Array.isArray(data)) {
          throw new TypeError("The events response must be an array.");
        }
        if (isMounted) setEvents(data);
      })
      .catch((requestError) => {
        if (!isMounted || controller.signal.aborted) return;
        console.error("Unable to load church events.", requestError);
        setError("We couldn't load events right now. Please try again later.");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  return { events, loading, error };
};

export default useChurchEvents;
