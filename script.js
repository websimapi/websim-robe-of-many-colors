document.addEventListener('DOMContentLoaded', () => {
  // Define colors for the robe
  const colors = [
    '#FF5733', // Coral
    '#33FF57', // Bright Green
    '#3357FF', // Royal Blue
    '#F033FF', // Pink
    '#FF33A8', // Hot Pink
    '#33FFF0', // Turquoise
    '#FFD700', // Gold
    '#9370DB', // Medium Purple
    '#FF6347', // Tomato
    '#20B2AA', // Light Sea Green
    '#FF4500', // Orange Red
    '#8A2BE2'  // Blue Violet
  ];

  // Define patterns for the robe
  const patterns = [
    'solid',
    'stripes',
    'dots',
    'swirls',
    'stars'
  ];

  // Preload magic sound effect
  const magicSound = new Audio('magic-effect.wav');
  magicSound.volume = 0.6; // Set volume to 60%

  // Create the robe SVG
  createRobeSVG();

  // Create color palette
  createColorPalette();

  // Initialize with default color and pattern
  changeRobeColor(colors[0]);
  changeRobePattern('solid');

  // Function to create the robe SVG
  function createRobeSVG() {
    const robeSvg = `
      <svg id="robe-svg" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
        <!-- Robe base -->
        <path id="robe-base" d="M50,50 C30,70 20,150 30,250 L50,300 L150,300 L170,250 C180,150 170,70 150,50 L100,20 Z" fill="#FF5733"/>
        
        <!-- Robe collar -->
        <path id="robe-collar" d="M70,50 C80,35 120,35 130,50 L100,80 Z" fill="#FFFFFF"/>
        
        <!-- Robe sleeves -->
        <path id="robe-left-sleeve" d="M50,50 C40,70 10,100 5,150 L25,160 C35,120 45,90 60,70 Z" fill="#FF5733"/>
        <path id="robe-right-sleeve" d="M150,50 C160,70 190,100 195,150 L175,160 C165,120 155,90 140,70 Z" fill="#FF5733"/>
        
        <!-- Robe pattern (initially empty) -->
        <g id="robe-pattern"></g>
        
        <!-- Magical sparkles (initially hidden) -->
        <g id="sparkles" opacity="0"></g>
      </svg>
    `;
    
    const robeContainer = document.querySelector('.robe');
    robeContainer.innerHTML = robeSvg;
  }

  // Function to create color palette
  function createColorPalette() {
    const colorPalette = document.querySelector('.color-palette');
    
    // Add color options
    colors.forEach(color => {
      const colorOption = document.createElement('div');
      colorOption.classList.add('color-option');
      colorOption.style.backgroundColor = color;
      colorOption.addEventListener('click', () => {
        // Remove active class from all color options
        document.querySelectorAll('.color-option').forEach(option => {
          option.classList.remove('active');
        });
        
        // Add active class to selected color option
        colorOption.classList.add('active');
        
        // Change robe color with magical effect
        playMagicSound();
        addMagicalEffect();
        setTimeout(() => {
          changeRobeColor(color);
        }, 300);
      });
      colorPalette.appendChild(colorOption);
    });
    
    // Create pattern selector
    const patternSelector = document.createElement('div');
    patternSelector.classList.add('pattern-selector');
    patternSelector.innerHTML = `
      <h3>Select Pattern</h3>
      <select id="pattern-select">
        ${patterns.map(pattern => `<option value="${pattern}">${pattern.charAt(0).toUpperCase() + pattern.slice(1)}</option>`).join('')}
      </select>
    `;
    
    colorPalette.after(patternSelector);
    
    // Add event listener to pattern selector
    document.getElementById('pattern-select').addEventListener('change', (e) => {
      playMagicSound();
      addMagicalEffect();
      setTimeout(() => {
        changeRobePattern(e.target.value);
      }, 300);
    });
    
    // Set the first color as active
    colorPalette.querySelector('.color-option').classList.add('active');
  }

  // Function to change robe color
  function changeRobeColor(color) {
    const robeBase = document.getElementById('robe-base');
    const robeLeftSleeve = document.getElementById('robe-left-sleeve');
    const robeRightSleeve = document.getElementById('robe-right-sleeve');
    
    robeBase.setAttribute('fill', color);
    robeLeftSleeve.setAttribute('fill', color);
    robeRightSleeve.setAttribute('fill', color);
    
    // Apply the current pattern again to update with new color
    const currentPattern = document.getElementById('pattern-select').value;
    changeRobePattern(currentPattern);
  }

  // Function to change robe pattern
  function changeRobePattern(pattern) {
    const patternContainer = document.getElementById('robe-pattern');
    const color = document.querySelector('.color-option.active').style.backgroundColor;
    
    // Clear previous pattern
    patternContainer.innerHTML = '';
    
    // Create new pattern based on selection
    switch(pattern) {
      case 'solid':
        // Solid has no pattern
        break;
      case 'stripes':
        const stripes = 8;
        for (let i = 0; i < stripes; i++) {
          const stripe = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          stripe.setAttribute('x', '30');
          stripe.setAttribute('y', 70 + i * 30);
          stripe.setAttribute('width', '140');
          stripe.setAttribute('height', '15');
          stripe.setAttribute('fill', i % 2 === 0 ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.1)');
          patternContainer.appendChild(stripe);
        }
        break;
      case 'dots':
        for (let i = 0; i < 30; i++) {
          const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          dot.setAttribute('cx', 50 + Math.random() * 100);
          dot.setAttribute('cy', 70 + Math.random() * 200);
          dot.setAttribute('r', 3 + Math.random() * 5);
          dot.setAttribute('fill', 'rgba(255, 255, 255, 0.5)');
          patternContainer.appendChild(dot);
        }
        break;
      case 'swirls':
        for (let i = 0; i < 5; i++) {
          const swirl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          const centerX = 70 + Math.random() * 60;
          const centerY = 100 + Math.random() * 150;
          const radius = 10 + Math.random() * 15;
          
          let d = `M${centerX},${centerY} `;
          for (let angle = 0; angle <= 720; angle += 10) {
            const x = centerX + (radius + angle / 50) * Math.cos(angle * Math.PI / 180);
            const y = centerY + (radius + angle / 50) * Math.sin(angle * Math.PI / 180);
            d += `L${x},${y} `;
          }
          
          swirl.setAttribute('d', d);
          swirl.setAttribute('fill', 'none');
          swirl.setAttribute('stroke', 'rgba(255, 255, 255, 0.5)');
          swirl.setAttribute('stroke-width', '2');
          patternContainer.appendChild(swirl);
        }
        break;
      case 'stars':
        for (let i = 0; i < 15; i++) {
          const star = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
          const centerX = 50 + Math.random() * 100;
          const centerY = 70 + Math.random() * 200;
          const size = 5 + Math.random() * 10;
          
          let points = '';
          for (let j = 0; j < 5; j++) {
            // Outer points of the star
            const outerX = centerX + size * Math.cos(j * 2 * Math.PI / 5 - Math.PI / 2);
            const outerY = centerY + size * Math.sin(j * 2 * Math.PI / 5 - Math.PI / 2);
            points += `${outerX},${outerY} `;
            
            // Inner points of the star
            const innerX = centerX + size/2 * Math.cos((j * 2 + 1) * Math.PI / 5 - Math.PI / 2);
            const innerY = centerY + size/2 * Math.sin((j * 2 + 1) * Math.PI / 5 - Math.PI / 2);
            points += `${innerX},${innerY} `;
          }
          
          star.setAttribute('points', points);
          star.setAttribute('fill', 'rgba(255, 255, 255, 0.5)');
          patternContainer.appendChild(star);
        }
        break;
    }
  }

  // Function to play magic sound effect
  function playMagicSound() {
    // Clone the audio to allow overlapping sounds
    const soundClone = magicSound.cloneNode();
    soundClone.play().catch(error => {
      console.log('Audio playback error:', error);
      // Many browsers require user interaction before playing audio
      // This error is expected if the user hasn't interacted with the page yet
    });
  }

  // Function to add magical effect when changing colors or patterns
  function addMagicalEffect() {
    const sparklesContainer = document.getElementById('sparkles');
    sparklesContainer.innerHTML = '';
    
    // Create sparkle particles
    for (let i = 0; i < 30; i++) {
      const sparkle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      const x = 50 + Math.random() * 100;
      const y = 50 + Math.random() * 200;
      const size = 1 + Math.random() * 3;
      
      sparkle.setAttribute('cx', x);
      sparkle.setAttribute('cy', y);
      sparkle.setAttribute('r', size);
      sparkle.setAttribute('fill', colors[Math.floor(Math.random() * colors.length)]);
      
      // Add animation using SMIL
      const animate = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
      animate.setAttribute('attributeName', 'opacity');
      animate.setAttribute('from', '1');
      animate.setAttribute('to', '0');
      animate.setAttribute('dur', '0.5s');
      animate.setAttribute('begin', '0s');
      animate.setAttribute('fill', 'freeze');
      
      sparkle.appendChild(animate);
      sparklesContainer.appendChild(sparkle);
    }
    
    // Show sparkles
    sparklesContainer.setAttribute('opacity', '1');
    
    // Add glow animation to the robe
    const robeSVG = document.getElementById('robe-svg');
    robeSVG.style.filter = 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.8))';
    
    // Remove effects after animation completes
    setTimeout(() => {
      sparklesContainer.setAttribute('opacity', '0');
      robeSVG.style.filter = '';
    }, 800);
  }

  // Add subtle constant animation to the robe to make it seem magical
  function addSubtleAnimation() {
    const robeSVG = document.getElementById('robe-svg');
    let time = 0;
    
    function animate() {
      time += 0.01;
      
      // Subtle floating motion
      robeSVG.style.transform = `translateY(${Math.sin(time) * 5}px)`;
      
      requestAnimationFrame(animate);
    }
    
    animate();
  }

  // Start subtle animation
  addSubtleAnimation();
  
  // Add an initial info message about sound
  const soundInfoMessage = document.createElement('div');
  soundInfoMessage.classList.add('sound-info');
  soundInfoMessage.innerHTML = '<p><i>Click on a color or select a pattern to hear magical sounds!</i></p>';
  document.querySelector('.color-controls').appendChild(soundInfoMessage);
});