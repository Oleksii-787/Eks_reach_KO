const BASE_URL = "https://ghibliapi.vercel.app";

export const FILMS_URL = `${BASE_URL}/films`;
export const getFilmByIdUrl = (id) => `${BASE_URL}/films/${id}`;