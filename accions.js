 const movies = [
            {
                id: 1,
                title: "Interstellar",
                year: 2014,
                genre: "Ciencia Ficción",
                rating: 8.7,
                image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1200",
                description: "Un equipo de exploradores viaja a través de un agujero de gusano en el espacio en un intento por asegurar la supervivencia de la humanidad.",
                director: "Christopher Nolan",
                cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"]
            },
            {
                id: 2,
                title: "Dune: Parte Dos",
                year: 2024,
                genre: "Épico / Acción",
                rating: 8.9,
                image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&q=80&w=1200",
                description: "Paul Atreides se une a Chani y a los Fremen mientras busca venganza contra los conspiradores que destruyeron a su familia.",
                director: "Denis Villeneuve",
                cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"]
            },
            {
                id: 3,
                title: "Spider-Man: Across the Spider-Verse",
                year: 2023,
                genre: "Animación / Acción",
                rating: 8.6,
                image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&q=80&w=1200",
                description: "Miles Morales es catapultado a través del Multiverso, donde se encuentra con un equipo de Spider-People encargados de proteger su existencia.",
                director: "Joaquim Dos Santos",
                cast: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac"]
            },
            {
                id: 4,
                title: "The Batman",
                year: 2022,
                genre: "Crimen / Drama",
                rating: 7.8,
                image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=1200",
                description: "En su segundo año luchando contra el crimen, Batman desenmascara la corrupción en Gotham City mientras persigue al Acertijo.",
                director: "Matt Reeves",
                cast: ["Robert Pattinson", "Zoë Kravitz", "Paul Dano"]
            }
        ];

let currentIndex = 0;


function Carousel() {
    const track = document.getElementById('carousel-track');
    const dotsContainer = document.getElementById('carousel-dots');
    
    track.innerHTML = movies.map(movie => `
        <div class="carousel-item" onclick="showMovieDetails(${movie.id})">
            <img src="${movie.image}" alt="${movie.title}" class="w-full h-[500px] object-cover">
            <div class="carousel-overlay absolute inset-0 flex flex-col justify-end p-12">
                <div class="max-w-2xl">
                    <span class="bg-indigo-600 px-3 py-1 rounded-full text-sm font-bold mb-4 inline-block">Destacada</span>
                    <h3 class="text-5xl font-bold mb-2">${movie.title}</h3>
                    <p class="text-lg text-slate-300 mb-4">${movie.genre} • ${movie.year}</p>
                </div>
            </div>
        </div>
    `).join('');

    dotsContainer.innerHTML = movies.map((_, index) => `
        <div onclick="goToSlide(${index})" class="dot w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${index === 0 ? 'bg-white scale-125' : 'bg-white/30'}"></div>
    `).join('');
}

function updateCarousel() {
    const track = document.getElementById('carousel-track');
    const dots = document.querySelectorAll('.dot');
    
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    dots.forEach((dot, index) => {
        if(index === currentIndex) {
            dot.classList.add('bg-white', 'scale-125');
            dot.classList.remove('bg-white/30');
        } else {
            dot.classList.remove('bg-white', 'scale-125');
            dot.classList.add('bg-white/30');
        }
    });
}

function moveCarousel(direction) {
    currentIndex += direction;
    
    if (currentIndex < 0) {
        currentIndex = movies.length - 1; // Ir al final
    } else if (currentIndex >= movies.length) {
        currentIndex = 0; // Volver al inicio
    }
    
    updateCarousel();
}

function goToSlide(index) {
    currentIndex = index;
    updateCarousel();
}


function showMovieDetails(id) {
    const movie = movies.find(m => m.id === id);
    const content = document.getElementById('movie-content');
    
    content.innerHTML = `
        <div class="md:w-1/2">
            <img src="${movie.image}" alt="${movie.title}" class="w-full h-full object-cover min-h-[400px]">
        </div>
        <div class="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <button onclick="showView('home')" class="text-indigo-400 text-sm font-bold mb-6 flex items-center hover:underline">
                ← VOLVER AL CATÁLOGO
            </button>
            <h2 class="text-4xl font-bold mb-2">${movie.title}</h2>
            <div class="flex items-center space-x-4 mb-6 text-slate-300">
                <span>${movie.year}</span>
                <span>•</span>
                <span>${movie.genre}</span>
                <span class="bg-yellow-500 text-black font-bold px-2 py-0.5 rounded text-sm">IMDb ${movie.rating}</span>
            </div>
            <p class="text-slate-300 leading-relaxed mb-8 text-lg">
                ${movie.description}
            </p>
            <div class="space-y-4 border-t border-white/10 pt-6">
                <p><strong class="text-indigo-400">Director:</strong> ${movie.director}</p>
                <p><strong class="text-indigo-400">Reparto:</strong> ${movie.cast.join(', ')}</p>
            </div>
            <button onclick="showView('home')" class="mt-8 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-8 rounded-full transition shadow-lg w-fit">
                Ver Tráiler
            </button>
        </div>
    `;
    
    showView('detail');
}

function showView(viewName) {
    const home = document.getElementById('home-view');
    const detail = document.getElementById('detail-view');
    
    if (viewName === 'home') {
        home.classList.remove('hidden');
        detail.classList.add('hidden');
        window.scrollTo(0, 0);
    } else {
        home.classList.add('hidden');
        detail.classList.remove('hidden');
        window.scrollTo(0, 0);
    }
}

window.onload = Carousel;