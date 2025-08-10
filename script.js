document.getElementById('bookingForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const from = document.getElementById('from').value.trim();
    const to = document.getElementById('to').value.trim();
    const date = document.getElementById('date').value;
    const seatType = document.getElementById('seatType').value;

    if (!name || !email || !from || !to || !date || !seatType) {
        alert('Please fill in all fields.');
        return;
    }

    alert(`✅ Booking Confirmed!
Passenger: ${name}
From: ${from} ➡ To: ${to}
Date: ${date}
Seat: ${seatType}
Confirmation sent to: ${email}`);
});
