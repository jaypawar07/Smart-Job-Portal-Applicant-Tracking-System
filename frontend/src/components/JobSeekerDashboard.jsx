import { useState, useEffect } from 'react';
import api from '../services/api';

const JobSeekerDashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [myApplications, setMyApplications] = useState([]);
    const [view, setView] = useState('jobs'); // 'jobs' or 'applications'
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchJobs();
        fetchApplications();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await api.get(`/jobs?query=${search}`);
            setJobs(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchApplications = async () => {
        try {
            const res = await api.get('/applications/my');
            setMyApplications(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleApply = async (jobId) => {
        const resumeUrl = prompt("Enter link to your resume (e.g., Google Drive link):");
        if (resumeUrl) {
            try {
                await api.post(`/applications/${jobId}`, { resumeUrl });
                alert("Applied successfully!");
                fetchApplications(); // refresh
            } catch (err) {
                alert(err.response?.data?.message || "Failed to apply");
            }
        }
    };

    const hasApplied = (jobId) => {
        return myApplications.some(app => app.job.id === jobId);
    };

    return (
        <div>
            <div className="flex gap-4 mb-6 border-b border-gray-200 pb-2">
                <button
                    onClick={() => setView('jobs')}
                    className={`pb-2 px-4 font-medium ${view === 'jobs' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}
                >
                    Job Feed
                </button>
                <button
                    onClick={() => setView('applications')}
                    className={`pb-2 px-4 font-medium ${view === 'applications' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}
                >
                    My Applications
                </button>
            </div>

            {view === 'jobs' ? (
                <div className="space-y-6">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Search by title or company..."
                            className="input-field"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <button onClick={fetchJobs} className="btn btn-primary">Search</button>
                    </div>

                    <div className="grid gap-4">
                        {jobs.map(job => (
                            <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 transform hover:-translate-y-1 transition-transform duration-200">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-800">{job.title}</h3>
                                        <p className="text-slate-600 font-medium">{job.company}</p>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">{job.location}</span>
                                            <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded">{job.salary}</span>
                                        </div>
                                        <p className="text-gray-500 mt-3 text-sm leading-relaxed">{job.description}</p>
                                    </div>
                                    <div className="flex flex-col items-end">
                                        {hasApplied(job.id) ? (
                                            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-medium text-sm">Applied</span>
                                        ) : (
                                            <button onClick={() => handleApply(job.id)} className="btn btn-primary text-sm">
                                                Apply Now
                                            </button>
                                        )}
                                        <span className="text-xs text-gray-400 mt-2">{job.postedDate}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="space-y-4">
                    {myApplications.length === 0 ? <p className="text-gray-500">No applications found.</p> : null}
                    {myApplications.map(app => (
                        <div key={app.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-bold text-slate-800">{app.job.title}</h3>
                                <p className="text-slate-600">{app.job.company}</p>
                                <p className="text-xs text-gray-400 mt-1">Applied on: {new Date(app.appliedAt).toLocaleDateString()}</p>
                            </div>
                            <div>
                                <span className={`px-4 py-2 rounded-full text-sm font-bold capitalize 
                                    ${app.status === 'SELECTED' ? 'bg-green-100 text-green-700' :
                                        app.status === 'REJECTED' ? 'bg-red-100 text-red-700' :
                                            'bg-blue-100 text-blue-700'}`}>
                                    {app.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default JobSeekerDashboard;
