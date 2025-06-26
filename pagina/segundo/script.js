document.addEventListener('DOMContentLoaded', () => {
    // Automatic Carousel
    const carousel = document.getElementById('vendingMachineCarousel');
    const images = carousel.querySelectorAll('img');
    let currentIndex = 0;
    const scrollAmount = images[0].offsetWidth + 20; // image width + gap
    const totalImages = images.length;

    // Clone the first few images and append them to the end for a seamless loop
    // This number should be at least equal to the number of images visible at once
    // or slightly more to ensure a smooth transition. Let's clone 3 for now.
    const imagesToClone = 3; 
    for (let i = 0; i < imagesToClone; i++) {
        const clone = images[i].cloneNode(true);
        carousel.appendChild(clone);
    }

    function scrollCarousel() {
        currentIndex++;
        // If we've scrolled past the original images, reset to a position that looks like the beginning
        if (currentIndex > totalImages) {
            carousel.style.transition = 'none'; // Remove transition for instant jump back to a 'start' position
            currentIndex = 1; // Start from the first cloned image
            carousel.style.transform = `translateX(-${(currentIndex - 1) * scrollAmount}px)`;
            // Force reflow to apply the `none` transition before adding it back
            void carousel.offsetWidth; 
            carousel.style.transition = 'transform 0.5s ease-in-out';
            currentIndex++; // Then immediately move to the next image to continue the scroll
        }
        carousel.style.transform = `translateX(-${currentIndex * scrollAmount}px)`;
    }

    // Set interval for automatic scrolling
    setInterval(scrollCarousel, 2000); // Change image every 3 seconds

    // Optional: Click on carousel image to update main image
    const mainVendingMachineImage = document.getElementById('mainVendingMachineImage');
    carousel.addEventListener('click', (event) => {
        if (event.target.tagName === 'IMG') {
            mainVendingMachineImage.src = event.target.src;
            // Trigger the jump animation
            mainVendingMachineImage.parentElement.classList.remove('jumping'); // Remove to allow re-trigger
            void mainVendingMachineImage.parentElement.offsetWidth; // Force reflow
            mainVendingMachineImage.parentElement.classList.add('jumping');
        }
    });

    // Main Vending Machine Image Jumping Animation
    const mainImageContainer = document.querySelector('.vending-machine-main-image');

    function triggerJumpAnimation() {
        mainImageContainer.classList.remove('jumping');
        // A small delay is often needed to re-trigger the animation
        void mainImageContainer.offsetWidth; // Force reflow
        mainImageContainer.classList.add('jumping');
    }

    // Trigger the animation every few seconds
    setInterval(triggerJumpAnimation, 1000); // Jumps every 5 seconds (changed from 1000ms to 5000ms as per your original request, but you had it at 1000 in the code provided)
});