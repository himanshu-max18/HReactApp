import { Users, Plus, Pencil, Trash2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const features = [
    {
        icon: <Plus size={18} className="text-blue-600" />,
        title: 'Add People',
        desc: 'Quickly add new people to your records with first and last name.',
    },
    {
        icon: <Pencil size={18} className="text-blue-600" />,
        title: 'Edit Anytime',
        desc: 'Update any person\'s details instantly with inline editing.',
    },
    {
        icon: <Trash2 size={18} className="text-blue-600" />,
        title: 'Safe Delete',
        desc: 'Remove records with a confirmation prompt so nothing is deleted by accident.',
    },
];

const stats = [
    { label: 'Fast & Lightweight', value: 'React 19' },
    { label: 'API Integration', value: 'Axios' },
    { label: 'Form Handling', value: 'Hook Form' },
    { label: 'Notifications', value: 'Hot Toast' },
];

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 py-16">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-16">

                {/* Hero */}
                <div className="text-center space-y-5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
                        <Users size={12} /> Person CRUD App
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-medium text-gray-900 tracking-tight leading-tight">
                        Manage people,<br />
                        <span className="text-gray-400">simply and cleanly.</span>
                    </h1>
                    <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
                        A minimal CRUD app to add, edit, and remove people from your records. Built with React, Axios, and a clean UI.
                    </p>
                    <div className="flex items-center justify-center gap-3 pt-2">
                        <button
                            onClick={() => navigate('/person')}
                            className="inline-flex items-center gap-2 h-10 px-5 text-sm font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors"
                        >
                            Get started
                            <ArrowRight size={14} />
                        </button>
                        <button
                            onClick={() => navigate('/about')}
                            className="inline-flex items-center gap-2 h-10 px-5 text-sm font-medium text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            Learn more
                        </button>
                    </div>
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {features.map((f, i) => (
                        <div key={i} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm space-y-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                                {f.icon}
                            </div>
                            <p className="text-sm font-medium text-gray-900">{f.title}</p>
                            <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Stats / Tech Stack */}
                <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-5">Built with</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                        {stats.map((s, i) => (
                            <div key={i} className="space-y-1">
                                <p className="text-base font-medium text-gray-900">{s.value}</p>
                                <p className="text-xs text-gray-400">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center space-y-3">
                    <p className="text-sm text-gray-400">Ready to manage your people?</p>
                    <button
                        onClick={() => navigate('/person')}
                        className="inline-flex items-center gap-2 h-10 px-6 text-sm font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                        Go to People <ArrowRight size={14} />
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Home;