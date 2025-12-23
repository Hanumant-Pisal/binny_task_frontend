import useProfilePage from '../hooks/useProfilePage';
import AddMovieModal from '../components/AddMovieModal';
import ProfileTab from '../components/profile/ProfileTab';
import ManageUsersTab from '../components/profile/ManageUsersTab';
import ManageMoviesTab from '../components/profile/ManageMoviesTab';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
    const {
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
    } = useProfilePage();

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">🔒</div>
                    <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
                    <p className="text-gray-400 mb-6">Please log in to view your profile</p>
                    <Link
                        to="/login"
                        className="px-6 py-3 bg-gradient-to-r from-pink-500 to-violet-500 rounded-xl text-white font-semibold hover:from-pink-600 hover:to-violet-600 transition-all duration-300"
                    >
                        Go to Login
                    </Link>
                </div>
            </div>
        );
    }

    if (isAuthenticated && !user) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
                <div className="text-center">
                    <div className="relative mb-8">
                        <div className="w-20 h-20 border-4 border-white/20 rounded-full animate-spin">
                            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-transparent border-t-pink-500 border-r-violet-500 rounded-full animate-spin"></div>
                        </div>
                    </div>
                    <p className="text-white text-lg">Loading profile...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            <div className="container mx-auto px-4 py-8">


                <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">

                    <div className="lg:col-span-1">
                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl">

                            <div className="text-center mb-6">
                                <div className="w-24 h-24 bg-gradient-to-r from-pink-500 to-violet-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-3xl text-white font-bold">
                                        {user.username?.charAt(0).toUpperCase() || 'U'}
                                    </span>
                                </div>
                                <h2 className="text-2xl font-bold text-white mb-1">{user.username}</h2>
                                <p className="text-gray-400">{user.email}</p>

                                <div className="mt-2">
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${isAdmin
                                            ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 text-yellow-400'
                                            : 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 text-blue-400'
                                        }`}>
                                        {isAdmin ? 'Admin' : 'User'}
                                    </span>
                                </div>
                            </div>



                            <div className="mt-6 space-y-2">
                                <button
                                    onClick={() => setActiveTab('profile')}
                                    className={`w-full py-2 px-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${activeTab === 'profile'
                                            ? 'bg-gradient-to-r from-pink-500 to-violet-500 text-white'
                                            : 'bg-white/10 text-gray-300 hover:bg-white/20'
                                        }`}
                                >

                                    <span>Profile</span>
                                </button>
                                {isAdmin && (
                                    <>
                                        <button
                                            onClick={() => setActiveTab('users')}
                                            className={`w-full py-2 px-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${activeTab === 'users'
                                                    ? 'bg-gradient-to-r from-pink-500 to-violet-500 text-white'
                                                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                                                }`}
                                        >
                                            <span>👥</span>
                                            <span>Manage Users</span>
                                        </button>
                                        <button
                                            onClick={() => setActiveTab('movies')}
                                            className={`w-full py-2 px-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${activeTab === 'movies'
                                                    ? 'bg-gradient-to-r from-pink-500 to-violet-500 text-white'
                                                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                                                }`}
                                        >
                                            <span>🎬</span>
                                            <span>Manage Movies</span>
                                        </button>
                                    </>
                                )}
                            </div>


                            <div className="mt-6">
                                <button
                                    onClick={handleLogout}
                                    className="w-full py-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-400 font-medium hover:bg-red-500/30 transition-all duration-300 flex items-center justify-center space-x-2"
                                >
                                    <span>🚪</span>
                                    <span>Logout</span>
                                </button>
                            </div>
                        </div>
                    </div>


                    <div className="lg:col-span-2">

                        {activeTab === 'profile' && (
                            <ProfileTab
                                user={user}
                                isAdmin={isAdmin}
                                adminStats={adminStats}
                                isEditing={isEditing}
                                editData={editData}
                                setEditData={setEditData}
                                editLoading={editLoading}
                                editMessage={editMessage}
                                editErrors={editErrors}
                                setEditErrors={setEditErrors}
                                handleEdit={handleEdit}
                                handleSave={handleSave}
                                handleCancel={handleCancel}
                            />
                        )}

                        {activeTab === 'users' && isAdmin && (
                            <ManageUsersTab
                                users={users}
                                loading={loading}
                                handleDeleteUser={handleDeleteUser}
                            />
                        )}

                        {activeTab === 'movies' && isAdmin && (
                            <ManageMoviesTab
                                movies={movies}
                                moviesLoading={moviesLoading}
                                setShowAddMovieModal={setShowAddMovieModal}
                                handleDeleteMovie={handleDeleteMovie}
                                handleEditMovie={handleEditMovie}
                            />
                        )}
                    </div>
                </div>

                <AddMovieModal
                    show={showAddMovieModal}
                    onClose={handleCloseModal}
                    newMovie={newMovie}
                    setNewMovie={setNewMovie}
                    onSubmit={handleSubmitMovie}
                    isEditing={isEditingMovie}
                />
            </div>
        </div>
    );
};

export default ProfilePage;
