import { useNavigate } from 'react-router-dom';
import { ArrowLeft, SearchX } from 'lucide-react';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
            <div className="text-center space-y-5">

                <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto">
                    <SearchX size={24} className="text-gray-400" />
                </div>

                <div className="space-y-2">
                    <p className="text-6xl font-medium text-gray-900 tracking-tight">404</p>
                    <p className="text-sm font-medium text-gray-500">Page not found</p>
                    <p className="text-xs text-gray-400 max-w-xs mx-auto leading-relaxed">
                        The page you're looking for doesn't exist or has been moved.
                    </p>
                </div>

                <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                        onClick={() => navigate('/')}
                        className="inline-flex items-center gap-2 h-9 px-4 text-sm font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                        <ArrowLeft size={14} />
                        Go home
                    </button>
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center gap-2 h-9 px-4 text-sm font-medium text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        Go back
                    </button>
                </div>

            </div>
        </div>
    );
};

export default NotFound;