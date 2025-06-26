document.addEventListener('DOMContentLoaded', () => {
    // Automatic Carousel
    const carousel = document.getElementById('vendingMachineCarousel');
    const images = carousel ? carousel.querySelectorAll('img') : []; // Ensure carousel exists

    let currentIndex = 0;
    
    // Only proceed if carousel and images are found
    if (carousel && images.length > 0) {
        // Calculate scrollAmount dynamically to account for image width + gap
        // Make sure images have a defined width in CSS for this to work reliably
        const initialImageWidth = images[0].offsetWidth;
        const gap = 20; // This should match the gap in your CSS .vending-machine-carousel
        const scrollAmount = initialImageWidth + gap;
        const totalOriginalImages = images.length;

        // Clone the first few images and append them to the end for a seamless loop
        const imagesToClone = Math.min(3, totalOriginalImages); // Clone up to 3 or fewer if less than 3 images
        for (let i = 0; i < imagesToClone; i++) {
            if (images[i]) { // Ensure the image exists before cloning
                const clone = images[i].cloneNode(true);
                carousel.appendChild(clone);
            }
        }

        function scrollCarousel() {
            currentIndex++;
            // If we've scrolled past the original images, reset to a position that looks like the beginning
            if (currentIndex >= totalOriginalImages) {
                carousel.style.transition = 'none'; // Remove transition for instant jump back
                currentIndex = 0; // Jump back to the start of the *cloned* set
                carousel.style.transform = `translateX(-${currentIndex * scrollAmount}px)`;
                
                // Force reflow to apply the `none` transition before adding it back
                void carousel.offsetWidth; 
                
                carousel.style.transition = 'transform 0.5s ease-in-out'; // Re-add transition
                currentIndex++; // Then immediately scroll to the next image (which is the actual first image)
            }
            carousel.style.transform = `translateX(-${currentIndex * scrollAmount}px)`;
        }

        // Set interval for automatic scrolling
        setInterval(scrollCarousel, 2000); // Change image every 2 seconds


        // Optional: Click on carousel image to update main image
        const mainVendingMachineImage = document.getElementById('mainVendingMachineImage');
        if (mainVendingMachineImage) {
            carousel.addEventListener('click', (event) => {
                if (event.target.tagName === 'IMG') {
                    mainVendingMachineImage.src = event.target.src;
                    // Trigger the jump animation
                    const mainImageContainer = mainVendingMachineImage.parentElement;
                    if (mainImageContainer) {
                        mainImageContainer.classList.remove('jumping'); // Remove to allow re-trigger
                        void mainImageContainer.offsetWidth; // Force reflow
                        mainImageContainer.classList.add('jumping');
                    }
                }
            });
        }
    }


    // Main Vending Machine Image Jumping Animation
    const mainImageContainer = document.querySelector('.vending-machine-main-image');

    function triggerJumpAnimation() {
        if (mainImageContainer) {
            mainImageContainer.classList.remove('jumping');
            // A small delay is often needed to re-trigger the animation
            void mainImageContainer.offsetWidth; // Force reflow
            mainImageContainer.classList.add('jumping');
        }
    }

    // Trigger the animation every few seconds, only if container exists
    if (mainImageContainer) {
        setInterval(triggerJumpAnimation, 1000); // Jumps every 1 second
    }


    // Fade-in on scroll animation
    const fadeInElements = document.querySelectorAll('.fade-in-element');

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% of the element must be visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-active');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, observerOptions);

    fadeInElements.forEach(element => {
        observer.observe(element);
    });
});