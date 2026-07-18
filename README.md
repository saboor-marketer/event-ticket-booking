# EventHub - Event Management & Ticket Booking Platform

A modern, responsive event management and ticket booking platform built with HTML5, CSS3, JavaScript (ES6), and Bootstrap 5. EventHub allows users to discover local events, compare ticket options, and manage their bookings with a clean, user-friendly interface.

## 🎯 Features

### Core Functionality
- **Event Discovery**: Browse and search events by name, venue, organizer, category, city, and price type
- **Event Details**: View comprehensive event information including agenda, speakers, gallery, and venue details
- **Ticket Booking**: Interactive seat selection with multiple ticket types and pricing tiers
- **Booking Management**: View booked tickets with QR code placeholders and booking status
- **Favorites System**: Save and manage favorite events using Local Storage
- **Dashboard**: Overview of user statistics and recent activity

### User Interface
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Dark/Light Mode**: Toggle between dark and light themes with preference saved in Local Storage
- **Modern UI**: Clean, modern interface inspired by Eventbrite and Ticketmaster
- **Interactive Components**: Toast notifications, modals, countdown timers, and animated elements

### Search & Filtering
- Search by event name, venue, or organizer
- Filter by category, date range, city, and price type (free/paid)
- Sort by newest, lowest price, highest price, or rating

## 📁 Project Structure

```
event-ticket-booking/
│
├── index.html              # Home page with hero, search, featured events, categories
├── events.html             # Event listings with search and filters
├── event-details.html      # Detailed event view with agenda, speakers, gallery
├── booking.html            # Ticket booking with seat selection
├── my-tickets.html         # User's booked tickets with QR codes
├── dashboard.html          # Statistics and overview dashboard
├── favorites.html          # Saved events with Local Storage
│
├── css/
│   └── style.css           # Main stylesheet with dark/light mode support
│
├── js/
│   └── main.js             # Main JavaScript with utilities and Local Storage helpers
│
├── assets/
│   └── images/             # Image assets directory
│
└── README.md               # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required - runs directly in the browser

### Installation
1. Clone or download the project repository
2. Open `index.html` in your web browser
3. Alternatively, use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (with http-server)
   npx http-server
   ```
4. Navigate to `http://localhost:8000` in your browser

## 🎨 Pages Overview

### Home Page (`index.html`)
- Hero section with search functionality
- Featured events (top rated)
- Trending events (most available seats)
- Upcoming events (soonest dates)
- Category browsing
- Newsletter subscription
- Footer with links and contact info

### Events Page (`events.html`)
- Comprehensive event listings
- Advanced search and filtering
- Category and city filters
- Date range filtering
- Price type filtering (free/paid)
- Multiple sorting options
- Results count display

### Event Details Page (`event-details.html`)
- Event banner and basic information
- Countdown timer to event
- Event description and schedule/agenda
- Speaker profiles with images
- Photo gallery
- Venue information with map placeholder
- Ticket types and pricing
- Favorite and share functionality

### Booking Page (`booking.html`)
- Event information summary
- Ticket type selection
- Interactive seat selection grid
- Occupied/available/selected seat states
- User information form
- Real-time booking summary
- Terms and conditions agreement

### My Tickets Page (`my-tickets.html`)
- List of all booked tickets
- Filter by all/upcoming/past events
- Ticket details with QR code placeholders
- Download ticket button (demo)
- Booking status indicators
- Ticket count display

### Dashboard Page (`dashboard.html`)
- Statistics cards (total events, bookings, favorites, tickets)
- Recent bookings list
- Quick action buttons
- Popular categories
- Overview of user activity

### Favorites Page (`favorites.html`)
- Grid of saved favorite events
- Remove from favorites functionality
- Empty state with call-to-action
- Favorites count display

## 💾 Local Storage

The application uses Local Storage to persist:
- **Bookings**: All ticket bookings with details
- **Favorites**: List of favorite event IDs
- **Theme**: User's dark/light mode preference

Data persists across browser sessions and page reloads.

## 🎨 JavaScript Concepts Used

- **Dynamic Rendering**: Template literals for dynamic HTML generation
- **Event Handling**: Click events, form submissions, input changes
- **Local Storage API**: Data persistence and retrieval
- **Array Methods**: Filter, map, sort, reduce for data manipulation
- **DOM Manipulation**: Dynamic content creation and updates
- **Form Validation**: Client-side validation with visual feedback
- **Countdown Timer**: Real-time countdown to event dates
- **Debouncing**: Optimized search input handling
- **URL Parameters**: Query string parsing for page navigation

## 🌙 Dark/Light Mode

The platform supports dark and light themes:
- Toggle button in navbar
- Theme preference saved in Local Storage
- Smooth transitions between themes
- CSS custom properties for theme variables

## 🎫 Sample Data

The application includes 6 sample events across various categories:
- Technology conferences
- Music festivals
- Art exhibitions
- Business networking events
- Food and wine festivals
- Wellness and yoga retreats

Each event includes:
- Title, category, organizer, venue
- Date, time, pricing
- Available seats and ratings
- Description and agenda
- Speaker profiles
- Photo gallery
- Multiple ticket types

## 📱 Responsive Design

The platform is fully responsive with:
- Mobile-first approach
- Bootstrap 5 grid system
- Responsive navigation with hamburger menu
- Adaptive layouts for different screen sizes
- Touch-friendly interface elements

## 🔧 Customization

### Adding New Events
Edit the `eventsData` array in `js/main.js` to add new events:

```javascript
{
    id: 7,
    title: "Your Event Name",
    category: "Category",
    organizer: "Organizer Name",
    venue: "Venue Name",
    date: "2026-12-01",
    time: "10:00 AM",
    price: 100,
    availableSeats: 50,
    totalSeats: 100,
    rating: 4.5,
    image: "image-url",
    description: "Event description",
    // ... other properties
}
```

### Styling
Modify `css/style.css` to customize:
- Color scheme (CSS custom properties)
- Component styles
- Layout and spacing
- Animations and transitions

## 🐛 Known Limitations

- QR codes are UI placeholders (no actual QR generation)
- Map integration is a placeholder (no actual map API)
- Download ticket is a demo feature
- No backend/database (data stored in Local Storage only)
- No payment processing (demo only)
- Email subscription is frontend-only

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Styling with custom properties and Flexbox/Grid
- **JavaScript (ES6+)**: Modern JavaScript features
- **Bootstrap 5**: Responsive framework and components
- **Local Storage API**: Client-side data persistence

## 📄 License

This project is open source and available for educational purposes.

## 👤 Author

Created as a demonstration of modern frontend development practices.

## 🙏 Acknowledgments

- Bootstrap 5 for the responsive framework
- Unsplash for sample event images
- Inspired by Eventbrite and Ticketmaster

---

**Note**: This is a frontend-only demonstration project. For a production application, you would need to integrate:
- Backend API for data management
- Payment gateway for ticket purchases
- User authentication system
- Email service for notifications
- QR code generation library
- Map API integration (Google Maps, Mapbox, etc.)
