# 🚂 Railway Reservation System (Client-Side Simulation)

This project is a standalone, client-side simulation of a basic Railway Reservation System. It is implemented entirely within a single HTML file using **HTML, CSS, and Vanilla JavaScript** to manage user authentication (simulated) and ticket booking/cancellation logic in the browser.

Since it has no backend, the user data and tickets are stored temporarily in JavaScript variables and reset upon page reload or logout.

## 🚀 Features

* **Simulated Authentication:** Any non-empty input is accepted for username/password to access the dashboard.
* **User Dashboard:** Displays a welcome message and a list of booked tickets.
* **Ticket Booking:** Users can input Source, Destination, and Date to book a new ticket.
    * New tickets are generated with random PNR, Train details, and Seat numbers for simulation.
* **Ticket Listing:** Displays currently booked tickets in structured cards.
* **Ticket Cancellation:** The "Cancel Ticket" button dynamically removes the ticket from the list.
* **Responsive Design:** Uses CSS media queries to ensure usability on smaller screens.
* **Success Feedback:** An animated success message appears temporarily after a successful booking.

## 🛠️ Usage

This project does not require any build tools or server environment.

### 1. Setup

The entire application is contained in one file.

1.  Save the provided HTML, CSS, and JavaScript code into a file named `index.html`.
2.  Open the `index.html` file directly in any modern web browser.

### 2. Login

1.  Enter a **Username** (e.g., `user123`).
2.  Enter a **Password** (any input will work).
3.  Click the **Login** button.

### 3. Dashboard

* Upon logging in, you will be greeted with a pre-populated list of fake tickets.
* Use the **Book a New Ticket** form to add a new reservation.
* Click **Cancel Ticket** to remove an existing reservation.
* Click **Logout** to return to the login screen and clear the session data.

## ⚙️ Technical Details

| Component | Role | Notes |
| :--- | :--- | :--- |
| **HTML** | Structure | Defines the login and dashboard sections. |
| **CSS** | Styling | Implements a modern, blue-themed UI with a gradient background and subtle animations (e.g., focus and hover effects). |
| **JavaScript** | Logic | Handles DOM manipulation, event listeners (login, logout, book, cancel), state management (`currentUser`, `userTickets`), and data generation (random PNRs and train details). |
| **Data Storage** | Session | Data (`userTickets`) is stored only in the browser's memory and is lost upon refresh or logout. |
