import { Users, Code2, Layers } from 'lucide-react';

const stack = [
    { name: 'React 19', desc: 'UI library for building components' },
    { name: 'React Router', desc: 'Client-side routing' },
    { name: 'React Hook Form', desc: 'Performant form handling' },
    { name: 'Axios', desc: 'HTTP client for API calls' },
    { name: 'React Hot Toast', desc: 'Beautiful toast notifications' },
    { name: 'Tailwind CSS v4', desc: 'Utility-first styling' },
    { name: 'Lucide React', desc: 'Clean icon library' },
];

const About = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-16">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">

                {/* Header */}
                <div className="text-center space-y-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
                        <Code2 size={12} /> About this app
                    </span>
                    <h1 className="text-3xl font-medium text-gray-900 tracking-tight">
                        What is Person CRUD?
                    </h1>
                    <p className="text-sm text-gray-400 max-w-lg mx-auto leading-relaxed">
                        A simple full-stack app to manage people records — built with a modern React frontend and a REST API backend.
                    </p>
                </div>

                {/* About card */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm space-y-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                            <Layers size={16} className="text-blue-600" />
                        </div>
                        <p className="text-sm font-medium text-gray-900">What it does</p>
                        <p className="text-xs text-gray-400 leading-relaxed">
                            Allows users to create, read, update, and delete people records. Each person has a first name and last name stored in a backend database via REST API.
                        </p>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm space-y-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                            <Users size={16} className="text-blue-600" />
                        </div>
                        <p className="text-sm font-medium text-gray-900">Who it's for</p>
                        <p className="text-xs text-gray-400 leading-relaxed">
                            Built as a learning project to practice full-stack development — connecting a React frontend to a .NET backend with clean UI patterns.
                        </p>
                    </div>
                </div>

                {/* Tech stack */}
                <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-5">Tech stack</p>
                    <div className="divide-y divide-gray-50">
                        {stack.map((item, i) => (
                            <div key={i} className="flex items-center justify-between py-3">
                                <span className="text-sm font-medium text-gray-900">{item.name}</span>
                                <span className="text-xs text-gray-400">{item.desc}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default About;