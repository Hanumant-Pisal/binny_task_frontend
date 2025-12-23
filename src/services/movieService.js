import axios from 'axios';
import { API_BASE_URL, OMDB_API_KEY, OMDB_BASE_URL } from '../utils/apiConfig';
import { apiCache } from '../utils/apiCache';


export const searchMovies = async (searchTerm, page = 1) => {
    const cacheKey = `search_${searchTerm}_${page}`;
    const cached = apiCache.get(cacheKey);
    if (cached) return cached;
    
    try {
        const response = await axios.get(`${OMDB_BASE_URL}/?s=${searchTerm}&page=${page}&apikey=${OMDB_API_KEY}`);
        apiCache.set(cacheKey, response.data);
        return response.data;
    } catch (error) {
        throw new Error('Failed to search movies');
    }
};

export const fetchMovieById = async (imdbID) => {
    const cacheKey = `movie_${imdbID}`;
    const cached = apiCache.get(cacheKey);
    if (cached) return cached;
    
    try {
        const response = await axios.get(`${OMDB_BASE_URL}/?i=${imdbID}&apikey=${OMDB_API_KEY}`);
        apiCache.set(cacheKey, response.data);
        return response.data;
    } catch (error) {
        throw new Error('Failed to fetch movie details');
    }
};


export const fetchMovies = () =>
    axios.get(`${API_BASE_URL}/movies/movies`);

export const getMovies = async () => {
    try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${API_BASE_URL}/movies/movies`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.data;
    } catch (error) {
        throw new Error('Failed to fetch movies');
    }
};

export const deleteMovie = async (movieId) => {
    try {
        const token = localStorage.getItem('token');
        const response = await axios.delete(`${API_BASE_URL}/admin/movies/${movieId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.data;
    } catch (error) {
        throw new Error('Failed to delete movie');
    }
};

export const getTrendingMovies = async () => {
    const cacheKey = 'trending_movies';
    const cached = apiCache.get(cacheKey);
    if (cached) return cached;
    
    try {
        const trendingSearches = ['batman', 'avengers', 'inception', 'interstellar', 'joker'];
        const randomSearch = trendingSearches[Math.floor(Math.random() * trendingSearches.length)];
        const response = await axios.get(`${OMDB_BASE_URL}/?s=${randomSearch}&apikey=${OMDB_API_KEY}`);
        
        if (response.data.Response === 'True') {
            // Limit to 5 movies for trending section
            const movies = response.data.Search.slice(0, 5);
            const detailedMovies = await Promise.all(
                movies.map(async (movie) => {
                    try {
                        const details = await fetchMovieById(movie.imdbID);
                        return details;
                    } catch (error) {
                        return movie; 
                    }
                })
            );
            apiCache.set(cacheKey, detailedMovies);
            return detailedMovies;
        }
        return [];
    } catch (error) {
        throw new Error('Failed to fetch trending movies');
    }
};