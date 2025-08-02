# Healthcare Appointment Booking Interface

A simple React app to view doctors and book appointments.

## Tools Used

- **React** – for building UI
- **React Router DOM** – for navigation
- **Bootstrap 5** – for layout and styling
- **React Icons** – for icons
- **JSON** – mock doctor data

## Improvements (With More Time)

- Connect to a real backend / API
- Add user login and booking history
- Show available time slots
- Add form validation and calendar picker

## Challenges & Solutions

- **Dynamic Routing**: Used `useParams()` to load doctor profile by ID  
- **Conditional Button**: Disabled "Book Appointment" if doctor is unavailable  
- **Modal Logic**: Used Bootstrap modal + React state to handle booking and confirmation  
- **Responsive Layout**: Bootstrap grid and utilities made the layout mobile-friendly

## How to Run

```bash
npm install
npm run dev
