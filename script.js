
// Selected room details
let selectedRoom = "";
let selectedPrice = 0;

// Book a room
function bookRoom(room, price) {

    selectedRoom = room;
    selectedPrice = price;

    document.getElementById("roomName").value = room;

    document.getElementById("roomPrice").value =
        "₹" + price;

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

// Search rooms
function searchRooms() {

    let destination =
        document.getElementById("destination").value;

    if (destination.trim() === "") {
        alert("Please enter your destination.");
        return;
    }

    alert("Searching rooms for " + destination);

    document.getElementById("rooms").scrollIntoView({
        behavior: "smooth"
    });
}

// Booking form submission
document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name =
        document.getElementById("guestName").value;

    let email =
        document.getElementById("email").value;

    let room =
        document.getElementById("roomName").value;

    let checkin =
        document.getElementById("bookingCheckin").value;

    let checkout =
        document.getElementById("bookingCheckout").value;

    let guests =
        document.getElementById("bookingGuests").value;

    if (!room) {
        alert("Please select a room first.");
        return;
    }

    if (new Date(checkout) <= new Date(checkin)) {
        alert("Check-out date must be after check-in date.");
        return;
    }

    let start = new Date(checkin);
    let end = new Date(checkout);

    let nights = Math.ceil(
        (end - start) / (1000 * 60 * 60 * 24)
    );

    let total = nights * selectedPrice;

    let booking = {
        name: name,
        email: email,
        room: room,
        checkin: checkin,
        checkout: checkout,
        guests: guests,
        nights: nights,
        total: total
    };

    // Save booking in browser
    let bookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
    );

    bookings.push(booking);

    localStorage.setItem(
        "bookings",
        JSON.stringify(bookings)
    );

    alert(
        "Booking Successful!\n" +
        "Room: " + room +
        "\nNights: " + nights +
        "\nTotal Amount: ₹" + total
    );

    displayBookings();

    document.getElementById("dashboard")
        .scrollIntoView({ behavior: "smooth" });

    this.reset();

    document.getElementById("roomName").value = "";
    document.getElementById("roomPrice").value = "";

    selectedRoom = "";
    selectedPrice = 0;
});

// Display bookings
function displayBookings() {

    let bookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
    );

    let details =
        document.getElementById("bookingDetails");

    if (bookings.length === 0) {

        details.innerHTML = "<p>No bookings yet.</p>";

        return;
    }

    details.innerHTML = "";

    bookings.forEach(function(booking, index) {

        details.innerHTML += `
            <div style="
                border-bottom:1px solid #ddd;
                padding:15px;
                margin-bottom:10px;
            ">

                <h3>Booking ${index + 1}</h3>

                <p><b>Guest:</b> ${booking.name}</p>

                <p><b>Email:</b> ${booking.email}</p>

                <p><b>Room:</b> ${booking.room}</p>

                <p><b>Check-in:</b> ${booking.checkin}</p>

                <p><b>Check-out:</b> ${booking.checkout}</p>

                <p><b>Guests:</b> ${booking.guests}</p>

                <p><b>Total:</b> ₹${booking.total}</p>

            </div>
        `;
    });
}

// Login
function login(event) {

    event.preventDefault();

    let email =
        document.getElementById("loginEmail").value;

    let password =
        document.getElementById("loginPassword").value;

    let user = JSON.parse(
        localStorage.getItem("stayUser") || "null"
    );

    if (
        user &&
        user.email === email &&
        user.password === password
    ) {

        alert("Login Successful!");

        document.getElementById("login").style.display =
            "none";

        document.getElementById("dashboard")
            .scrollIntoView({ behavior: "smooth" });

    } else {

        alert("Invalid email or password. Please register first.");

    }
}

// Registration
function register(event) {

    event.preventDefault();

    let name =
        document.getElementById("registerName").value;

    let email =
        document.getElementById("registerEmail").value;

    let password =
        document.getElementById("registerPassword").value;

    let user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem(
        "stayUser",
        JSON.stringify(user)
    );

    alert("Registration Successful!");

    document.getElementById("register").style.display =
        "none";

    document.getElementById("login").style.display =
        "block";

    document.getElementById("login")
        .scrollIntoView({ behavior: "smooth" });
}

// Show login section
function showLogin() {

    document.getElementById("login").style.display =
        "block";

    document.getElementById("register").style.display =
        "none";

    document.getElementById("login")
        .scrollIntoView({ behavior: "smooth" });
}

// Show registration section
function showRegister() {

    document.getElementById("register").style.display =
        "block";

    document.getElementById("login").style.display =
        "none";

    document.getElementById("register")
        .scrollIntoView({ behavior: "smooth" });
}

// Load saved bookings when website opens
window.addEventListener("load", function() {
    displayBookings();
});
