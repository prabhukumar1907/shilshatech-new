const theme = {
  primary: "#276ea5", // Brand Blue
  secondary: "#1d4ed8", // Indigo
  glow: "#60a5fa", // Light Blue Glow
  accent: "#38bdf8", // Sky Blue
};

const PageLoader = () => {
  const dots = Array.from({ length: 8 });

  return (
    <>
      <style>{`
        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulseRing {
          0%, 100% {
            transform: scale(0.8);
            opacity: 0.3;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.6;
          }
        }

        @keyframes pulseDot {
          0%, 100% {
            transform: scale(1);
            opacity: 0.4;
          }
          50% {
            transform: scale(1.5);
            opacity: 1;
          }
        }

        @keyframes fadeInOut {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }

        @media (max-width: 480px) {
          .page-loader-root {
            gap: 24px !important;
            padding: 12px !important;
          }

          .page-loader-circle {
            transform: scale(0.9);
          }
        }
      `}</style>

      <div
        className="page-loader-root"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 32,
          padding: 16,
          background: "transparent",
        }}
      >
        {/* Main Loader Container */}
        <div
          className="page-loader-circle"
          style={{
            position: "relative",
            width: 80,
            height: 80,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Outer Ring */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "2px solid transparent",
              borderTop: `2px solid ${theme.primary}`,
              borderRight: `2px solid ${theme.glow}`,
              animation: "rotate 1.5s linear infinite",
            }}
          />

          {/* Middle Ring */}
          <div
            style={{
              position: "absolute",
              inset: 8,
              borderRadius: "50%",
              border: "2px solid transparent",
              borderBottom: `2px solid ${theme.secondary}`,
              borderLeft: `2px solid ${theme.accent}`,
              animation: "rotate 2s linear infinite reverse",
            }}
          />

          {/* Inner Ring */}
          <div
            style={{
              position: "absolute",
              inset: 20,
              borderRadius: "50%",
              border: "2px solid transparent",
              borderTop: `2px solid ${theme.glow}`,
              animation: "rotate 1.2s linear infinite",
            }}
          />

          {/* Pulsing Dots */}
          {dots.map((_, i) => {
            const angle = (i * 45) * (Math.PI / 180);
            const radius = 24;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.glow})`,
                  boxShadow: `0 0 8px ${theme.glow}66`,
                  transform: `translate(${x}px, ${y}px)`,
                  animation: `pulseDot 1.5s ease-in-out infinite`,
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            );
          })}

          {/* Center Glow */}
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${theme.primary} 0%, ${theme.glow} 50%, transparent 70%)`,
              animation: "pulseRing 2s ease-in-out infinite",
            }}
          />
        </div>

        {/* Loading Text */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span
            style={{
              fontFamily:
                "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: 12,
              fontWeight: 700,
              color: theme.primary,
              textTransform: "uppercase",
              letterSpacing: ".35em",
              animation: "fadeInOut 2s ease-in-out infinite",
              userSelect: "none",
            }}
          >
            Loading
          </span>

          {/* Progress Dots */}
          <div
            style={{
              display: "flex",
              gap: 6,
            }}
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.glow})`,
                  animation: `pulseDot 1.4s ease-in-out infinite`,
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default PageLoader;
