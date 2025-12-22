const ManageUsersTab = ({
    users,
    loading,
    handleDeleteUser
}) => {
    return (
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-6">User Management</h3>
            {loading ? (
                <div className="text-center py-8">
                    <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-400">Loading users...</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {users.map(user => (
                        <div key={user._id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-violet-500 rounded-full flex items-center justify-center">
                                    <span className="text-white font-bold">{user.username?.charAt(0).toUpperCase()}</span>
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold">{user.username}</h4>
                                    <p className="text-gray-400 text-sm">{user.email}</p>
                                    <span className={`text-xs px-2 py-1 rounded-full ${
                                        user.role === 'admin'
                                            ? 'bg-yellow-500/20 text-yellow-400'
                                            : 'bg-blue-500/20 text-blue-400'
                                    }`}>
                                        {user.role || 'user'}
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <button
                                    onClick={() => handleDeleteUser(user._id)}
                                    className="px-3 py-1 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 text-sm hover:bg-red-500/30 transition-all duration-300"
                                    disabled={user.role === 'admin'}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ManageUsersTab;
