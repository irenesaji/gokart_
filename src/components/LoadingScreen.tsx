export default function LoadingScreen({text}: {text?: string}) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 flex items-center justify-center">
        <div className="text-center space-y-8">
          {/* Animated VGO Racing Logo/Text */}
          <div className="relative">
            <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text animate-pulse">
              VGO
            </h1>
            <p className="text-2xl md:text-3xl text-white font-light tracking-wider mt-2">
              Racing
            </p>
          </div>
          
          {/* Loading Spinner */}
          <div className="relative w-24 h-24 mx-auto">
            <div className="absolute inset-0 border-4 border-red-500/30 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-transparent border-t-red-500 rounded-full animate-spin"></div>
          </div>
          
          {/* Loading Text */}
          <div className="space-y-2">
            <p className="text-xl text-white/90 animate-pulse">
              {text || "Loading..."}
            </p>
            <p className="text-sm text-gray-400">
              Preparing your racing experience
            </p>
          </div>
          
          {/* Animated Dots */}
          <div className="flex justify-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-3 h-3 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    );
}