import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import RecruiterDashboard from '../components/RecruiterDashboard';
import JobSeekerDashboard from '../components/JobSeekerDashboard';
import Navbar from '../components/Navbar';
import { Navigate } from 'react-router-dom';

const Dashboard = () => {
    const { user, loading } = useContext(AuthContext);

    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" />;

    const isRecruiter = user.roles.includes('RECRUITER');
    const isAdmin = user.roles.includes('ADMIN');

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">
                {isRecruiter || isAdmin ? <RecruiterDashboard /> : <JobSeekerDashboard />}
            </div>
        </div>
    );
};

export default Dashboard;
