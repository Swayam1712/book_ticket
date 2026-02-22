const moviesData = [

    // ================= HOLLYWOOD =================
    {
        id: 0,
        title: 'Avengers: Endgame',
        poster: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
        rating: 8.4,
        language: 'English',
        genre: 'Action',
        duration: '3h 2m',
        description: 'Superheroes unite to reverse the damage caused by Thanos.'
    },
     {
        id: 1,
        title: 'The Notebook',
        poster: 'https://image.tmdb.org/t/p/w500/qom1SZSENdmHFNZBXbtJAU0WTlC.jpg',
        rating: 7.9,
        language: 'English',
        genre: 'Love',
        duration: '2h 3m',
        description: 'A timeless romantic drama about enduring love.'
    },
  
    {
        id: 2,
        title: 'MS DHONI THE UNTOLD STORY',
        poster: 'images/ms dhoni.jpg',
        rating: 8.2,
        language: 'Hindi',
        genre: 'Biography',
        duration: '2h 32m',
        description: 'The inspiring true story of cricket legend MS Dhoni\'s journey from humble beginnings to becoming India\'s greatest cricket captain.'
    },

    // ================= BOLLYWOOD =================
    {
        id: 3,
        title: 'Jawan',
        poster: 'https://image.tmdb.org/t/p/w500/jFt1gS4BGHlK8xt76Y81Alp4dbt.jpg',
        rating: 8.3,
        language: 'Hindi',
        genre: 'Action',
        duration: '2h 49m',
        description: 'A high-octane action thriller about justice and revenge.'
    },
    {
        id: 4,
        title: 'Harry Potter',
        poster: 'images/wp8742054-harry-potter-poster-wallpapers.jpg',
        rating: 8.1,
        language: 'English',
        genre: 'Fantasy',
        duration: '2h 32m',
        description: 'A young wizard discovers his magical powers and embarks on an epic journey to defeat dark forces threatening the magical world.'
    },
    {
        id: 5,
        title: 'Chennai Express',
        poster: 'images/Chennai_Express.jpg',
        rating: 7.2,
        language: 'Hindi',
        genre: 'Romance',
        duration: '2h 21m',
        description: 'A fun-filled romantic adventure across South India.'
    },
    {
        id: 6,
        title: 'The Hangover',
        poster: 'https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg',
        rating: 7.7,
        language: 'English',
        genre: 'Comedy',
        duration: '1h 40m',
        description: 'Three friends wake up after a wild bachelor party with no memory and must find their missing friend before the wedding.'
    },

    // ================= OLLYWOOD =================
   
      {
        id: 7,
        title: 'Interstellar',
        poster: 'images/intersttealer.jpg',
        rating: 8.6,
        language: 'English',
        genre: 'Sci-Fi',
        duration: '2h 49m',
        description: 'A visionary sci-fi epic where a team of astronauts travels through a wormhole near Saturn in search of a new home for humanity, facing time dilation and dimensional challenges.'
    },
    {
        id: 8,
        title: 'BARA-BADHU',
        poster: 'images/download.jpeg',
        rating: 7.9,
        language: 'Odia',
        genre: 'Drama',
        duration: '2h 10m',
        description: 'A village man dreams big and faces challenges.'
    },
    {
        id: 9,
        title: 'Stranger Things',
        poster: 'images/strngerthings.jpg',
        rating: 7.4,
        language: 'English',
        genre: 'Thriller',
        duration: '2h 25m',
        description: 'A supernatural thriller set in a small town.'
    },
    {
        id: 10,
        title: 'Mission Impossible',
        poster: 'images/mission.jpg',
        rating: 9.8,
        language: 'English',
        genre: 'Action',
        duration: '2h 20m',
        description: 'An action-packed Hollywood movie with powerful performances.'
    },

    // ================= HOLLYWOOD NEW =================
    {
        id: 11,
        title: 'Titanic',
        poster: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg',
        rating: 7.9,
        language: 'English',
        genre: 'Romance',
        duration: '3h 14m',
        description: 'A tragic love story aboard the Titanic.'
    },
    {
        id: 12,
        title: 'John Wick',
        poster: 'https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg',
        rating: 8.2,
        language: 'English',
        genre: 'Action',
        duration: '2h 10m',
        description: 'An ex-hitman seeks vengeance.'
    },

    // ================= BOLLYWOOD NEW =================
    {
        id: 13,
        title: 'Dilwale Dulhania Le Jayenge',
        poster: 'https://image.tmdb.org/t/p/w500/2CAL2433ZeIihfX1Hb2139CX0pW.jpg',
        rating: 8.7,
        language: 'Hindi',
        genre: 'Romance',
        duration: '3h 9m',
        description: 'A legendary romantic journey of Raj and Simran.'
    },
    {
        id: 14,
        title: 'Shershaah',
        poster: 'images/sher.jpeg',
        rating: 8.5,
        language: 'Hindi',
        genre: 'Drama',
        duration: '2h 15m',
        description: 'A patriotic war drama based on a real hero.'
    },
    {
        id: 16,
        title: 'F1',
        poster: 'f1.jpeg',
        rating: 9.1,
        language: 'English',
        genre: 'Sports',
        duration: '2h 12m',
        description: 'A thrilling sports drama about the high-stakes world of Formula 1 racing.'
    }
];

