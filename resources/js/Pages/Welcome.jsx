import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

export default function Test({ serverMessage }) {
    const [count, setCount] = useState(0);

    return (
        <>
            <Head title="Test Page" />
            
            <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500">
                <div className="container mx-auto px-4 py-16">
                    <div className="max-w-4xl mx-auto">
                        
                        {/* Header */}
                        <div className="bg-white rounded-lg shadow-2xl p-8 mb-6">
                            <h1 className="text-4xl font-bold text-gray-800 mb-4">
                                🚀 Everything is Working!
                            </h1>
                            <p className="text-gray-600">
                                Let's test all the components of your stack
                            </p>
                        </div>

                        {/* Laravel Test */}
                        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                            <h2 className="text-2xl font-bold text-green-600 mb-3 flex items-center">
                                ✅ Laravel
                            </h2>
                            <p className="text-gray-700">
                                Message from Laravel: <span className="font-semibold text-green-600">{serverMessage}</span>
                            </p>
                        </div>

                        {/* React Test */}
                        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                            <h2 className="text-2xl font-bold text-blue-600 mb-3 flex items-center">
                                ✅ React
                            </h2>
                            <p className="text-gray-700 mb-4">
                                React state management is working! Click the button:
                            </p>
                            <button 
                                onClick={() => setCount(count + 1)}
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105"
                            >
                                Count: {count}
                            </button>
                        </div>

                        {/* Inertia Test */}
                        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                            <h2 className="text-2xl font-bold text-indigo-600 mb-3 flex items-center">
                                ✅ Inertia.js
                            </h2>
                            <p className="text-gray-700 mb-4">
                                Navigation without page reload:
                            </p>
                            <div className="space-x-4">
                                <Link 
                                    href="/" 
                                    className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition duration-200"
                                >
                                    Go Home
                                </Link>
                                <Link 
                                    href="/about" 
                                    className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition duration-200"
                                >
                                    Go About
                                </Link>
                                <Link 
                                    href="/test" 
                                    className="inline-block bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded transition duration-200"
                                >
                                    Reload Test
                                </Link>
                            </div>
                        </div>

                        {/* Tailwind Test */}
                        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg shadow-lg p-6 mb-6">
                            <h2 className="text-2xl font-bold text-white mb-3 flex items-center">
                                ✅ Tailwind CSS
                            </h2>
                            <p className="text-white mb-4">
                                Gradients, hover effects, responsive design - all working!
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded p-4 text-white text-center hover:bg-opacity-30 transition">
                                    <div className="text-3xl mb-2">🎨</div>
                                    <div className="font-semibold">Colors</div>
                                </div>
                                <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded p-4 text-white text-center hover:bg-opacity-30 transition">
                                    <div className="text-3xl mb-2">📱</div>
                                    <div className="font-semibold">Responsive</div>
                                </div>
                                <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded p-4 text-white text-center hover:bg-opacity-30 transition">
                                    <div className="text-3xl mb-2">✨</div>
                                    <div className="font-semibold">Effects</div>
                                </div>
                            </div>
                        </div>

                        {/* Success Message */}
                        <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
                            <div className="flex items-center">
                                <div className="text-4xl mr-4">🎉</div>
                                <div>
                                    <h3 className="text-xl font-bold text-green-800 mb-1">
                                        Congratulations!
                                    </h3>
                                    <p className="text-green-700">
                                        Your Laravel 10 + React + Inertia.js + Tailwind CSS stack is fully operational!
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}