// EventHub - Event Management & Ticket Booking Platform
// Main JavaScript File

// Sample Event Data
const eventsData = [
    {
        id: 1,
        title: "Tech Conference 2026",
        category: "Technology",
        organizer: "TechWorld Inc.",
        venue: "Convention Center, New York",
        date: "2026-08-15",
        time: "09:00 AM",
        price: 299,
        availableSeats: 150,
        totalSeats: 500,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
        description: "Join us for the biggest tech conference of the year featuring industry leaders, workshops, and networking opportunities.",
        agenda: [
            { time: "09:00 AM", title: "Registration & Breakfast" },
            { time: "10:00 AM", title: "Keynote: Future of AI" },
            { time: "12:00 PM", title: "Lunch Break" },
            { time: "02:00 PM", title: "Workshop Sessions" },
            { time: "04:00 PM", title: "Panel Discussion" },
            { time: "06:00 PM", title: "Networking Reception" }
        ],
        speakers: [
            { name: "Dr. Sarah Chen", role: "AI Research Lead", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200" },
            { name: "John Smith", role: "CTO, TechCorp", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" },
            { name: "Emily Johnson", role: "Product Manager", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400",
            "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400",
            "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400"
        ],
        ticketTypes: [
            { type: "General", price: 299, features: ["Access to all sessions", "Conference materials"] },
            { type: "VIP", price: 499, features: ["Priority seating", "Exclusive networking", "Lunch included"] },
            { type: "Student", price: 149, features: ["Access to all sessions", "Student ID required"] }
        ],
        city: "New York",
        isFree: false
    },
    {
        id: 2,
        title: "Summer Music Festival",
        category: "Music",
        organizer: "Music Events Co.",
        venue: "Central Park, New York",
        date: "2026-07-20",
        time: "04:00 PM",
        price: 0,
        availableSeats: 2000,
        totalSeats: 5000,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800",
        description: "Free outdoor music festival featuring local and international artists. Food trucks and activities for all ages.",
        agenda: [
            { time: "04:00 PM", title: "Gates Open" },
            { time: "05:00 PM", title: "Opening Act" },
            { time: "07:00 PM", title: "Main Performance" },
            { time: "09:00 PM", title: "Headliner" }
        ],
        speakers: [
            { name: "DJ Maxwell", role: "Headliner", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200" },
            { name: "Luna Rose", role: "Featured Artist", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400",
            "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400",
            "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=400"
        ],
        ticketTypes: [
            { type: "General Admission", price: 0, features: ["Free entry", "Standing area"] },
            { type: "VIP Access", price: 150, features: ["Seated area", "VIP lounge access", "Free drinks"] }
        ],
        city: "New York",
        isFree: true
    },
    {
        id: 3,
        title: "Art Exhibition Opening",
        category: "Arts",
        organizer: "Modern Art Gallery",
        venue: "Art Gallery, Los Angeles",
        date: "2026-08-05",
        time: "06:00 PM",
        price: 45,
        availableSeats: 100,
        totalSeats: 200,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=800",
        description: "Exclusive opening night for our new contemporary art exhibition. Meet the artists and enjoy complimentary refreshments.",
        agenda: [
            { time: "06:00 PM", title: "Welcome Reception" },
            { time: "07:00 PM", title: "Artist Talks" },
            { time: "08:00 PM", title: "Gallery Tour" },
            { time: "09:00 PM", title: "Networking" }
        ],
        speakers: [
            { name: "Maria Garcia", role: "Curator", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200" },
            { name: "Alex Turner", role: "Featured Artist", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=400",
            "https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=400",
            "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=400"
        ],
        ticketTypes: [
            { type: "Standard", price: 45, features: ["Gallery access", "Refreshments"] },
            { type: "Patron", price: 100, features: ["Private tour", "Artist meet & greet", "Catalog included"] }
        ],
        city: "Los Angeles",
        isFree: false
    },
    {
        id: 4,
        title: "Business Networking Summit",
        category: "Business",
        organizer: "Business Connect",
        venue: "Marriott Hotel, Chicago",
        date: "2026-09-10",
        time: "08:30 AM",
        price: 199,
        availableSeats: 75,
        totalSeats: 300,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800",
        description: "Connect with industry professionals and potential partners. Speed networking, workshops, and keynote speakers.",
        agenda: [
            { time: "08:30 AM", title: "Registration & Coffee" },
            { time: "09:00 AM", title: "Opening Keynote" },
            { time: "10:30 AM", title: "Speed Networking" },
            { time: "12:00 PM", title: "Lunch & Learn" },
            { time: "02:00 PM", title: "Workshop Sessions" },
            { time: "04:00 PM", title: "Closing Remarks" }
        ],
        speakers: [
            { name: "Michael Brown", role: "CEO, BusinessHub", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200" },
            { name: "Jennifer Lee", role: "Entrepreneur", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400",
            "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400"
        ],
        ticketTypes: [
            { type: "Regular", price: 199, features: ["All sessions", "Lunch included"] },
            { type: "Premium", price: 349, features: ["VIP seating", "Exclusive dinner", "1-on-1 coaching"] }
        ],
        city: "Chicago",
        isFree: false
    },
    {
        id: 5,
        title: "Food & Wine Festival",
        category: "Food",
        organizer: "Culinary Events",
        venue: "Waterfront Park, San Francisco",
        date: "2026-07-25",
        time: "11:00 AM",
        price: 85,
        availableSeats: 500,
        totalSeats: 1000,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
        description: "Taste dishes from top local chefs and sample wines from premier vineyards. Cooking demonstrations and live entertainment.",
        agenda: [
            { time: "11:00 AM", title: "Festival Opens" },
            { time: "12:00 PM", title: "Chef Demonstrations" },
            { time: "02:00 PM", title: "Wine Tasting" },
            { time: "04:00 PM", title: "Live Cooking Competition" },
            { time: "06:00 PM", title: "Sunset Dinner" }
        ],
        speakers: [
            { name: "Chef Marco", role: "Executive Chef", image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=200" },
            { name: "Sofia Martinez", role: "Sommelier", image: "https://images.unsplash.com/photo-1583394293214-28ez15de0ba9?w=200" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400",
            "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400",
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400"
        ],
        ticketTypes: [
            { type: "Tasting Pass", price: 85, features: ["Unlimited tastings", "Demonstrations"] },
            { type: "VIP Experience", price: 175, features: ["Reserved seating", "Meet the chefs", "Exclusive wines"] }
        ],
        city: "San Francisco",
        isFree: false
    },
    {
        id: 6,
        title: "Wellness & Yoga Retreat",
        category: "Health",
        organizer: "Zen Wellness",
        venue: "Mountain Resort, Denver",
        date: "2026-08-20",
        time: "07:00 AM",
        price: 149,
        availableSeats: 30,
        totalSeats: 50,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800",
        description: "A day of mindfulness, yoga sessions, meditation, and wellness workshops in the beautiful mountains.",
        agenda: [
            { time: "07:00 AM", title: "Sunrise Yoga" },
            { time: "09:00 AM", title: "Healthy Breakfast" },
            { time: "10:30 AM", title: "Meditation Session" },
            { time: "12:00 PM", title: "Wellness Workshop" },
            { time: "02:00 PM", title: "Nature Walk" },
            { time: "04:00 PM", title: "Closing Meditation" }
        ],
        speakers: [
            { name: "Emma Wilson", role: "Yoga Instructor", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200" },
            { name: "Dr. James Park", role: "Wellness Coach", image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400",
            "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400"
        ],
        ticketTypes: [
            { type: "Day Pass", price: 149, features: ["All sessions", "Meals included"] },
            { type: "Full Retreat", price: 299, features: ["Day pass", "Massage therapy", "Take-home kit"] }
        ],
        city: "Denver",
        isFree: false
    }
];

// Local Storage Helpers
const Storage = {
    get(key, defaultValue = null) {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    },
    
    set(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    },
    
    remove(key) {
        localStorage.removeItem(key);
    }
};

// Initialize Storage
function initializeStorage() {
    if (!Storage.get('bookings')) {
        Storage.set('bookings', []);
    }
    if (!Storage.get('favorites')) {
        Storage.set('favorites', []);
    }
    if (!Storage.get('theme')) {
        Storage.set('theme', 'light');
    }
}

// Theme Management
function initTheme() {
    const theme = Storage.get('theme', 'light');
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeToggle(theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    Storage.set('theme', newTheme);
    updateThemeToggle(newTheme);
}

function updateThemeToggle(theme) {
    const toggleBtn = document.querySelector('.theme-toggle');
    if (toggleBtn) {
        toggleBtn.textContent = theme === 'light' ? '🌙' : '☀️';
    }
}

// Toast Notifications
function showToast(message, type = 'success') {
    const container = document.querySelector('.toast-container') || createToastContainer();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderLeftColor = type === 'success' ? 'var(--success-color)' : 
                                  type === 'error' ? 'var(--danger-color)' : 
                                  type === 'warning' ? 'var(--warning-color)' : 'var(--primary-color)';
    toast.textContent = message;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
}

// Event Card Template
function createEventCard(event) {
    const isFavorite = Storage.get('favorites', []).includes(event.id);
    const isSoldOut = event.availableSeats === 0;
    
    return `
        <div class="card position-relative">
            ${isSoldOut ? '<span class="sold-out">Sold Out</span>' : ''}
            <img src="${event.image}" alt="${event.title}" class="card-img-top">
            <div class="card-body">
                <span class="badge badge-primary mb-2">${event.category}</span>
                <h5 class="card-title">${event.title}</h5>
                <p class="card-text"><small>📍 ${event.venue}</small></p>
                <p class="card-text"><small>📅 ${formatDate(event.date)} at ${event.time}</small></p>
                <p class="card-text"><small>👤 ${event.organizer}</small></p>
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div>
                        <span class="price">${event.isFree ? 'Free' : '$' + event.price}</span>
                        <span class="price-label">${event.isFree ? '' : '/person'}</span>
                    </div>
                    <div class="rating">
                        ${'★'.repeat(Math.floor(event.rating))}${'☆'.repeat(5 - Math.floor(event.rating))}
                        <small>(${event.rating})</small>
                    </div>
                </div>
                <p class="card-text"><small>🪑 ${event.availableSeats} seats available</small></p>
                <div class="d-flex gap-2">
                    <a href="event-details.html?id=${event.id}" class="btn btn-primary flex-grow-1">View Details</a>
                    <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="toggleFavorite(${event.id}, this)">
                        ${isFavorite ? '❤️' : '🤍'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Format Date
function formatDate(dateString) {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Toggle Favorite
function toggleFavorite(eventId, button) {
    const favorites = Storage.get('favorites', []);
    const index = favorites.indexOf(eventId);
    
    if (index > -1) {
        favorites.splice(index, 1);
        button.classList.remove('active');
        button.textContent = '🤍';
        showToast('Removed from favorites');
    } else {
        favorites.push(eventId);
        button.classList.add('active');
        button.textContent = '❤️';
        showToast('Added to favorites');
    }
    
    Storage.set('favorites', favorites);
}

// Search Events
function searchEvents(query) {
    const lowerQuery = query.toLowerCase();
    return eventsData.filter(event => 
        event.title.toLowerCase().includes(lowerQuery) ||
        event.venue.toLowerCase().includes(lowerQuery) ||
        event.organizer.toLowerCase().includes(lowerQuery) ||
        event.category.toLowerCase().includes(lowerQuery)
    );
}

// Filter Events
function filterEvents(events, filters) {
    return events.filter(event => {
        if (filters.category && filters.category !== 'all' && event.category !== filters.category) return false;
        if (filters.city && filters.city !== 'all' && event.city !== filters.city) return false;
        if (filters.isFree !== undefined && event.isFree !== filters.isFree) return false;
        if (filters.dateFrom && new Date(event.date) < new Date(filters.dateFrom)) return false;
        if (filters.dateTo && new Date(event.date) > new Date(filters.dateTo)) return false;
        return true;
    });
}

// Sort Events
function sortEvents(events, sortBy) {
    switch (sortBy) {
        case 'newest':
            return [...events].sort((a, b) => new Date(b.date) - new Date(a.date));
        case 'price-low':
            return [...events].sort((a, b) => a.price - b.price);
        case 'price-high':
            return [...events].sort((a, b) => b.price - a.price);
        case 'rating':
            return [...events].sort((a, b) => b.rating - a.rating);
        default:
            return events;
    }
}

// Countdown Timer
function startCountdown(targetDate, elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    function updateCountdown() {
        const now = new Date().getTime();
        const target = new Date(targetDate).getTime();
        const distance = target - now;
        
        if (distance < 0) {
            element.innerHTML = '<div class="countdown-item"><div class="countdown-number">0</div><div class="countdown-label">Event Started</div></div>';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        element.innerHTML = `
            <div class="countdown-item">
                <div class="countdown-number">${days}</div>
                <div class="countdown-label">Days</div>
            </div>
            <div class="countdown-item">
                <div class="countdown-number">${hours}</div>
                <div class="countdown-label">Hours</div>
            </div>
            <div class="countdown-item">
                <div class="countdown-number">${minutes}</div>
                <div class="countdown-label">Minutes</div>
            </div>
            <div class="countdown-item">
                <div class="countdown-number">${seconds}</div>
                <div class="countdown-label">Seconds</div>
            </div>
        `;
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Seat Selection
let selectedSeats = [];

function initSeatSelection(totalSeats, occupiedSeats = []) {
    const grid = document.querySelector('.seat-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    selectedSeats = [];
    
    for (let i = 1; i <= totalSeats; i++) {
        const seat = document.createElement('div');
        seat.className = 'seat';
        seat.textContent = i;
        seat.dataset.seatNumber = i;
        
        if (occupiedSeats.includes(i)) {
            seat.classList.add('occupied');
        } else {
            seat.addEventListener('click', () => toggleSeat(seat));
        }
        
        grid.appendChild(seat);
    }
}

function toggleSeat(seat) {
    const seatNumber = parseInt(seat.dataset.seatNumber);
    
    if (seat.classList.contains('selected')) {
        seat.classList.remove('selected');
        selectedSeats = selectedSeats.filter(s => s !== seatNumber);
    } else {
        seat.classList.add('selected');
        selectedSeats.push(seatNumber);
    }
    
    updateBookingSummary();
}

function updateBookingSummary() {
    const summaryElement = document.getElementById('booking-summary');
    if (!summaryElement) return;
    
    const ticketType = document.querySelector('input[name="ticket-type"]:checked');
    const quantity = selectedSeats.length;
    
    if (!ticketType || quantity === 0) {
        summaryElement.innerHTML = '<p class="text-muted">Select ticket type and seats to see summary</p>';
        return;
    }
    
    const price = parseInt(ticketType.value);
    const total = price * quantity;
    
    summaryElement.innerHTML = `
        <div class="card">
            <div class="card-body">
                <h5 class="card-title">Booking Summary</h5>
                <hr>
                <p><strong>Ticket Type:</strong> ${ticketType.dataset.type}</p>
                <p><strong>Seats:</strong> ${selectedSeats.join(', ')}</p>
                <p><strong>Quantity:</strong> ${quantity}</p>
                <p><strong>Price per ticket:</strong> $${price}</p>
                <hr>
                <p class="price">Total: $${total}</p>
            </div>
        </div>
    `;
}

// Booking Management
function createBooking(eventId, ticketType, seats, total) {
    const event = eventsData.find(e => e.id === eventId);
    if (!event) return null;
    
    const booking = {
        id: 'BK' + Date.now(),
        eventId: eventId,
        eventTitle: event.title,
        eventDate: event.date,
        eventTime: event.time,
        venue: event.venue,
        ticketType: ticketType,
        seats: seats,
        total: total,
        status: 'confirmed',
        bookingDate: new Date().toISOString()
    };
    
    const bookings = Storage.get('bookings', []);
    bookings.push(booking);
    Storage.set('bookings', bookings);
    
    return booking;
}

// Render Bookings
function renderBookings() {
    const container = document.getElementById('bookings-container');
    if (!container) return;
    
    const bookings = Storage.get('bookings', []);
    
    if (bookings.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🎫</div>
                <h3>No bookings yet</h3>
                <p>Start exploring events and book your first ticket!</p>
                <a href="events.html" class="btn btn-primary mt-3">Browse Events</a>
            </div>
        `;
        return;
    }
    
    container.innerHTML = bookings.map(booking => `
        <div class="ticket-card">
            <div class="ticket-header">
                <h4>${booking.eventTitle}</h4>
                <p class="mb-0">Booking ID: ${booking.id}</p>
            </div>
            <div class="ticket-body">
                <div class="row">
                    <div class="col-md-6">
                        <p><strong>📅 Date:</strong> ${formatDate(booking.eventDate)}</p>
                        <p><strong>⏰ Time:</strong> ${booking.eventTime}</p>
                        <p><strong>📍 Venue:</strong> ${booking.venue}</p>
                    </div>
                    <div class="col-md-6">
                        <p><strong>🎫 Ticket Type:</strong> ${booking.ticketType}</p>
                        <p><strong>🪑 Seats:</strong> ${booking.seats.join(', ')}</p>
                        <p><strong>💰 Total:</strong> $${booking.total}</p>
                    </div>
                </div>
                <div class="qr-placeholder">
                    <span class="text-muted">QR Code</span>
                </div>
                <div class="d-flex gap-2 justify-content-center">
                    <button class="btn btn-primary" onclick="downloadTicket('${booking.id}')">Download Ticket</button>
                    <span class="badge badge-success align-self-center">${booking.status}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function downloadTicket(bookingId) {
    showToast('Ticket download started (demo feature)', 'info');
}

// Render Favorites
function renderFavorites() {
    const container = document.getElementById('favorites-container');
    if (!container) return;
    
    const favoriteIds = Storage.get('favorites', []);
    const favoriteEvents = eventsData.filter(event => favoriteIds.includes(event.id));
    
    if (favoriteEvents.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">❤️</div>
                <h3>No favorites yet</h3>
                <p>Start exploring events and save your favorites!</p>
                <a href="events.html" class="btn btn-primary mt-3">Browse Events</a>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `<div class="row g-4">${favoriteEvents.map(event => `
        <div class="col-md-6 col-lg-4">
            ${createEventCard(event)}
        </div>
    `).join('')}</div>`;
}

// Dashboard Statistics
function updateDashboard() {
    const bookings = Storage.get('bookings', []);
    const favorites = Storage.get('favorites', []);
    
    const totalEvents = eventsData.length;
    const upcomingBookings = bookings.filter(b => new Date(b.eventDate) >= new Date()).length;
    const favoriteCount = favorites.length;
    const totalTickets = bookings.reduce((sum, b) => sum + b.seats.length, 0);
    
    document.getElementById('stat-events').textContent = totalEvents;
    document.getElementById('stat-bookings').textContent = upcomingBookings;
    document.getElementById('stat-favorites').textContent = favoriteCount;
    document.getElementById('stat-tickets').textContent = totalTickets;
}

// Get Event by ID
function getEventById(id) {
    return eventsData.find(event => event.id === parseInt(id));
}

// Get Unique Categories
function getCategories() {
    return [...new Set(eventsData.map(event => event.category))];
}

// Get Unique Cities
function getCities() {
    return [...new Set(eventsData.map(event => event.city))];
}

// Form Validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('is-invalid');
        } else {
            input.classList.remove('is-invalid');
        }
    });
    
    return isValid;
}

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', function() {
    initializeStorage();
    initTheme();
    
    // Theme toggle event
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
    }
    
    // Filter form
    const filterForm = document.getElementById('filter-form');
    if (filterForm) {
        filterForm.addEventListener('submit', handleFilters);
        filterForm.addEventListener('change', handleFilters);
    }
    
    // Sort dropdown
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSort);
    }
});

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Search Handler
function handleSearch(e) {
    const query = e.target.value;
    const results = searchEvents(query);
    renderEvents(results);
}

// Filter Handler
function handleFilters(e) {
    e.preventDefault();
    
    const filters = {
        category: document.getElementById('filter-category')?.value || 'all',
        city: document.getElementById('filter-city')?.value || 'all',
        dateFrom: document.getElementById('filter-date-from')?.value || '',
        dateTo: document.getElementById('filter-date-to')?.value || '',
        isFree: document.getElementById('filter-free')?.checked ? true : 
                document.getElementById('filter-paid')?.checked ? false : undefined
    };
    
    let filtered = filterEvents(eventsData, filters);
    renderEvents(filtered);
}

// Sort Handler
function handleSort(e) {
    const sortBy = e.target.value;
    const sorted = sortEvents(eventsData, sortBy);
    renderEvents(sorted);
}

// Render Events (generic function)
function renderEvents(events) {
    const container = document.getElementById('events-container');
    if (!container) return;
    
    if (events.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔍</div>
                <h3>No events found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `<div class="row g-4">${events.map(event => `
        <div class="col-md-6 col-lg-4">
            ${createEventCard(event)}
        </div>
    `).join('')}</div>`;
}

// Newsletter Subscription
function subscribeNewsletter(email) {
    if (!email || !email.includes('@')) {
        showToast('Please enter a valid email', 'error');
        return false;
    }
    
    showToast('Successfully subscribed to newsletter!');
    return true;
}

// Share Event
function shareEvent(eventId) {
   const event = getEventById(eventId);
    if (!event) return;
    
    if (navigator.share) {
        navigator.share({
            title: event.title,
            text: event.description,
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(window.location.href);
        showToast('Link copied to clipboard!');
    }
}
