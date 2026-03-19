export default function ScanLine() {
  return (
    <>
      {/* Horizontal scan line animation */}
      <div
        className="fixed left-0 right-0 h-px pointer-events-none z-10"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.3), transparent)',
          animation: 'scanLine 8s linear infinite',
          top: 0,
        }}
      />
      {/* CRT vignette overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-10"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.4) 100%)',
        }}
      />
      <style>{`
        @keyframes scanLine {
          0% { top: -2px; opacity: 0; }
          5% { opacity: 1; }
          95% { opacity: 0.3; }
          100% { top: 100vh; opacity: 0; }
        }
      `}</style>
    </>
  );
}
