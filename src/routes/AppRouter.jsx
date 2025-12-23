import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Lazy load pages
const HomePage = lazy(() => import('../pages/HomePage'));
const MovieListPage = lazy(() => import('../pages/MoveListPage'));
const MovieDetailsPage = lazy(() => import('../pages/MovieDetailsPage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const ProfilePage = lazy(() => import('../pages/ProfilePage'));
const LoginPage = lazy(() => import('../pages/LoginPage'));
const RegisterPage = lazy(() => import('../pages/RegisterPage'));

const AppRouter = () => (
    <Router>
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <Routes>
                    <Route path="/" element={<Suspense fallback={<LoadingSpinner />}><HomePage /></Suspense>} />
                    <Route path="/movies" element={<Suspense fallback={<LoadingSpinner />}><MovieListPage /></Suspense>} />
                    <Route path="/movies/:id" element={<Suspense fallback={<LoadingSpinner />}><MovieDetailsPage /></Suspense>} />
                    <Route path="/about" element={<Suspense fallback={<LoadingSpinner />}><AboutPage /></Suspense>} />
                    <Route path="/profile" element={<Suspense fallback={<LoadingSpinner />}><ProfilePage /></Suspense>} />
                    <Route path="/login" element={<Suspense fallback={<LoadingSpinner />}><LoginPage /></Suspense>} />
                    <Route path="/register" element={<Suspense fallback={<LoadingSpinner />}><RegisterPage /></Suspense>} />
                </Routes>
            </main>
            <Footer />
        </div>
    </Router>
);

export default AppRouter;