// ======================== GLOBAL VARIABLES ========================
let currentPage = 'home';
let filteredMovies = [...moviesData];

// ======================== INITIALIZATION ========================
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('moviesGrid')) {
        initHomePage();
    }
});

// ======================== HOME PAGE INITIALIZATION ========================
function initHomePage() {
    displayMovies(moviesData);
    setupSearchFunctionality();
    setupFilterButtons();
}

// ======================== MOVIE DISPLAY FUNCTIONS ========================
function displayMovies(moviesToDisplay) {
    const moviesGrid = document.getElementById('moviesGrid');
    if (!moviesGrid) return;

    moviesGrid.innerHTML = '';

    moviesToDisplay.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesGrid.appendChild(movieCard);
    });

    showLoadingSpinner(false);
}

function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';

    card.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-meta">
                <span class="movie-rating">⭐ ${movie.rating}</span>
                <span class="movie-language">${movie.language}</span>
            </div>
            <p class="movie-genre">${movie.genre}</p>
            <button class="book-btn" onclick="goToMovieDetails(${movie.id})">Book Now</button>
        </div>
    `;

    return card;
}

// ======================== SEARCH FUNCTIONALITY ========================
function setupSearchFunctionality() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    searchInput.addEventListener('input', performSearch);
}

function performSearch(e) {
    const query = e.target.value.toLowerCase();

    if (query.trim() === '') {
        displayMovies(moviesData);
        return;
    }

    const results = moviesData.filter(movie =>
        movie.title.toLowerCase().includes(query) ||
        movie.genre.toLowerCase().includes(query) ||
        movie.language.toLowerCase().includes(query)
    );

    displayMovies(results);
}

// ======================== FILTER FUNCTIONALITY ========================
let activeLanguage = 'all';
let activeGenre = 'all';

function setupFilterButtons() {
    const langChips = document.querySelectorAll('.lang-chip');
    langChips.forEach(btn => {
        btn.addEventListener('click', function() {
            langChips.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            activeLanguage = this.dataset.lang;
            applyFilters();
        });
    });

    const genreChips = document.querySelectorAll('.genre-chip');
    genreChips.forEach(btn => {
        btn.addEventListener('click', function() {
            genreChips.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            activeGenre = this.dataset.filter;
            applyFilters();
        });
    });
}

function applyFilters() {
    filteredMovies = moviesData.filter(movie => {
        const langMatch = activeLanguage === 'all' || movie.language.toLowerCase() === activeLanguage.toLowerCase();
        const genreMatch = activeGenre === 'all' || movie.genre.toLowerCase() === activeGenre.toLowerCase();
        return langMatch && genreMatch;
    });
    displayMovies(filteredMovies);
}

// ======================== NAVIGATION FUNCTIONS ========================
function goToMovieDetails(movieId) {
    showLoadingSpinner(true);
    sessionStorage.setItem('selectedMovieId', movieId);
    setTimeout(() => {
        window.location.href = `movie.html?id=${movieId}`;
    }, 300);
}

// ======================== LOADING SPINNER ========================
function showLoadingSpinner(show) {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        if (show) spinner.classList.remove('hidden');
        else spinner.classList.add('hidden');
    }
}

// ======================== SEAT BOOKING PAGE FUNCTIONS ========================
let selectedSeats = [];
const MAX_SEATS = 6;
const CONVENIENCE_FEE = 30;

// Seat categories with pricing
const SEAT_CATEGORIES = {
    RECLINER: { label: 'Recliner', price: 450, rows: ['A', 'B'], color: '#9b59b6', emoji: '👑' },
    ROYAL:    { label: 'Royal',    price: 280, rows: ['C', 'D'], color: '#e67e22', emoji: '⭐' },
    PREMIUM:  { label: 'Premium',  price: 180, rows: ['E', 'F'], color: '#27ae60', emoji: '🎬' }
};

function getSeatCategory(row) {
    for (const [key, cat] of Object.entries(SEAT_CATEGORIES)) {
        if (cat.rows.includes(row)) return cat;
    }
    return SEAT_CATEGORIES.PREMIUM;
}

function getSeatPrice(seatId) {
    const row = seatId.charAt(0);
    return getSeatCategory(row).price;
}

document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('seatGrid')) {
        initBookingPage();
    }
});

function initBookingPage() {
    const bookingData = JSON.parse(sessionStorage.getItem('bookingData') || '{}');

    if (!bookingData.movieId && bookingData.movieId !== 0) {
        alert('Invalid booking. Please start over.');
        window.location.href = 'index.html';
        return;
    }

    const movie = moviesData[bookingData.movieId];
    document.getElementById('bookingMovieTitle').textContent = movie.title;
    document.getElementById('bookingDateTime').textContent =
        `${bookingData.date} at ${bookingData.time}`;

    // Show theater if present
    if (bookingData.theater) {
        document.getElementById('bookingDateTime').textContent =
            `${bookingData.theater} | ${bookingData.date} at ${bookingData.time}`;
    }

    document.getElementById('summaryMovie').textContent = movie.title;
    document.getElementById('summaryDateTime').textContent =
        bookingData.theater
            ? `${bookingData.theater} | ${bookingData.date} at ${bookingData.time}`
            : `${bookingData.date} at ${bookingData.time}`;

    generateSeats(bookingData.movieId);
    loadBookedSeats(bookingData.movieId, bookingData.date, bookingData.time);

    document.getElementById('confirmBooking').addEventListener('click', confirmBooking);
}

function generateSeats(movieId) {
    const seatGrid = document.getElementById('seatGrid');
    if (!seatGrid) return;

    seatGrid.innerHTML = '';
    const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
    const seatsPerRow = 10;

    // Group rows by category and add category headers
    let lastCatLabel = null;
    rows.forEach(row => {
        const cat = getSeatCategory(row);
        // Insert category header when category changes
        if (cat.label !== lastCatLabel) {
            const header = document.createElement('div');
            header.className = 'seat-category-header';
            header.style.cssText = `border-left: 4px solid ${cat.color}; color: ${cat.color};`;
            header.innerHTML = `<span>${cat.emoji} ${cat.label} — ₹${cat.price}</span>`;
            seatGrid.appendChild(header);
            lastCatLabel = cat.label;
        }

        const rowDiv = document.createElement('div');
        rowDiv.className = 'seat-row';
        rowDiv.dataset.category = cat.label;

        const rowLabel = document.createElement('div');
        rowLabel.className = 'row-label';
        rowLabel.textContent = row;
        rowLabel.style.color = cat.color;
        rowDiv.appendChild(rowLabel);

        for (let i = 1; i <= seatsPerRow; i++) {
            const seat = document.createElement('div');
            const seatId = `${row}${i}`;
            seat.className = 'seat available';
            seat.dataset.seatId = seatId;
            seat.dataset.category = cat.label;
            seat.dataset.price = cat.price;
            seat.style.setProperty('--cat-color', cat.color);
            seat.textContent = i;
            seat.addEventListener('click', () => toggleSeat(seatId, seat));
            rowDiv.appendChild(seat);
        }

        seatGrid.appendChild(rowDiv);
    });
}

function toggleSeat(seatId, seatElement) {
    if (seatElement.classList.contains('booked')) {
        alert('This seat is already booked!');
        return;
    }

    if (seatElement.classList.contains('selected')) {
        seatElement.classList.remove('selected');
        seatElement.classList.add('available');
        selectedSeats = selectedSeats.filter(s => s !== seatId);
    } else {
        if (selectedSeats.length >= MAX_SEATS) {
            document.getElementById('seatWarning').textContent =
                `Maximum ${MAX_SEATS} seats can be selected!`;
            return;
        }
        seatElement.classList.remove('available');
        seatElement.classList.add('selected');
        selectedSeats.push(seatId);
        document.getElementById('seatWarning').textContent = '';
    }

    updateBookingSummary();
}

function loadBookedSeats(movieId, date, time) {
    const bookingKey = `booking_${movieId}_${date}_${time}`;
    let bookings = JSON.parse(localStorage.getItem(bookingKey) || 'null');

    // Generate realistic pre-booked seats if none exist yet
    if (!bookings) {
        const preBooked = generatePreBookedSeats(movieId, date, time);
        localStorage.setItem(bookingKey, JSON.stringify(preBooked));
        bookings = preBooked;
    }

    bookings.forEach(bookedSeatId => {
        const seatElement = document.querySelector(`[data-seat-id="${bookedSeatId}"]`);
        if (seatElement) {
            seatElement.classList.remove('available');
            seatElement.classList.add('booked');
        }
    });

    // Update availability count
    const totalSeats = 60;
    const bookedCount = document.querySelectorAll('.seat.booked').length;
    const availEl = document.getElementById('availCount');
    if (availEl) {
        availEl.textContent = `${totalSeats - bookedCount} seats available`;
    }
}

function generatePreBookedSeats(movieId, date, time) {
    // Use a deterministic seed based on movie+date+time so it's consistent
    const seed = (movieId * 7 + date.split('-').join('') * 1 + time.charCodeAt(0)) % 1000;
    const rng = (n) => {
        let x = Math.sin(seed + n) * 10000;
        return x - Math.floor(x);
    };
    
    const rows = ['A','B','C','D','E','F'];
    const bookedSeats = [];
    
    // Book 35-50% of seats depending on show time
    const isPrime = time === '5:00 PM' || time === '8:30 PM';
    const bookPercent = isPrime ? 0.50 : 0.30;
    
    rows.forEach((row, ri) => {
        for (let s = 1; s <= 10; s++) {
            if (rng(ri * 10 + s) < bookPercent) {
                bookedSeats.push(`${row}${s}`);
            }
        }
    });
    
    return bookedSeats;
}

function updateBookingSummary() {
    const seatCount = selectedSeats.length;
    
    // Compute per-category breakdown
    const catBreakdown = {};
    let ticketTotal = 0;
    selectedSeats.forEach(seatId => {
        const row = seatId.charAt(0);
        const cat = getSeatCategory(row);
        if (!catBreakdown[cat.label]) catBreakdown[cat.label] = { count: 0, price: cat.price };
        catBreakdown[cat.label].count++;
        ticketTotal += cat.price;
    });
    const totalPrice = ticketTotal + (seatCount > 0 ? CONVENIENCE_FEE : 0);

    document.getElementById('seatCount').textContent = seatCount;
    document.getElementById('summarySeats').textContent =
        selectedSeats.length > 0 ? selectedSeats.join(', ') : '-';

    // Update price breakdown display
    const breakdownContainer = document.getElementById('priceBreakdownRows');
    if (breakdownContainer) {
        let rows = '';
        for (const [label, info] of Object.entries(catBreakdown)) {
            const catConfig = Object.values(SEAT_CATEGORIES).find(c => c.label === label);
            rows += `<div class="price-row">
                <span>${catConfig ? catConfig.emoji : ''} ${label} (₹${info.price} × ${info.count})</span>
                <span>₹${info.price * info.count}</span>
            </div>`;
        }
        if (!rows) {
            rows = `<div class="price-row"><span>Ticket Price</span><span>₹0</span></div>`;
        }
        breakdownContainer.innerHTML = rows;
    }

    document.getElementById('convenienceFee').textContent = seatCount > 0 ? '30' : '0';
    document.getElementById('totalPrice').textContent = totalPrice;
    document.getElementById('confirmBooking').disabled = seatCount === 0;

    // Update availability counter
    const totalSeats = 60;
    const bookedCount = document.querySelectorAll('.seat.booked').length;
    const availEl = document.getElementById('availCount');
    if (availEl) {
        const remaining = totalSeats - bookedCount - seatCount;
        availEl.textContent = `${remaining} seats available`;
    }
}

function confirmBooking() {
    const bookingData = JSON.parse(sessionStorage.getItem('bookingData') || '{}');
    const movie = moviesData[bookingData.movieId];
    const bookingId = generateBookingId();
    
    // Calculate total from actual seat prices
    let ticketTotal = 0;
    selectedSeats.forEach(seatId => {
        ticketTotal += getSeatPrice(seatId);
    });
    const totalPrice = ticketTotal + CONVENIENCE_FEE;

    const bookingKey = `booking_${bookingData.movieId}_${bookingData.date}_${bookingData.time}`;
    const existingBookings = JSON.parse(localStorage.getItem(bookingKey) || '[]');
    const updatedBookings = [...existingBookings, ...selectedSeats];
    localStorage.setItem(bookingKey, JSON.stringify(updatedBookings));

    // Store seat prices map for confirmation page
    const seatPrices = {};
    selectedSeats.forEach(seatId => { seatPrices[seatId] = getSeatPrice(seatId); });

    const confirmationData = {
        bookingId,
        movieTitle: movie.title,
        selectedSeats: selectedSeats.join(', '),
        seatPrices,
        date: bookingData.date,
        time: bookingData.time,
        theater: bookingData.theater || '',
        totalPrice,
        city: bookingData.city
    };

    localStorage.setItem(`confirmation_${bookingId}`, JSON.stringify(confirmationData));
    sessionStorage.removeItem('bookingData');

    showLoadingSpinner(true);
    setTimeout(() => {
        window.location.href = `confirmation.html?bookingId=${bookingId}`;
    }, 300);
}

function generateBookingId() {
    return 'BK' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// ======================== CONFIRMATION PAGE FUNCTIONS ========================
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.confirmation-section')) {
        const params = new URLSearchParams(window.location.search);
        const bookingId = params.get('bookingId');

        if (!bookingId) {
            alert('Invalid booking ID');
            window.location.href = 'index.html';
            return;
        }

        const confirmationData = JSON.parse(
            localStorage.getItem(`confirmation_${bookingId}`) || '{}'
        );

        if (!confirmationData.movieTitle) {
            alert('Booking information not found');
            window.location.href = 'index.html';
            return;
        }

        displayConfirmationDetails(bookingId, confirmationData);
        generateQRCode(bookingId);
    }
});

function displayConfirmationDetails(bookingId, data) {
    document.getElementById('bookingId').textContent = bookingId;
    document.getElementById('movieName').textContent = data.movieTitle;
    document.getElementById('bookingDate').textContent = data.date;
    document.getElementById('bookingTime').textContent = data.time;
    document.getElementById('bookingCity').textContent = data.city;

    // Show theater if available
    const theaterRow = document.getElementById('theaterRow');
    const theaterEl = document.getElementById('bookingTheater');
    if (theaterRow && theaterEl) {
        if (data.theater) {
            theaterRow.style.display = 'flex';
            theaterEl.textContent = data.theater;
        } else {
            theaterRow.style.display = 'none';
        }
    }

    // Display seats with category badges
    const seatsArray = data.selectedSeats.split(', ').filter(s => s.trim() !== '');
    const seatsDisplay = document.getElementById('selectedSeats');
    seatsDisplay.innerHTML = '';
    seatsArray.forEach(seat => {
        const seatId = seat.trim();
        const cat = getSeatCategory(seatId.charAt(0));
        const seatSpan = document.createElement('span');
        seatSpan.className = 'seat-badge';
        seatSpan.style.cssText = `background: ${cat.color}; border-color: ${cat.color};`;
        seatSpan.textContent = seatId;
        seatSpan.title = `${cat.label} — ₹${cat.price}`;
        seatsDisplay.appendChild(seatSpan);
    });

    // Price breakdown per category
    const catBreakdown = {};
    let ticketTotal = 0;
    seatsArray.forEach(seatId => {
        const row = seatId.trim().charAt(0);
        const cat = getSeatCategory(row);
        if (!catBreakdown[cat.label]) catBreakdown[cat.label] = { count: 0, price: cat.price, emoji: cat.emoji };
        catBreakdown[cat.label].count++;
        ticketTotal += cat.price;
    });

    const priceBreakdownEl = document.getElementById('confirmPriceBreakdown');
    if (priceBreakdownEl) {
        let rows = '';
        for (const [label, info] of Object.entries(catBreakdown)) {
            rows += `<div class="price-row">
                <span>${info.emoji} ${label} (₹${info.price} × ${info.count})</span>
                <span>₹${info.price * info.count}</span>
            </div>`;
        }
        priceBreakdownEl.innerHTML = rows;
    }

    const seatCount = seatsArray.length;
    // Use stored totalPrice if available, otherwise calculate
    const totalAmount = data.totalPrice || (ticketTotal + 30);

    document.getElementById('totalAmount').textContent = totalAmount;
}

function generateQRCode(bookingId) {
    const qrContainer = document.getElementById('qrCode');
    if (!qrContainer) return;
    qrContainer.innerHTML = ''; // Clear any existing content - prevents double QR

    const qrData = `MELO MOVIES\nBooking ID: ${bookingId}`;

    function tryGenerateQR() {
        if (typeof QRCode !== 'undefined') {
            new QRCode(qrContainer, {
                text: qrData,
                width: 200,
                height: 200,
                colorDark: '#000000',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.H
            });
        } else {
            // Fallback: show booking ID prominently
            qrContainer.innerHTML = `<div style="width:200px;height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:2px dashed #ccc;border-radius:8px;font-size:13px;color:#555;text-align:center;padding:10px;">
                <div style="font-size:32px;">🎟️</div>
                <div style="font-weight:bold;margin-top:8px;">Booking ID</div>
                <div style="font-family:monospace;font-size:11px;margin-top:4px;word-break:break-all;">${bookingId}</div>
            </div>`;
        }
    }

    // Try immediately, retry after short delay if library not yet loaded
    if (typeof QRCode !== 'undefined') {
        tryGenerateQR();
    } else {
        setTimeout(tryGenerateQR, 500);
    }
}

function copyToClipboard() {
    const bookingId = document.getElementById('bookingId').textContent;
    navigator.clipboard.writeText(bookingId).then(() => {
        alert('Booking ID copied to clipboard!');
    }).catch(() => {
        alert('Failed to copy Booking ID');
    });
}

function downloadTicket() {
    const bookingId = document.getElementById('bookingId').textContent;
    const movieName = document.getElementById('movieName').textContent;
    const date = document.getElementById('bookingDate').textContent;
    const time = document.getElementById('bookingTime').textContent;
    const theaterEl = document.getElementById('bookingTheater');
    const theater = theaterEl ? theaterEl.textContent : '';
    const seatsArray = [];
    document.querySelectorAll('.seat-badge').forEach(badge => {
        seatsArray.push(badge.textContent);
    });
    const seats = seatsArray.join(', ');
    const total = document.getElementById('totalAmount').textContent;

    const ticketContent = `
