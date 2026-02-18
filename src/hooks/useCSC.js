import { useEffect, useState } from "react";
import axios from "axios";

export const useCSC = (country, state) => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://countriesnow.space/api/v0.1/countries/positions")
      .then((res) => setCountries(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!country) return;
    setLoading(true);
    axios
      .post("https://countriesnow.space/api/v0.1/countries/states", { country })
      .then((res) => setStates(res.data.data.states))
      .finally(() => setLoading(false));
  }, [country]);

  useEffect(() => {
    if (!country || !state) return;
    setLoading(true);
    axios
      .post(
        "https://countriesnow.space/api/v0.1/countries/state/cities",
        { country, state }
      )
      .then((res) => setCities(res.data.data))
      .finally(() => setLoading(false));
  }, [country, state]);

  return { countries, states, cities, loading };
};
