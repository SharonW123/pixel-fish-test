import { useState, useEffect } from 'react';

const StandardFishSvg = ({ sizeLevel }) => (
  <>
    {/* Level 0: Base Body */}
    <rect x="4" y="6" width="8" height="4" fill="#ff7700" />
    <rect x="5" y="5" width="6" height="1" fill="#ff7700" />
    <rect x="5" y="10" width="5" height="1" fill="#ff7700" />
    <rect x="3" y="7" width="1" height="2" fill="#ff7700" />
    <rect x="2" y="6" width="1" height="1" fill="#ff7700" />
    <rect x="1" y="5" width="1" height="1" fill="#ff7700" />
    <rect x="2" y="9" width="1" height="1" fill="#ff7700" />
    <rect x="1" y="10" width="1" height="1" fill="#ff7700" />
    {/* Tail detail */}
    <rect x="2" y="7" width="1" height="2" fill="#ff3300" />
    {/* Eye */}
    <rect x="9" y="7" width="1" height="1" fill="#ffffff" />
    <rect x="10" y="7" width="1" height="1" fill="#000000" />

    {/* Level 1: Dorsal Fin */}
    {sizeLevel >= 1 && (
      <>
        <rect x="6" y="4" width="4" height="1" fill="#ff3300" />
        <rect x="7" y="3" width="2" height="1" fill="#ff3300" />
      </>
    )}
    {/* Level 2: Exotic Stripes */}
    {sizeLevel >= 2 && (
      <>
        <rect x="6" y="6" width="1" height="4" fill="#00ffff" opacity="0.8" />
        <rect x="8" y="5" width="1" height="5" fill="#00ffff" opacity="0.8" />
      </>
    )}
    {/* Level 3: Pelvic Fin */}
    {sizeLevel >= 3 && (
      <>
        <rect x="6" y="11" width="3" height="1" fill="#ff3300" />
        <rect x="6" y="12" width="1" height="1" fill="#ff3300" />
      </>
    )}
    {/* Level 4: Nose Horn */}
    {sizeLevel >= 4 && (
      <>
        <rect x="12" y="6" width="1" height="1" fill="#eeeeee" />
        <rect x="13" y="5" width="1" height="1" fill="#eeeeee" />
        <rect x="14" y="4" width="1" height="1" fill="#eeeeee" />
      </>
    )}
    {/* Level 5: Crown */}
    {sizeLevel >= 5 && (
      <>
        <rect x="9" y="4" width="3" height="1" fill="#ffdd00" />
        <rect x="9" y="3" width="1" height="1" fill="#ffdd00" />
        <rect x="11" y="3" width="1" height="1" fill="#ffdd00" />
        <rect x="10" y="3" width="1" height="1" fill="#ffaa00" />
      </>
    )}
  </>
);

const EelFishSvg = ({ sizeLevel }) => (
  <>
    {/* Base Long Thin Body */}
    <rect x="3" y="7" width="10" height="2" fill="#2eb82e" />
    <rect x="1" y="7" width="2" height="1" fill="#1f7a1f" />
    {/* Eye */}
    <rect x="11" y="7" width="1" height="1" fill="#000" />
    <rect x="12" y="7" width="1" height="1" fill="#fff" />

    {/* Level 1: Long top fin */}
    {sizeLevel >= 1 && (
      <rect x="4" y="6" width="6" height="1" fill="#1f7a1f" />
    )}
    {/* Level 2: Long bottom fin */}
    {sizeLevel >= 2 && (
      <rect x="4" y="9" width="5" height="1" fill="#1f7a1f" />
    )}
    {/* Level 3: Snout expansion */}
    {sizeLevel >= 3 && (
      <rect x="13" y="8" width="2" height="1" fill="#2eb82e" />
    )}
    {/* Level 4: Tail flair */}
    {sizeLevel >= 4 && (
      <>
         <rect x="0" y="6" width="1" height="1" fill="#5cd65c" />
         <rect x="-1" y="5" width="1" height="1" fill="#5cd65c" />
         <rect x="0" y="8" width="1" height="1" fill="#5cd65c" />
      </>
    )}
    {/* Level 5: Electric current sparks */}
    {sizeLevel >= 5 && (
      <>
         <rect x="6" y="5" width="1" height="1" fill="#ffff00" />
         <rect x="7" y="4" width="1" height="1" fill="#ffff00" />
         <rect x="4" y="10" width="1" height="1" fill="#ffff00" />
         <rect x="9" y="10" width="1" height="1" fill="#ffff00" />
      </>
    )}
  </>
);

