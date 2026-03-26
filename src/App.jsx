import { useState, useEffect } from 'react';
import Fish from './components/Fish';
import './index.css';

const MAX_FISH = 20;

function createFish(parentSpecies = null, parentHue = null) {
  const speciesList = ['standard', 'eel', 'puffer'];
  const species = parentSpecies || speciesList[Math.floor(Math.random() * speciesList.length)];
  
  // Genetics: similar color to parent with slight mutation, or totally random
  const hue = parentHue !== null 
       ? (parentHue + (Math.floor(Math.random() * 60) - 30) + 360) % 360 
       : Math.floor(Math.random() * 360);
       
  return {
    id: Math.random().toString(36).substr(2, 9),
    age: 0, // Age in seconds
    sizeLevel: 0, // 0 to 5
    fedTime: 0,
    hue,
    species,
    nextGrowthTime: 30, // Grows every 30 seconds
    isDead: false,
    deathTime: null
  };
}

function initialFishes() {
  const count = Math.floor(Math.random() * 3) + 3; // 3 to 5 fish
  return Array.from({ length: count }, () => createFish());
}

export default function App() {
  const [fishes, setFishes] = useState(initialFishes());

  // Main simulation loop
  useEffect(() => {
    // 1 tick = 1 real second
    const tickRate = 1000;
    
    const interval = setInterval(() => {
      setFishes(currentFishes => {
        let newFishes = [];
        let totalActiveFish = currentFishes.filter(f => !f.isDead).length;
        
        currentFishes.forEach(fish => {
            if (fish.isDead) { // Already dead, delay removal for animation fading
              if (fish.age > fish.deathTime + 2) return; // garbage collect
              newFishes.push({ ...fish, age: fish.age + 1 });
              return;
            }

            let nextFish = { 
               ...fish, 
               age: fish.age + 1, 
               fedTime: Math.max(0, fish.fedTime - 1) 
            };
            
            // Death chance every 3 minutes (180 seconds)
            if (nextFish.age > 0 && nextFish.age % 180 === 0) {
               if (Math.random() < 0.3) {
                  nextFish.isDead = true;
                  nextFish.deathTime = nextFish.age;
                  newFishes.push(nextFish);
                  return; // dead, don't do other actions this tick
               }
            }
            
            // Growth phase check
            if (nextFish.sizeLevel < 5 && nextFish.age >= nextFish.nextGrowthTime) {
              nextFish.sizeLevel += 1;
              nextFish.nextGrowthTime = nextFish.age + 30;
            }
            
            // Mating phase check
            if (nextFish.sizeLevel >= 5 && totalActiveFish + newFishes.length < MAX_FISH) {
               // 1% chance per second per adult to spawn a baby
               if (Math.random() < 0.01) {
                  newFishes.push(createFish(nextFish.species, nextFish.hue));
               }
            }
            
            newFishes.push(nextFish);
        });
        
        return newFishes;
      });
    }, tickRate);
    
    return () => clearInterval(interval);
  }, []);

  const handleFeed = (id) => {
    setFishes(currentFishes => 
      currentFishes.map(f => {
         if (f.id !== id) return f;
         if (f.isDead) return f;
         
         // Feeding gives 5 seconds of growth boost!
         let nextFish = { ...f, fedTime: 5, age: f.age + 5 };
         
         // If feeding pushes it past growth threshold instantly, level it up immediately
         if (nextFish.sizeLevel < 5 && nextFish.age >= nextFish.nextGrowthTime) {
            nextFish.sizeLevel += 1;
            nextFish.nextGrowthTime = nextFish.age + 30; // reset to 30s from current boosted age
         }
         return nextFish;
      })
    );
  };

  const activeFishes = fishes.filter(f => !f.isDead);

  return (
    <div className="ocean">
      <div className="light-rays"></div>
      
      {fishes.map(f => (
        <Fish key={f.id} fish={f} onFeed={() => handleFeed(f.id)} />
      ))}
      
      <div className="hud">
        <h1>Pixel Ocean</h1>
        <p style={{ color: '#ffd700' }}>Your Pet School ({activeFishes.length} / {MAX_FISH})</p>
        
        <p style={{ marginTop: '15px' }}>Species Breakdown:</p>
        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '12px' }}>
           <li>Tropical: {activeFishes.filter(f => f.species === 'standard').length}</li>
           <li>Puffer: {activeFishes.filter(f => f.species === 'puffer').length}</li>
           <li>Eel: {activeFishes.filter(f => f.species === 'eel').length}</li>
        </ul>

        <p style={{ marginTop: '15px' }}>Stage Breakdown:</p>
        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '12px' }}>
           {Array.from({length: 6}, (_, i) => {
              const count = activeFishes.filter(f => f.sizeLevel === i).length;
              if (count === 0) return null;
              return <li key={i}>Size {i}: {count} fish</li>
           })}
        </ul>
        
        <p style={{ marginTop: '20px', fontSize: '12px', opacity: 0.8 }}>
          Tap individual fish to feed.<br/>
          Baby fish inherit species & color.<br/>
          Adults have a small chance to mate.
        </p>
      </div>
    </div>
  );
}