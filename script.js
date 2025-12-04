document.addEventListener("DOMContentLoaded", function () {
  // Fake ticket generator
  function generateFakeTickets(username) {
    const places = [
      { from: "Delhi", to: "Mumbai" },
      { from: "Chennai", to: "Bangalore" },
      { from: "Kolkata", to: "Hyderabad" },
      { from: "Pune", to: "Goa" },
      { from: "Ahmedabad", to: "Jaipur" },
    ];
    const trains = [
      { name: "Rajdhani Express", number: "12301" },
      { name: "Shatabdi Express", number: "12025" },
      { name: "Duronto Express", number: "12213" },
      { name: "Garib Rath", number: "12909" },
      { name: "Tejas Express", number: "22119" },
    ];
    const tickets = [];
    for (let i = 0; i < 4 + Math.floor(Math.random() * 2); i++) {
      const place = places[Math.floor(Math.random() * places.length)];
      const train = trains[Math.floor(Math.random() * trains.length)];
      const pnr = Math.floor(
        1000000000 + Math.random() * 9000000000
      ).toString();
      const seat = "S" + (1 + Math.floor(Math.random() * 72));
      const date = randomDate();
      tickets.push({
        pnr,
        train: train.name,
        trainNo: train.number,
        from: place.from,
        to: place.to,
        seat,
        date,
      });
    }
    return tickets;
  }

  function randomDate() {
    const today = new Date();
    const future = new Date(
      today.getTime() + Math.random() * 10 * 24 * 60 * 60 * 1000
    );
    return future.toISOString().split("T")[0];
  }

  // DOM Elements
  const loginSection = document.getElementById("login-section");
  const dashboardSection = document.getElementById("dashboard-section");
  const loginForm = document.getElementById("login-form");
  const userDisplay = document.getElementById("user-display");
  const ticketsList = document.getElementById("tickets-list");
  const logoutBtn = document.getElementById("logout-btn");

  let currentUser = null;
  let userTickets = [];

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    if (!username) return;
    currentUser = username;
    userTickets = generateFakeTickets(username);
    showDashboard();
  });

  logoutBtn.addEventListener("click", function () {
    currentUser = null;
    userTickets = [];
    loginSection.classList.remove("hidden");
    dashboardSection.classList.add("hidden");
    loginForm.reset();
  });

  function showDashboard() {
    userDisplay.textContent = currentUser;
    loginSection.classList.add("hidden");
    dashboardSection.classList.remove("hidden");
    renderTickets();
  }

  function showSuccessMessage(msg) {
    const msgDiv = document.getElementById("success-message");
    if (!msgDiv) return;
    msgDiv.textContent = msg;
    msgDiv.className = "success-message";
    setTimeout(() => {
      msgDiv.textContent = "";
      msgDiv.className = "";
    }, 2000);
  }

  function renderTickets() {
    ticketsList.innerHTML = "";
    if (userTickets.length === 0) {
      ticketsList.innerHTML =
        '<div class="empty-state">No tickets found. Book your first journey!</div>';
      return;
    }
    userTickets.forEach((ticket, idx) => {
      const card = document.createElement("div");
      card.className = "ticket-card";
      card.innerHTML = `
        <div><span>PNR:</span> ${ticket.pnr}</div>
        <div><span>Train:</span> ${ticket.train} (${ticket.trainNo})</div>
        <div><span>From:</span> ${ticket.from} <span>To:</span> ${ticket.to}</div>
        <div><span>Date:</span> ${ticket.date}</div>
        <div><span>Seat:</span> ${ticket.seat}</div>
        <button data-idx="${idx}" class="cancel-btn">Cancel Ticket</button>
    `;
      ticketsList.appendChild(card);
    });
    // Add event listeners for cancel buttons
    document.querySelectorAll(".cancel-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const idx = parseInt(this.getAttribute("data-idx"));
        userTickets.splice(idx, 1);
        renderTickets();
      });
    });
  }

  // Remove train selection from booking, assign randomly
  const trainOptions = [
    { name: "Rajdhani Express", number: "12301" },
    { name: "Shatabdi Express", number: "12025" },
    { name: "Duronto Express", number: "12213" },
    { name: "Garib Rath", number: "12909" },
    { name: "Tejas Express", number: "22119" },
  ];

  // Booking form logic
  const bookForm = document.getElementById("book-ticket-form");
  if (bookForm) {
    bookForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const source = document.getElementById("source").value.trim();
      const destination = document.getElementById("destination").value.trim();
      const date = document.getElementById("date").value;
      if (!source || !destination || !date) return;
      // Assign a random train
      const train =
        trainOptions[Math.floor(Math.random() * trainOptions.length)];
      const pnr = Math.floor(
        1000000000 + Math.random() * 9000000000
      ).toString();
      const seat = "S" + (1 + Math.floor(Math.random() * 72));
      const ticket = {
        pnr,
        train: train.name,
        trainNo: train.number,
        from: source,
        to: destination,
        seat,
        date,
      };
      userTickets.unshift(ticket);
      console.log("Ticket booked:", ticket);
      console.log("All tickets:", userTickets);
      dashboardSection.classList.remove("hidden"); // Ensure dashboard is visible
      renderTickets();
      showSuccessMessage("Ticket booked!");
      bookForm.reset();
    });
  }
});
