const ProfileTab = ({
    user,
    isAdmin,
    adminStats,
    isEditing,
    editData,
    setEditData,
    editLoading,
    editMessage,
    editErrors,
    setEditErrors,
    handleEdit,
    handleSave,
    handleCancel
}) => {
    return (
        <div className="space-y-6">
            {isAdmin && (
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-2xl font-bold text-white flex items-center space-x-2">
                            <span>📊</span>
                            <span>Admin Dashboard</span>
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl p-6 border border-blue-500/20">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-blue-300 text-sm font-medium mb-1">Total Users</p>
                                    <p className="text-3xl font-bold text-white">{adminStats.totalUsers}</p>
                                </div>
                                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                                    <span className="text-2xl">👥</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-6 border border-purple-500/20">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-purple-300 text-sm font-medium mb-1">Total Movies</p>
                                    <p className="text-3xl font-bold text-white">{adminStats.totalMovies}</p>
                                </div>
                                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                                    <span className="text-2xl">🎬</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-white flex items-center space-x-2">
                        <span>👤</span>
                        <span>Account Information</span>
                    </h3>
                    {!isEditing && (
                        <button
                            onClick={handleEdit}
                            className="px-4 py-2 bg-gradient-to-r from-pink-500 to-violet-500 rounded-lg text-white font-medium hover:from-pink-600 hover:to-violet-600 transition-all duration-300"
                        >
                            Edit Profile
                        </button>
                    )}
                </div>

                {editMessage && (
                    <div className={`mb-4 p-3 rounded-lg ${
                        editMessage.includes('successfully')
                            ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                            : 'bg-red-500/10 border border-red-500/20 text-red-400'
                    }`}>
                        <p className="text-sm">{editMessage}</p>
                    </div>
                )}

                {isEditing ? (
                    <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Username
                            </label>
                            <input
                                type="text"
                                value={editData.username}
                                onChange={(e) => {
                                    setEditData({ ...editData, username: e.target.value });
                                    if (editErrors.username) {
                                        setEditErrors({ ...editErrors, username: '' });
                                    }
                                }}
                                className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all duration-300 ${
                                    editErrors.username
                                        ? 'border-red-500/50 focus:border-red-500/50'
                                        : 'border-white/20 focus:border-pink-500/50'
                                }`}
                                disabled={editLoading}
                            />
                            {editErrors.username && (
                                <p className="text-red-400 text-sm mt-1">{editErrors.username}</p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={editData.email}
                                onChange={(e) => {
                                    setEditData({ ...editData, email: e.target.value });
                                    if (editErrors.email) {
                                        setEditErrors({ ...editErrors, email: '' });
                                    }
                                }}
                                className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all duration-300 ${
                                    editErrors.email
                                        ? 'border-red-500/50 focus:border-red-500/50'
                                        : 'border-white/20 focus:border-pink-500/50'
                                }`}
                                disabled={editLoading}
                            />
                            {editErrors.email && (
                                <p className="text-red-400 text-sm mt-1">{editErrors.email}</p>
                            )}
                        </div>
                        <div className="flex space-x-4">
                            <button
                                type="submit"
                                disabled={editLoading}
                                className="px-6 py-3 bg-gradient-to-r from-pink-500 to-violet-500 rounded-xl text-white font-semibold hover:from-pink-600 hover:to-violet-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {editLoading ? (
                                    <div className="flex items-center space-x-2">
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        <span>Saving...</span>
                                    </div>
                                ) : (
                                    'Save Changes'
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={handleCancel}
                                disabled={editLoading}
                                className="px-6 py-3 bg-white/10 border border-white/20 rounded-xl text-white font-semibold hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">
                                    Username
                                </label>
                                <div className="p-4 bg-white/5 rounded-xl">
                                    <p className="text-white font-medium">{user.username}</p>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">
                                    Email Address
                                </label>
                                <div className="p-4 bg-white/5 rounded-xl">
                                    <p className="text-white font-medium">{user.email}</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">
                                Member Since
                            </label>
                            <div className="p-4 bg-white/5 rounded-xl">
                                <p className="text-white font-medium">
                                    {new Date().toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfileTab;
