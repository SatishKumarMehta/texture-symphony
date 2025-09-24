const artworks = [
    {
        id: 1,
        title: "FINDING NEMO",
        dimensions: "14 X 18 inches",
        style: "Texture paste and Acrylic on canvas board",
        image: "./assets/Finding Nemo.jpg",
        orientation: "portrait"
    },
    {
        id: 2,
        title: "GREEN BOOK",
        dimensions: "18 X 24 inches",
        style: "Texture Paste and Acrylic on canvas board",
        image: "./assets/Green_book.jpg",
        orientation: "portrait"
    },
    {
        id: 3,
        title: "INFERNO",
        dimensions: "16 x 20 inches",
        style: "Texture paste, silica and acrylic on canvas board wrapped with jute texture",
        image: "./assets/Inferno.jpg",
        orientation: "portrait"
    },
    {
        id: 4,
        title: "METROPOLIS",
        dimensions: "20 x 24 inches",
        style: "Texture paste and acrylic on canvas board",
        image: "./assets/METROPOLIS.jpg",
        orientation: "portrait"
    },
    {
        id: 5,
        title: "MYSTIC RIVER",
        dimensions: "30 X 16 inches",
        style: "Texture paste",
        image: "./assets/Mystic River.jpg",
        orientation: "portrait"
    },
    {
        id: 6,
        title: "PRISONER OF AZKABAN",
        dimensions: "40 X 20 inches", 
        style: "Texture paste and acrylic on canvas board",
        image: "./assets/Prisoner of Azkaban.jpg",
        orientation: "portrait"
    },
    {
        id: 7,
        title: "THE DEPARTED",
        dimensions: "14 X 18 inches",
        style: "Texture paste and acrylic on canvas board",
        image: "./assets/The Departed.jpg",
        orientation: "portrait"
    },
    {
        id: 8,
        title: "THE PIANIST",
        dimensions: "14 X 18 inches",
        style: "Texture paste and acrylic on canvas board", 
        image: "./assets/The Pianist.jpg",
        orientation: "portrait"
    },
    {
        id: 9,
        title: "THE USUAL SUSPECTS",
        dimensions: "14 X 18 inches",
        style: "Texture paste and acrylic on canvas board", 
        image: "./assets/The Usual Suspects.jpg",
        orientation: "portrait"
    },
    {
        id: 10,
        title: "WALL-E",
        dimensions: "14 X 18 inches",
        style: "Texture paste and acrylic on canvas board", 
        image: "./assets/WALL-E.jpg",
        orientation: "portrait"
    }
];

let currentImageIndex = 0;

// Populate gallery
function populateGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';

    artworks.forEach((artwork, index) => {
        const card = document.createElement('div');
        card.className = `art-card ${artwork.orientation}`;
        card.onclick = () => openModal(index);

        card.innerHTML = `
            <img src="${artwork.image}" alt="${artwork.title}" class="art-image">
            <div class="card-info">
                <h3 class="card-title">${artwork.title}</h3>
            </div>
        `;

        galleryGrid.appendChild(card);
    });
}

// Open modal
function openModal(index) {
    currentImageIndex = index;
    const artwork = artworks[index];
    const modal = document.getElementById('artModal');
    
    // Update modal content
    document.getElementById('modalImage').src = artwork.image;
    document.getElementById('modalImage').alt = artwork.title;
    document.getElementById('modalTitle').textContent = artwork.title;
    document.getElementById('modalDimensions').textContent = artwork.dimensions;
    document.getElementById('modalStyle').textContent = artwork.style;
    
    modal.style.display = 'flex';
    // Use setTimeout to ensure display is set before adding active class
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    const modal = document.getElementById('artModal');
    modal.classList.remove('active');
    // Wait for transition to complete before hiding
    setTimeout(() => {
        modal.style.display = 'none';
    }, 400);
    document.body.style.overflow = 'auto';
}

// Previous image
function previousImage() {
    currentImageIndex = currentImageIndex > 0 ? currentImageIndex - 1 : artworks.length - 1;
    openModal(currentImageIndex);
}

// Next image
function nextImage() {
    currentImageIndex = currentImageIndex < artworks.length - 1 ? currentImageIndex + 1 : 0;
    openModal(currentImageIndex);
}

// Maximize image - Open fullscreen mode
function openFullscreen() {
    const artwork = artworks[currentImageIndex];
    const fullscreenModal = document.getElementById('fullscreenModal');
    const fullscreenImage = document.getElementById('fullscreenImage');
    
    fullscreenImage.src = artwork.image;
    fullscreenImage.alt = artwork.title;
    fullscreenModal.style.display = 'flex';
    setTimeout(() => {
        fullscreenModal.classList.add('active');
    }, 10);
}

// Close fullscreen mode
function closeFullscreen() {
    const fullscreenModal = document.getElementById('fullscreenModal');
    fullscreenModal.classList.remove('active');
    setTimeout(() => {
        fullscreenModal.style.display = 'none';
    }, 400);
}

// Previous image in fullscreen
function previousImageFullscreen() {
    currentImageIndex = currentImageIndex > 0 ? currentImageIndex - 1 : artworks.length - 1;
    const artwork = artworks[currentImageIndex];
    document.getElementById('fullscreenImage').src = artwork.image;
}

// Next image in fullscreen
function nextImageFullscreen() {
    currentImageIndex = currentImageIndex < artworks.length - 1 ? currentImageIndex + 1 : 0;
    const artwork = artworks[currentImageIndex];
    document.getElementById('fullscreenImage').src = artwork.image;
}

// Close modal when clicking outside
document.getElementById('artModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Close fullscreen when clicking outside
document.getElementById('fullscreenModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeFullscreen();
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('artModal');
    const fullscreenModal = document.getElementById('fullscreenModal');
    
    if (modal.classList.contains('active') || fullscreenModal.classList.contains('active')) {
        switch(e.key) {
            case 'Escape':
                if (fullscreenModal.classList.contains('active')) {
                    closeFullscreen();
                } else {
                    closeModal();
                }
                break;
            case 'ArrowLeft':
                if (fullscreenModal.classList.contains('active')) {
                    previousImageFullscreen();
                } else {
                    previousImage();
                }
                break;
            case 'ArrowRight':
                if (fullscreenModal.classList.contains('active')) {
                    nextImageFullscreen();
                } else {
                    nextImage();
                }
                break;
        }
    }
});

// Initialize gallery on page load
document.addEventListener('DOMContentLoaded', populateGallery);

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(240, 235, 225, 0.92)';
        navbar.style.boxShadow = '0 4px 30px rgba(139, 121, 94, 0.15)';
    } else {
        navbar.style.background = 'rgba(245, 240, 230, 0.85)';
        navbar.style.boxShadow = '0 2px 25px rgba(74, 63, 58, 0.08)';
    }
});