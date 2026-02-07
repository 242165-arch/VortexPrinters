document.addEventListener('DOMContentLoaded', () => {
    // Select the logo container (the div with the "font-tech" class in the nav)
    const logo = document.querySelector('nav .font-tech');

    if (logo) {
        // Apply a transition for smooth pulsing
        logo.style.transition = 'text-shadow 2s ease-in-out';
        
        let glowing = false;

        // Function to toggle the glow effect
        const toggleGlow = () => {
            if (glowing) {
                // Return to normal (using your theme's green color for the shadow)
                logo.style.textShadow = 'none';
            } else {
                // Apply a multi-layered neon glow
                // Uses Tailwind's green-400 equivalent (#4ade80)
                logo.style.textShadow = `
                    0 0 7px #4ade80,
                    0 0 10px #4ade80,
                    0 0 21px #4ade80
                `;
            }
            glowing = !glowing;
        };

        // Create a pulsing loop every 2 seconds
        setInterval(toggleGlow, 2000);
        
        // Initial call to start the effect immediately
        toggleGlow();
    }
});
document.addEventListener('DOMContentLoaded', () => {
    const logoContainer = document.querySelector('nav .font-tech'); //

    if (logoContainer) {
        const logoImg = document.createElement('img');
        logoImg.src = 'img/logo.png'; //
        
        // bg-white: The background you requested
        // p-1: Padding so the logo doesn't touch the edges
        // rounded-full: Makes the white background a circle
        logoImg.className = 'w-10 h-10 inline-block mr-3 align-middle bg-white p-1 rounded-full transition-all duration-300';
        
        logoContainer.prepend(logoImg);
    }
});