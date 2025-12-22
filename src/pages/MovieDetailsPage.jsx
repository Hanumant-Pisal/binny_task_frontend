import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { fetchMovieById } from '../services/movieService';
import { API_BASE_URL } from '../utils/apiConfig';
import LoadingSpinner from '../components/LoadingSpinner';

const MovieDetailsPage = () => {
    const { id } = useParams();
    const { user, isAuthenticated } = useSelector(state => state.auth);
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getMovieDetails = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchMovieById(id);
                if (data.Response === 'True') {
                    setMovie(data);
                } else {
                    setError(data.Error || 'Movie not found');
                }
            } catch (err) {
                setError('Failed to fetch movie details');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            getMovieDetails();
        }
    }, [id]);



    if (loading) return <LoadingSpinner />;
    
    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">😞</div>
                    <h2 className="text-2xl font-bold text-white mb-2">Movie Not Found</h2>
                    <p className="text-gray-400 mb-6">{error}</p>
                    <Link 
                        to="/movies" 
                        className="px-6 py-3 bg-gradient-to-r from-pink-500 to-violet-500 rounded-xl text-white font-semibold hover:from-pink-600 hover:to-violet-600 transition-all duration-300"
                    >
                        Back to Movies
                    </Link>
                </div>
            </div>
        );
    }

    if (!movie) return null;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            <div className="container mx-auto px-4 py-6">
               
                <Link 
                    to="/movies" 
                    className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-300 mb-8"
                >
                    <span>←</span>
                    <span>Back to Movies</span>
                </Link>

                <div className="grid lg:grid-cols-4 gap-6">
                    
                    <div className="lg:col-span-1">
                        <div className="sticky top-8">
                            {movie.Poster && movie.Poster !== 'N/A' ? (
                                <img 
                                    src={movie.Poster} 
                                    alt={movie.Title} 
                                    className="w-full rounded-2xl shadow-2xl"
                                />
                            ) : (
                                <div className="w-full aspect-[3/4] bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center">
                                    <span className="text-8xl opacity-50">🎬</span>
                                </div>
                            )}
                        </div>
                    </div>

                    
                    <div className="lg:col-span-3">
                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                            
                            <div className="mb-4">
                                <h1 className="text-3xl font-bold text-white mb-2">{movie.Title}</h1>
                                <div className="flex items-center space-x-4 text-gray-400">
                                    {movie.Year && <span>{movie.Year}</span>}
                                    {movie.Rated && <span className="px-2 py-1 bg-white/10 rounded text-xs">{movie.Rated}</span>}
                                </div>
                            </div>

                           
                            <div className="flex items-center space-x-6 mb-4">
                                {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                                    <div className="flex items-center space-x-2">
                                        <span className="text-yellow-400 text-xl">⭐</span>
                                        <span className="text-white font-semibold">{movie.imdbRating}/10</span>
                                        <span className="text-gray-400 text-sm">({movie.imdbVotes} votes)</span>
                                    </div>
                                )}
                                {movie.Genre && (
                                    <div className="flex flex-wrap gap-2">
                                        {movie.Genre.split(', ').map((genre, index) => (
                                            <span 
                                                key={index}
                                                className="px-2 py-1 bg-gradient-to-r from-pink-500/20 to-violet-500/20 rounded-lg text-white text-xs border border-white/10"
                                            >
                                                {genre}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>

                           
                            {movie.Plot && movie.Plot !== 'N/A' && (
                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold text-white mb-2">Plot</h3>
                                    <p className="text-gray-300 leading-relaxed">{movie.Plot}</p>
                                </div>
                            )}

                            
                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                                {movie.Director && movie.Director !== 'N/A' && (
                                    <div>
                                        <h4 className="text-base font-semibold text-white mb-1">Director</h4>
                                        <p className="text-gray-300">{movie.Director}</p>
                                    </div>
                                )}
                                {movie.Actors && movie.Actors !== 'N/A' && (
                                    <div>
                                        <h4 className="text-base font-semibold text-white mb-1">Cast</h4>
                                        <p className="text-gray-300">{movie.Actors}</p>
                                    </div>
                                )}
                                {movie.Writer && movie.Writer !== 'N/A' && (
                                    <div>
                                        <h4 className="text-base font-semibold text-white mb-1">Writer</h4>
                                        <p className="text-gray-300">{movie.Writer}</p>
                                    </div>
                                )}
                                {movie.Language && movie.Language !== 'N/A' && (
                                    <div>
                                        <h4 className="text-base font-semibold text-white mb-1">Language</h4>
                                        <p className="text-gray-300">{movie.Language}</p>
                                    </div>
                                )}
                            </div>

                           
                            {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
                                <div className="mb-4">
                                    <h4 className="text-base font-semibold text-white mb-1">Box Office</h4>
                                    <p className="text-gray-300">{movie.BoxOffice}</p>
                                </div>
                            )}

                           
                            <div className="flex items-center space-x-4">
                                {movie.imdbID && (
                                    <a 
                                        href={`https://www.imdb.com/title/${movie.imdbID}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2 bg-yellow-600/20 border border-yellow-500/30 rounded-lg text-yellow-400 font-semibold hover:bg-yellow-600/30 transition-all duration-300"
                                    >
                                        View on IMDb
                                    </a>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetailsPage;
