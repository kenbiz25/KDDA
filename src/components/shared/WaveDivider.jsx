// A gentle SVG wave divider between sections
// Props: flip (bool) - flips the wave, color (string) - fill color of the wave, bgColor (string) - color behind wave
export default function WaveDivider({ flip = false, color = '#ffffff', bgColor = '#f0f7fb' }) {
  return (
    <div
      style={{ background: bgColor, lineHeight: 0, overflow: 'hidden' }}
      className={flip ? 'scale-y-[-1]' : ''}
    >
      <svg
        viewBox="0 0 1440 60"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        style={{ display: 'block', width: '100%', height: '60px' }}
      >
        <path
          d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
