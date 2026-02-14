import { Heart } from 'lucide-react';

function App() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
  );

  return (
    <div className="relative min-h-screen w-full bg-white overflow-hidden">
      {/* Heart-filled background layers */}
      <div className="hearts-background">
        <div className="hearts-pattern-layer" />
        <div className="hearts-confetti-layer" />
        <div className="hearts-overlay-layer" />
      </div>

      {/* Main content */}
      <main className="content-layer flex flex-col items-center justify-center min-h-screen px-4 py-12">
        <div className="text-center space-y-8 max-w-5xl mx-auto">
          {/* Decorative hearts above */}
          <div className="flex justify-center gap-4 mb-4">
            <Heart className="decorative-heart w-8 h-8 md:w-10 md:h-10 fill-current" />
            <Heart className="decorative-heart w-10 h-10 md:w-12 md:h-12 fill-current" style={{ animationDelay: '0.3s' }} />
            <Heart className="decorative-heart w-8 h-8 md:w-10 md:h-10 fill-current" style={{ animationDelay: '0.6s' }} />
          </div>

          {/* Main headline */}
          <h1 className="headline-font gradient-text text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-tight tracking-tight">
            Happy Valentine Day
          </h1>

          {/* Decorative subtext */}
          <p className="body-font text-lg sm:text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Celebrating love, joy, and all the beautiful moments that make our hearts flutter
          </p>

          {/* Decorative hearts below */}
          <div className="flex justify-center gap-4 mt-8">
            <Heart className="decorative-heart w-6 h-6 md:w-8 md:h-8 fill-current" style={{ animationDelay: '0.2s' }} />
            <Heart className="decorative-heart w-8 h-8 md:w-10 md:h-10 fill-current" style={{ animationDelay: '0.5s' }} />
            <Heart className="decorative-heart w-10 h-10 md:w-12 md:h-12 fill-current" style={{ animationDelay: '0.8s' }} />
            <Heart className="decorative-heart w-8 h-8 md:w-10 md:h-10 fill-current" style={{ animationDelay: '1.1s' }} />
            <Heart className="decorative-heart w-6 h-6 md:w-8 md:h-8 fill-current" style={{ animationDelay: '1.4s' }} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="content-layer absolute bottom-0 left-0 right-0 py-6 px-4">
        <div className="text-center text-sm text-gray-600 body-font">
          <p>
            © {currentYear} · Built with{' '}
            <Heart className="inline-block w-4 h-4 fill-current text-red-500 mx-1" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-800 hover:text-red-500 transition-colors font-semibold"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
