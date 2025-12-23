const ManageMoviesTab = ({
    movies,
    moviesLoading,
    setShowAddMovieModal,
    handleDeleteMovie,
    handleEditMovie
}) => {
    return (
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-white">Movie Management</h3>
                <button
                    onClick={() => setShowAddMovieModal(true)}
                    className="px-6 py-3 bg-gradient-to-r from-pink-500 to-violet-500 rounded-xl text-white font-semibold hover:from-pink-600 hover:to-violet-600 transition-all duration-300 flex items-center space-x-2"
                >
                    <span>+</span>
                    <span>Add Movie</span>
                </button>
            </div>

            <div>
                <h4 className="text-lg font-semibold text-white mb-4">Existing Movies</h4>
                {moviesLoading ? (
                    <div className="text-center py-8">
                        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-400">Loading movies...</p>
                    </div>
                ) : movies.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-gray-400">No movies found</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {movies.map(movie => (
                            <div key={movie._id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                                <div className="flex items-center space-x-4">
                                    {movie.posterUrl && (
                                        <img
                                            src={movie.posterUrl}
                                            alt={movie.title}
                                            className="w-16 h-20 object-cover rounded-lg"
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                            }}
                                        />
                                    )}
                                    <div>
                                        <h5 className="text-white font-semibold text-lg">{movie.title}</h5>
                                        <p className="text-gray-400 text-sm">{movie.genre} • {movie.releaseYear}</p>
                                        <p className="text-gray-400 text-sm">Director: {movie.director}</p>
                                        {movie.synopsis && (
                                            <p className="text-gray-300 text-sm mt-1 max-w-md truncate">{movie.synopsis}</p>
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <button
                                        onClick={() => handleEditMovie(movie)}
                                        className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-lg text-blue-400 text-sm hover:bg-blue-500/30 transition-all duration-300"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDeleteMovie(movie._id)}
                                        className="px-3 py-1 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 text-sm hover:bg-red-500/30 transition-all duration-300"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageMoviesTab;
