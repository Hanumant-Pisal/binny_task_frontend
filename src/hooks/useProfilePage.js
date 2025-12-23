import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCredentials } from '../redux/slices/authSlice';
import { API_BASE_URL } from '../utils/apiConfig';
import { deleteMovie, getMovies } from '../services/movieService';

const useProfilePage = () => {
    const { user, isAuthenticated } = useSelector(state => state.auth);
    const dispatch = useDispatch();

    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({
        username: user?.username || '',
        email: user?.email || ''
    });
    const [editLoading, setEditLoading] = useState(false);
    const [editMessage, setEditMessage] = useState('');
    const [editErrors, setEditErrors] = useState({});

    const [activeTab, setActiveTab] = useState('profile');
    const [users, setUsers] = useState([]);
    const [adminStats, setAdminStats] = useState({
        totalUsers: 0,
        totalMovies: 0
    });
    const [loading, setLoading] = useState(false);

    const [newMovie, setNewMovie] = useState({
        title: '',
        genre: '',
        releaseYear: '',
        director: '',
        synopsis: '',
        posterUrl: ''
    });
    const [movies, setMovies] = useState([]);
    const [moviesLoading, setMoviesLoading] = useState(false);
    const [showAddMovieModal, setShowAddMovieModal] = useState(false);
    const [isEditingMovie, setIsEditingMovie] = useState(false);
    const [editingMovieId, setEditingMovieId] = useState(null);

    const [userStats, setUserStats] = useState({
        moviesWatched: 0
    });
    const [statsLoading, setStatsLoading] = useState(false);

    const isAdmin = user?.role === 'admin';

    const handleLogout = useCallback(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userData');
        window.location.href = '/';
    }, []);

    const handleEdit = useCallback(() => {
        setIsEditing(true);
        setEditData({
            username: user?.username || '',
            email: user?.email || ''
        });
    }, [user]);

    const handleCancel = useCallback(() => {
        setIsEditing(false);
        setEditData({
            username: user?.username || '',
            email: user?.email || ''
        });
        setEditErrors({});
        setEditMessage('');
    }, [user]);

    const handleSave = useCallback(async () => {
        setEditLoading(true);
        setEditMessage('');
        setEditErrors({});

        const errors = {};
        if (!editData.username.trim()) {
            errors.username = 'Username is required';
        }
        if (!editData.email.trim()) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(editData.email)) {
            errors.email = 'Please enter a valid email address';
        }

        if (Object.keys(errors).length > 0) {
            setEditErrors(errors);
            setEditLoading(false);
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_BASE_URL}/users/update/${user.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    username: editData.username,
                    email: editData.email
                })
            });

            const data = await response.json();

            if (response.ok) {
                const updatedUser = { ...user, username: editData.username, email: editData.email };
                dispatch(setCredentials({ user: updatedUser, token }));
                localStorage.setItem('userData', JSON.stringify(updatedUser));
                setEditMessage('Profile updated successfully!');
                setIsEditing(false);
                setTimeout(() => setEditMessage(''), 3000);
            } else {
                setEditMessage(data.message || 'Failed to update profile');
            }
        } catch (error) {
            setEditMessage('Network error. Please try again.');
        } finally {
            setEditLoading(false);
        }
    }, [dispatch, editData.email, editData.username, user]);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const storedUserData = localStorage.getItem('userData');

        if (token && isAuthenticated && !user && storedUserData) {
            try {
                const storedUser = JSON.parse(storedUserData);
                dispatch(setCredentials({ user: storedUser, token }));
            } catch (error) {
                console.error('Error parsing stored user data:', error);

                localStorage.removeItem('token');
                localStorage.removeItem('userId');
                localStorage.removeItem('userRole');
                localStorage.removeItem('userData');
                window.location.href = '/login';
            }
        }
    }, [dispatch, isAuthenticated, user]);

    const fetchMovies = useCallback(async () => {
        setMoviesLoading(true);
        try {
            const response = await getMovies();
            const moviesData = response?.movies || response || [];
            setMovies(Array.isArray(moviesData) ? moviesData : []);
        } catch (error) {
            console.error('Failed to fetch movies:', error);
            setMovies([]);
        } finally {
            setMoviesLoading(false);
        }
    }, []);

    const fetchAdminData = useCallback(async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');

            const statsResponse = await fetch(`${API_BASE_URL}/admin/stats`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (statsResponse.ok) {
                const statsData = await statsResponse.json();
                setAdminStats(statsData.data || statsData);
            }

            if (activeTab === 'users') {
                const response = await fetch(`${API_BASE_URL}/admin/users`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setUsers(data.data?.users || data.users || []);
                }
            }

            if (activeTab === 'movies') {
                fetchMovies();
            }
        } catch (error) {
            console.error('Failed to fetch admin data:', error);
        } finally {
            setLoading(false);
        }
    }, [activeTab, fetchMovies]);

    const fetchUserStats = useCallback(async () => {
        setStatsLoading(true);
        try {
            const statsResponse = await fetch(`${API_BASE_URL}/users/${user.id}/stats`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });

            if (statsResponse.ok) {
                const statsData = await statsResponse.json();
                setUserStats({
                    moviesWatched: statsData.moviesWatched || 0
                });
            }
        } catch (error) {
            console.error('Failed to fetch user stats:', error);
        } finally {
            setStatsLoading(false);
        }
    }, [user]);

    useEffect(() => {
        if (isAdmin) {
            fetchAdminData();
        }
    }, [fetchAdminData, isAdmin]);

    useEffect(() => {
        if (user && !isAdmin) {
            fetchUserStats();
        }
    }, [fetchUserStats, isAdmin, user]);

    const handleDeleteUser = useCallback(async (userId) => {
        if (!confirm('Are you sure you want to delete this user?')) return;

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_BASE_URL}/admin/users/${userId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                setUsers(prevUsers => prevUsers.filter(u => u._id !== userId));
            }
        } catch (error) {
            console.error('Failed to delete user:', error);
        }
    }, []);

    const handleDeleteMovie = useCallback(async (movieId) => {
        if (!confirm('Are you sure you want to delete this movie?')) return;

        try {
            await deleteMovie(movieId);
            setMovies(prevMovies => prevMovies.filter(movie => movie._id !== movieId));
            alert('Movie deleted successfully!');
        } catch (error) {
            console.error('Failed to delete movie:', error);
            alert('Failed to delete movie. Please try again.');
        }
    }, []);

    const handleAddMovie = useCallback(async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_BASE_URL}/movies/movies`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(newMovie)
            });

            if (response.ok) {
                setNewMovie({
                    title: '',
                    genre: '',
                    releaseYear: '',
                    director: '',
                    synopsis: '',
                    posterUrl: ''
                });
                setShowAddMovieModal(false);
                alert('Movie added successfully!');
                fetchMovies();
            }
        } catch (error) {
            console.error('Failed to add movie:', error);
        }
    }, [fetchMovies, newMovie]);

    const handleEditMovie = useCallback((movie) => {
        setIsEditingMovie(true);
        setEditingMovieId(movie._id);
        setNewMovie({
            title: movie.title,
            genre: movie.genre,
            releaseYear: movie.releaseYear,
            director: movie.director,
            synopsis: movie.synopsis,
            posterUrl: movie.posterUrl
        });
        setShowAddMovieModal(true);
    }, []);

    const handleUpdateMovie = useCallback(async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_BASE_URL}/movies/${editingMovieId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(newMovie)
            });

            if (response.ok) {
                setNewMovie({
                    title: '',
                    genre: '',
                    releaseYear: '',
                    director: '',
                    synopsis: '',
                    posterUrl: ''
                });
                setShowAddMovieModal(false);
                setIsEditingMovie(false);
                setEditingMovieId(null);
                alert('Movie updated successfully!');
                fetchMovies();
            }
        } catch (error) {
            console.error('Failed to update movie:', error);
        }
    }, [fetchMovies, newMovie, editingMovieId]);

    const handleSubmitMovie = useCallback((e) => {
        if (isEditingMovie) {
            handleUpdateMovie(e);
        } else {
            handleAddMovie(e);
        }
    }, [isEditingMovie, handleUpdateMovie, handleAddMovie]);

    const handleCloseModal = useCallback(() => {
        setShowAddMovieModal(false);
        setIsEditingMovie(false);
        setEditingMovieId(null);
        setNewMovie({
            title: '',
            genre: '',
            releaseYear: '',
            director: '',
            synopsis: '',
            posterUrl: ''
        });
    }, []);

    return {
        user,
        isAuthenticated,
        isAdmin,

        activeTab,
        setActiveTab,

        isEditing,
        editData,
        setEditData,
        editLoading,
        editMessage,
        editErrors,
        setEditErrors,

        users,
        adminStats,
        loading,

        newMovie,
        setNewMovie,
        movies,
        moviesLoading,
        showAddMovieModal,
        setShowAddMovieModal,
        isEditingMovie,
        editingMovieId,

        userStats,
        statsLoading,

        handleLogout,
        handleEdit,
        handleSave,
        handleCancel,
        handleDeleteUser,
        handleDeleteMovie,
        handleAddMovie,
        handleEditMovie,
        handleSubmitMovie,
        handleCloseModal
    };
};

export default useProfilePage;
