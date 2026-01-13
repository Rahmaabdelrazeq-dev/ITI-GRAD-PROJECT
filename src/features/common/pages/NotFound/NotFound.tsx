import { useState, useEffect } from 'react';
import { Home, MapPin } from 'lucide-react';
import { Link } from 'react-router';

export default function NotFound() {
    const [rotation, setRotation] = useState(0);

    const [floatingElements] = useState(() =>
        Array.from({ length: 15 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            delay: Math.random() * 5,
        }))
    );
    useEffect(() => {
        const interval = setInterval(() => {
            setRotation((prev) => (prev + 1) % 360);
        }, 50);
        return () => clearInterval(interval);
    }, []);
    return (
        <div className="min-h-screen bg-red-950 relative overflow-hidden flex items-center justify-center p-4">
            <div className="absolute inset-0 opacity-20">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `
              linear-gradient(rgba(153, 27, 27, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(153, 27, 27, 0.3) 1px, transparent 1px)
            `,
                        backgroundSize: '50px 50px',
                        transform: `perspective(500px) rotateX(60deg) translateZ(-100px)`,
                    }}
                />
            </div>
            {floatingElements.map((elem) => (
                <div
                    key={elem.id}
                    className="absolute w-2 h-2 bg-red-800 rounded-full animate-pulse"
                    style={{
                        left: `${elem.x}%`,
                        top: `${elem.y}%`,
                        animationDelay: `${elem.delay}s`,
                        opacity: 0.4,
                    }}
                />
            ))}
            <div className="relative z-10 max-w-4xl w-full">
                <div className="text-center">
                    <div className="relative inline-block mb-8">
                        <div
                            className="w-64 h-64 md:w-80 md:h-80 mx-auto relative"
                            style={{ transform: `rotate(${rotation}deg)` }}
                        >
                            <div className="absolute inset-0 border-4 border-red-700 rounded-full opacity-60" />
                            <div className="absolute inset-4 border-4 border-red-500 rounded-full opacity-40" />
                            <div className="absolute inset-8 border-4 border-red-500 rounded-full opacity-20" />
                            <div className="absolute top-0 left-1/2 w-4 h-4 bg-red-700 rounded-full -translate-x-1/2 shadow-lg shadow-red-800" />
                            <div className="absolute bottom-0 left-1/2 w-4 h-4 bg-red-600 rounded-full -translate-x-1/2 shadow-lg shadow-red-700" />
                            <div className="absolute top-1/2 left-0 w-4 h-4 bg-red-600 rounded-full -translate-y-1/2 shadow-lg shadow-red-600" />
                            <div className="absolute top-1/2 right-0 w-4 h-4 bg-red-500 rounded-full -translate-y-1/2 shadow-lg shadow-red-500" />
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                                <h1 className="text-7xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-800 to-red-900 mb-2">
                                    404
                                </h1>
                                <div className="h-1 w-24 mx-auto bg-gradient-to-r from-transparent via-red-800 to-transparent" />
                            </div>
                        </div>
                    </div>
                    <div className="space-y-6 mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-white">
                            Lost in <span className="text-red-800">Space</span>
                        </h2>
                        <p className="text-gray-400 text-lg md:text-xl max-w-lg mx-auto">
                            The page you're searching for has drifted into the digital cosmos
                        </p>
                        <div className="flex items-center justify-center gap-2 text-red-700">
                            <MapPin className="w-5 h-5 animate-bounce" />
                            <span className="text-sm font-mono">LOCATION: UNKNOWN</span>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link to="/app">   <button className="group relative px-8 py-4 bg-red-800 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-red-800/50">
                            <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-900 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <span className="relative flex items-center gap-2">
                                <Home className="w-5 h-5" />
                                Return Home
                            </span>
                        </button></Link>
                    </div>
                    <div className="mt-16 flex justify-center gap-2">
                        {[...Array(5)].map((_, i) => (
                            <div
                                key={i}
                                className="w-2 h-2 rounded-full bg-red-800"
                                style={{
                                    animation: `pulse 2s ease-in-out infinite`,
                                    animationDelay: `${i * 0.2}s`,
                                    opacity: 0.6 - i * 0.1,
                                }}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <div className="absolute top-0 left-0 w-32 h-32 border-l-4 border-t-4 border-red-800 opacity-30" />
            <div className="absolute bottom-0 right-0 w-32 h-32 border-r-4 border-b-4 border-red-800 opacity-30" />
        </div>
    );
}
