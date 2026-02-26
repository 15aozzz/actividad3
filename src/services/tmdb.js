const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com';

export const getPopularMovies = async () => {
  try {
    const response = await fetch(`${BASE_URL}/?s=marvel&type=movie&apikey=${API_KEY}`);
    if (!response.ok) {
      throw new Error('Error al obtener peliculas populares');
    }
    const data = await response.json();
    if (data.Response === 'False') {
      throw new Error(data.Error || 'Error al obtener peliculas populares');
    }
    return data.Search;
  } catch (error) {
    console.error('Error in getPopularMovies:', error);
    throw error;
  }
};

export const getMovieById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/?i=${id}&apikey=${API_KEY}`);
    if (!response.ok) {
      throw new Error('Error al obtener detalle de la pelicula');
    }
    const data = await response.json();
    if (data.Response === 'False') {
      throw new Error(data.Error || 'Error al obtener detalle de la pelicula');
    }
    return data;
  } catch (error) {
    console.error('Error in getMovieById:', error);
    throw error;
  }
};
