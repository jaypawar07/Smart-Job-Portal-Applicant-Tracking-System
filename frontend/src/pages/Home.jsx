import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
            <div className="text-center space-y-6 max-w-2xl px-4">
                <h1 className="text-5xl font-extrabold text-slate-800 tracking-tight">
                    Find Your Dream <span className="text-primary">Job</span> Today
                </h1>
                <p className="text-lg text-slate-600">
                    The smartest way to find a job or recruit top talent. Join thousands of users on our platform.
                </p>

                <div className="flex gap-4 justify-center">
                    {user ? (
                        <Link to="/dashboard" className="btn btn-primary text-lg px-8 py-3">
                            Go to Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-primary text-lg px-8 py-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all">
                                Login
                            </Link>
                            <Link to="/register" className="btn btn-secondary text-lg px-8 py-3">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>

            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 px-4 max-w-6xl w-full">
                <FeatureCard
                    title="For Job Seekers"
                    desc="Search and apply for jobs with a single click. Track your applications in real-time."
                />
                <FeatureCard
                    title="For Recruiters"
                    desc="Post jobs, manage applicants, and find the perfect candidate efficiently."
                />
                <FeatureCard
                    title="Smart Matching"
                    desc="Our system matches you with the best opportunities based on your skills."
                />
            </div>
        </div>
    );
};

const FeatureCard = ({ title, desc }) => (
    <div className="bg-white p-6 rounded-xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow">
        <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
        <p className="text-slate-600">{desc}</p>
    </div>
)

export default Home;