╔════════════════════════════════════════╗
║     MELO MOVIES - TICKET CONFIRMATION   ║
╚════════════════════════════════════════╝

Booking ID: ${bookingId}
Movie: ${movieName}
${theater ? 'Theater: ' + theater + '\n' : ''}Date: ${date}
Time: ${time}
Seats: ${seats}
Total Amount: ₹${total}

Seat Categories:
  👑 Recliner (Rows A-B) — ₹450/seat
  ⭐ Royal    (Rows C-D) — ₹280/seat
  🎬 Premium  (Rows E-F) — ₹180/seat

Important Instructions:
- Arrive 15 minutes before show time
- Keep this ticket safe
- Valid ID may be required for verification
- No refunds allowed

Thank you for booking with MELO MOVIES!
    `;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(ticketContent));
    element.setAttribute('download', `ticket_${bookingId}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

// ======================== BANNER CAROUSEL ========================
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.indicator');
const totalSlides = slides.length;

function updateCarousel() {
    const carouselContainer = document.querySelector('.carousel-container');
    if (!carouselContainer) return;
    carouselContainer.style.transform = `translateX(-${currentSlide * 33.333}%)`;
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    updateCarousel();
}

let autoSlideInterval = setInterval(nextSlide, 5000);

const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

if (nextBtn) {
    nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
}
if (prevBtn) {
    prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
}

indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        goToSlide(index);
        resetAutoSlide();
    });
});

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(nextSlide, 5000);
}

// ======================== SIGN IN MODAL ========================
document.addEventListener('DOMContentLoaded', function() {
    const signInBtns = document.querySelectorAll('.sign-in-btn');
    const modal = document.getElementById('signInModal');
    const closeBtn = document.querySelector('.close-btn');
    const formBtn = document.querySelector('.form-btn');
    const googleBtn = document.querySelector('.google-btn');
    const appleBtn = document.querySelector('.apple-btn');
    const phoneBtn = document.querySelector('.phone-btn');
    const emailInput = document.getElementById('emailInput');
    const passwordInput = document.getElementById('passwordInput');

    signInBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            if (modal) modal.style.display = 'block';
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            if (modal) modal.style.display = 'none';
        });
    }

    window.addEventListener('click', function(e) {
        if (e.target == modal) modal.style.display = 'none';
    });

    if (formBtn) {
        formBtn.addEventListener('click', function() {
            const email = emailInput.value.trim();
            const password = passwordInput.value.trim();
            if (!email || !password) { alert('Please enter email and password'); return; }
            if (!isValidEmail(email)) { alert('Please enter a valid email address'); return; }
            alert('Signed in with email: ' + email);
            localStorage.setItem('userEmail', email);
            localStorage.setItem('isLoggedIn', 'true');
            modal.style.display = 'none';
            updateNavBar();
            emailInput.value = '';
            passwordInput.value = '';
        });
    }

    if (googleBtn) {
        googleBtn.addEventListener('click', function() {
            alert('Redirecting to Google Sign In...');
            localStorage.setItem('userEmail', 'user@gmail.com');
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('signInMethod', 'google');
            modal.style.display = 'none';
            updateNavBar();
        });
    }

    if (appleBtn) {
        appleBtn.addEventListener('click', function() {
            alert('Redirecting to Apple Sign In...');
            localStorage.setItem('userEmail', 'user@icloud.com');
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('signInMethod', 'apple');
            modal.style.display = 'none';
            updateNavBar();
        });
    }

    if (phoneBtn) {
        phoneBtn.addEventListener('click', function() {
            const phone = prompt('Enter your phone number:');
            if (phone) {
                alert('OTP sent to ' + phone);
                const otp = prompt('Enter the OTP:');
                if (otp) {
                    localStorage.setItem('userPhone', phone);
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('signInMethod', 'phone');
                    modal.style.display = 'none';
                    updateNavBar();
                    alert('Signed in successfully!');
                }
            }
        });
    }

    if (localStorage.getItem('isLoggedIn') === 'true') {
        updateNavBar();
    }
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function updateNavBar() {
    const signInBtns = document.querySelectorAll('.sign-in-btn');
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    signInBtns.forEach(btn => {
        if (isLoggedIn) {
            const userEmail = localStorage.getItem('userEmail') || localStorage.getItem('userPhone') || 'User';
            btn.textContent = 'Welcome, ' + (userEmail.split('@')[0] || userEmail.substring(0, 10));
            btn.style.cursor = 'pointer';
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const confirmLogout = confirm('Click OK to sign out');
                if (confirmLogout) {
                    localStorage.removeItem('isLoggedIn');
                    localStorage.removeItem('userEmail');
                    localStorage.removeItem('userPhone');
                    localStorage.removeItem('signInMethod');
                    location.reload();
                }
            });
        }
    });
}
