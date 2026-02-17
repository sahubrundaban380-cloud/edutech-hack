import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AssignmentView from './pages/AssignmentView';

function App() {
    return (
        <div className="min-h-screen">
            <nav className="p-4 border-b border-white/10 glass-panel m-4 flex justify-between items-center sticky top-4 z-10">
                <Link to="/" className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 decoration-none">
                    TeacherAI
                </Link>
                <div className="flex gap-4">
                    <Link to="/" className="text-sm font-semibold hover:text-white text-slate-400 transition-colors">Dashboard</Link>
                </div>
            </nav>
            <main className="container">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/assignment/:id" element={<AssignmentView />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