const PufferFishSvg = ({ sizeLevel }) => (
  <>
    {/* Base Round Square Body */}
    <rect x="5" y="5" width="6" height="6" fill="#e6e600" />
    {/* Eye */}
    <rect x="8" y="7" width="1" height="1" fill="#fff" />
    <rect x="9" y="7" width="1" height="1" fill="#000" />
    {/* Little tail */}
    <rect x="4" y="7" width="1" height="2" fill="#b3b300" />
    <rect x="3" y="6" width="1" height="1" fill="#b3b300" />
    <rect x="3" y="9" width="1" height="1" fill="#b3b300" />

    {/* Level 1: Top Spikes */}
    {sizeLevel >= 1 && (
      <>
         <rect x="6" y="4" width="1" height="1" fill="#fff" />
         <rect x="8" y="4" width="1" height="1" fill="#fff" />
      </>
    )}
    {/* Level 2: Bottom Spikes */}
    {sizeLevel >= 2 && (
      <>
         <rect x="6" y="11" width="1" height="1" fill="#fff" />
         <rect x="8" y="11" width="1" height="1" fill="#fff" />
      </>
    )}
    {/* Level 3: Front/Back Spikes */}
    {sizeLevel >= 3 && (
      <>
         <rect x="11" y="6" width="1" height="1" fill="#fff" />
         <rect x="11" y="8" width="1" height="1" fill="#fff" />
         <rect x="4" y="5" width="1" height="1" fill="#fff" />
         <rect x="4" y="10" width="1" height="1" fill="#fff" />
      </>
    )}
    {/* Level 4: Big Eye */}
    {sizeLevel >= 4 && (
      <>
         <rect x="8" y="6" width="2" height="2" fill="#fff" />
         <rect x="9" y="7" width="1" height="1" fill="#000" />
         <rect x="10" y="6" width="1" height="1" fill="#fff" />
      </>
    )}
    {/* Level 5: Red Polka Dots */}
    {sizeLevel >= 5 && (
      <>
         <rect x="5" y="6" width="1" height="1" fill="#ff3333" />
         <rect x="7" y="9" width="1" height="1" fill="#ff3333" />
         <rect x="6" y="8" width="1" height="1" fill="#ff3333" />
      </>
    )}
  </>
);

const PixelFishSvg = ({ species, hueRotation, scale, flipped, sizeLevel }) => (
  <svg 
    width="100%" 
    height="100%" 
    viewBox="0 0 16 16" 
    shapeRendering="crispEdges" 
    style={{ 
      filter: `hue-rotate(${hueRotation}deg)`, 
      transform: `scaleX(${flipped ? -1 : 1})`,
      transition: 'transform 0.5s ease-in-out'
    }}
  >
    {species === 'standard' && <StandardFishSvg sizeLevel={sizeLevel} />}
    {species === 'eel' && <EelFishSvg sizeLevel={sizeLevel} />}
    {species === 'puffer' && <PufferFishSvg sizeLevel={sizeLevel} />}
  </svg>
);

export default function Fish({ fish, onFeed }) {
  const [pos, setPos] = useState({ x: Math.random() * 80 + 10, y: Math.random() * 80 + 10 });
  const [targetPos, setTargetPos] = useState({ x: pos.x, y: pos.y });
  const [flipped, setFlipped] = useState(false);
  const [showHeart, setShowHeart] = useState(false);

  // Smooth random movement
  useEffect(() => {
    if (fish.isDead) return;
    
    // Pick a new destination every 2 to 4 seconds
    const interval = setInterval(() => {
      const newX = Math.max(5, Math.min(95, pos.x + (Math.random() - 0.5) * 30));
      const newY = Math.max(5, Math.min(95, pos.y + (Math.random() - 0.5) * 20));
      
      setFlipped(newX < pos.x);
      setTargetPos({ x: newX, y: newY });
      setPos({ x: newX, y: newY }); // Update local pos tracking
    }, 2000 + Math.random() * 2000);
    
    return () => clearInterval(interval);
  }, [pos.x, pos.y, fish.isDead]);

  const handleFeed = (e) => {
    e.stopPropagation();
    if (fish.isDead) return;
    onFeed();
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 1500);
  };

  const scale = 0.3 + (fish.sizeLevel * 0.24);
  const opacity = fish.isDead ? 0 : 1;
  const sinkTransform = fish.isDead ? 'translateY(100px)' : 'translateY(0)';

  return (
    <div 
      onClick={handleFeed}
      style={{
        position: 'absolute',
        left: `${targetPos.x}vw`,
        top: `${targetPos.y}vh`,
        width: '64px',
        height: '64px',
        transform: `translate(-50%, -50%) scale(${scale}) ${sinkTransform}`,
        transition: 'left 3s cubic-bezier(0.25, 0.1, 0.25, 1), top 3s cubic-bezier(0.25, 0.1, 0.25, 1), transform 1.5s ease-in-out, opacity 2s ease-in-out',
        cursor: fish.isDead ? 'default' : 'pointer',
        opacity: opacity,
        zIndex: 5 + fish.sizeLevel 
      }}
    >
      <PixelFishSvg species={fish.species} hueRotation={fish.hue} scale={scale} flipped={flipped} sizeLevel={fish.sizeLevel} />
      
      {/* Feeding Indicator */}
      {fish.fedTime > 0 && !showHeart && !fish.isDead && (
         <div style={{ position: 'absolute', top: -15, left: '50%', transform: 'translateX(-50%)', color: '#ffd700', fontSize: '10px', fontWeight: 'bold', textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}>FED</div>
      )}
      {showHeart && <div className="heart-float">♥</div>}
    </div>
  );
}