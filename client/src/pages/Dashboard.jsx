import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Plus, FileText, ArrowRight } from 'lucide-react';

export default function Dashboard() {
    const [assignments, setAssignments] = useState([]);

    useEffect(() => {
        // Check if API is running, otherwise use mock data for UI dev
        axios.get('/api/assignments')
            .then(res => setAssignments(res.data))
            .catch(() => {
                console.log("Using mock data");
                setAssignments([
                    { id: '1', title: 'History Assignment 1', description: 'Analysis of WWII causes', createdAt: new Date().toISOString() }
                ]);
            });
    }, []);

    const handleCreateAssignment = async () => {
        const title = window.prompt("Enter Assignment Title:");
        if (!title) return;
        const description = window.prompt("Enter Description (Optional):") || "";

        try {
            const res = await axios.post('/api/assignments', { title, description });
            setAssignments(prev => [...prev, res.data]);
        } catch (error) {
            console.error("Failed to create assignment", error);
            alert("Failed to create assignment. Ensure backend is running.");
        }
    };

    return (
        <div>
            <header className="mb-8 flex justify-between items-end">
                <div>
                    <h1 className="heading-xl">Dashboard</h1>
                    <p className="text-slate-400 text-lg">Manage your classes and assignments.</p>
                </div>
                <button onClick={handleCreateAssignment} className="btn-primary">
                    <Plus size={20} />
                    New Assignment
                </button>
            </header>

            <div className="card-grid">
                {assignments.map(a => (
                    <Link key={a.id} to={`/assignment/${a.id}`} className="glass-panel p-6 hover:border-purple-500/50 transition-colors group text-decoration-none">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400 group-hover:bg-purple-500/20 transition-colors">
                                <FileText size={24} />
                            </div>
                            <span className="text-xs text-slate-500 font-mono">{new Date(a.createdAt).toLocaleDateString()}</span>
                        </div>
                        <h3 className="heading-lg text-xl mb-2 group-hover:text-purple-300 transition-colors">{a.title}</h3>
                        <p className="text-slate-400 text-sm mb-4 line-clamp-2">{a.description}</p>

                        <div className="flex items-center text-sm text-cyan-400 font-medium">
                            View Analysis <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
