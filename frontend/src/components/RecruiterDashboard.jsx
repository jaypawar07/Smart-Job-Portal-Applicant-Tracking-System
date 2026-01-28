import { useState, useEffect } from 'react';
import api from '../services/api';
import { FaTrash, FaPlus } from 'react-icons/fa';

const RecruiterDashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [newJob, setNewJob] = useState({ title: '', description: '', company: '', location: '', salary: '' });

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await api.get('/jobs/my');
            setJobs(res.data);
        } catch (err) {
            console.error("Failed to fetch jobs");
        }
    };

    const handleCreateJob = async (e) => {
        e.preventDefault();
        try {
            await api.post('/jobs', newJob);
            setShowForm(false);
            setNewJob({ title: '', description: '', company: '', location: '', salary: '' });
            fetchJobs();
        } catch (err) {
            alert('Failed to create job');
        }
    };

    const handleDelete = async (id) => {
        if (confirm('Are you sure?')) {
            try {
                await api.delete(`/jobs/${id}`);
                fetchJobs();
            } catch (err) {
                alert('Failed to delete');
            }
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Recruiter Dashboard</h2>
                <button onClick={() => setShowForm(!showForm)} className="btn btn-primary flex items-center gap-2">
                    <FaPlus /> Post New Job
                </button>
            </div>

            {showForm && (
                <div className="bg-white p-6 rounded-xl shadow-lg mb-8 border border-gray-100">
                    <h3 className="text-lg font-bold mb-4">Post a Job</h3>
                    <form onSubmit={handleCreateJob} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input placeholder="Job Title" className="input-field" value={newJob.title} onChange={e => setNewJob({ ...newJob, title: e.target.value })} required />
                        <input placeholder="Company" className="input-field" value={newJob.company} onChange={e => setNewJob({ ...newJob, company: e.target.value })} required />
                        <input placeholder="Location" className="input-field" value={newJob.location} onChange={e => setNewJob({ ...newJob, location: e.target.value })} required />
                        <input placeholder="Salary" className="input-field" value={newJob.salary} onChange={e => setNewJob({ ...newJob, salary: e.target.value })} />
                        <textarea placeholder="Description" className="input-field md:col-span-2 h-32" value={newJob.description} onChange={e => setNewJob({ ...newJob, description: e.target.value })} required />
                        <button type="submit" className="btn btn-primary md:col-span-2">Submit Job</button>
                    </form>
                </div>
            )}

            <div className="grid gap-4">
                {jobs.map(job => (
                    <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                        <div>
                            <h3 className="text-xl font-bold text-slate-800">{job.title}</h3>
                            <p className="text-gray-600 font-medium">{job.company} • {job.location}</p>
                            <p className="text-gray-500 mt-2 text-sm">{job.description.substring(0, 150)}...</p>
                            <div className="mt-4 flex gap-2">
                                <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full font-medium">Posted: {job.postedDate}</span>
                                <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded-full font-medium">Salary: {job.salary}</span>
                            </div>
                        </div>
                        <button onClick={() => handleDelete(job.id)} className="text-red-400 hover:text-red-600 p-2">
                            <FaTrash />
                        </button>
                    </div>
                ))}
                {jobs.length === 0 && <p className="text-gray-500 text-center py-10">You haven't posted any jobs yet.</p>}
            </div>
        </div>
    );
};

export default RecruiterDashboard;
