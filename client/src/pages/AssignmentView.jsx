import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Upload, FileText, ArrowLeft, Loader2, Sparkles, CheckCircle } from 'lucide-react';

export default function AssignmentView() {
    const { id } = useParams();
    const [assignment, setAssignment] = useState(null);
    const [insights, setInsights] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [uploadSuccess, setUploadSuccess] = useState(false);

    useEffect(() => {
        axios.get(`/api/assignments/${id}`)
            .then(res => setAssignment(res.data))
            .catch(err => console.error(err));
    }, [id]);

    const handleUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        setUploadSuccess(false);
        const formData = new FormData();
        formData.append('file', file);

        try {
            await axios.post(`/api/assignments/${id}/upload`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setUploadSuccess(true);
            setTimeout(() => setUploadSuccess(false), 3000);
        } catch (error) {
            console.error("Upload failed", error);
            alert("Upload failed");
        } finally {
            setUploading(false);
        }
    };

    const handleAnalyze = async () => {
        setAnalyzing(true);
        setInsights(null);
        try {
            const res = await axios.post(`/api/assignments/${id}/analyze`);
            setInsights(res.data.insights);
        } catch (error) {
            console.error("Analysis failed", error);
            alert("Analysis failed. Make sure you have uploaded submissions.");
        } finally {
            setAnalyzing(false);
        }
    };

    if (!assignment) return (
        <div className="flex justify-center items-center h-64 text-slate-500">
            <Loader2 className="animate-spin mr-2" /> Loading assignment...
        </div>
    );

    return (
        <div className="animate-in fade-in duration-500">
            <Link to="/" className="text-slate-400 hover:text-white flex items-center mb-6 transition-colors">
                <ArrowLeft size={20} className="mr-1" /> Back to Dashboard
            </Link>

            <header className="mb-8">
                <h1 className="heading-xl">{assignment.title}</h1>
                <p className="text-xl text-slate-400">{assignment.description}</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column: Actions */}
                <div className="space-y-6">
                    <div className="glass-panel p-6">
                        <h3 className="heading-lg text-lg">Upload Submissions</h3>
                        <p className="text-sm text-slate-400 mb-4">Upload CSV, PDF or Text files containing student answers.</p>

                        <div className="relative group">
                            <input
                                type="file"
                                onChange={handleUpload}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                disabled={uploading}
                            />
                            <div className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center transition-colors ${uploadSuccess ? 'border-green-500 bg-green-500/10' : 'border-slate-600 group-hover:border-purple-500 group-hover:bg-purple-500/5'}`}>
                                {uploading ? (
                                    <Loader2 className="animate-spin text-purple-400 mb-2" size={32} />
                                ) : uploadSuccess ? (
                                    <CheckCircle className="text-green-500 mb-2" size={32} />
                                ) : (
                                    <Upload className="text-slate-400 group-hover:text-purple-400 mb-2" size={32} />
                                )}
                                <span className="text-sm font-medium text-slate-300">
                                    {uploading ? "Uploading..." : uploadSuccess ? "Uploaded!" : "Click to Upload"}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="glass-panel p-6">
                        <h3 className="heading-lg text-lg">AI Analysis</h3>
                        <p className="text-sm text-slate-400 mb-4">Generate insights from uploaded submissions.</p>
                        <button
                            onClick={handleAnalyze}
                            disabled={analyzing}
                            className="w-full btn-primary justify-center"
                        >
                            {analyzing ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                            {analyzing ? "Analyzing..." : "Generate Insights"}
                        </button>
                    </div>
                </div>

                {/* Right Column: Results */}
                <div className="md:col-span-2">
                    {insights ? (
                        <div className="glass-panel p-8 animate-in slide-in-from-bottom-4 duration-700">
                            <div className="flex items-center gap-2 mb-6 text-purple-400">
                                <Sparkles size={24} />
                                <h2 className="text-2xl font-bold">Analysis Results</h2>
                            </div>
                            <div className="prose prose-invert prose-lg max-w-none whitespace-pre-wrap text-slate-300">
                                {insights}
                            </div>
                        </div>
                    ) : (
                        <div className="glass-panel p-8 flex flex-col items-center justify-center text-center h-full min-h-[400px] border-dashed border-slate-700">
                            <div className="p-4 bg-slate-800 rounded-full mb-4">
                                <FileText size={48} className="text-slate-600" />
                            </div>
                            <h3 className="text-xl font-medium text-slate-300 mb-2">No Analysis Generated Yet</h3>
                            <p className="text-slate-500 max-w-sm">
                                Upload student submissions and click "Generate Insights" to see common mistakes and performance trends.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
