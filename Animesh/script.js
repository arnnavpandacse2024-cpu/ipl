let currentTicketPrice = 1500;

function updateTicketInfo() {
    const stadium = document.getElementById('stadium').value;
    const gallery = document.getElementById('gallery').value;
    
    // Extract price from gallery option
    const priceMatch = gallery.match(/₹(\d+)/);
    if (priceMatch) {
        currentTicketPrice = parseInt(priceMatch[1]);
        document.getElementById('ticketPrice').textContent = `₹${currentTicketPrice}`;
        calculateTotal();
        updateSummary();
    }
}

function calculateTotal() {
    const numTickets = parseInt(document.getElementById('numTickets').value);
    const total = currentTicketPrice * numTickets;
    document.getElementById('totalAmount').textContent = `₹${total}`;
    updateSummary();
}

function updateSummary() {
    const stadium = document.getElementById('stadium').value;
    const gallery = document.getElementById('gallery').value;
    const fullName = document.getElementById('fullName').value;
    const numTickets = document.getElementById('numTickets').value;
    const total = document.getElementById('totalAmount').textContent;

    const summaryContent = document.getElementById('summaryContent');
    
    if (fullName && stadium && gallery) {
        summaryContent.innerHTML = `
            <div style="text-align: left;">
                <p><strong>Stadium:</strong> ${stadium}</p>
                <p><strong>Gallery:</strong> ${gallery}</p>
                <p><strong>Customer:</strong> ${fullName}</p>
                <p><strong>Tickets:</strong> ${numTickets}</p>
                <p><strong>Total:</strong> ${total}</p>
            </div>
        `;
    } else {
        summaryContent.innerHTML = '<p>Please fill all details to see summary</p>';
    }
}

function bookTicket() {
    const form = document.getElementById('bookingForm');
    
    if (form.checkValidity()) {
        const bookingData = {
            stadium: document.getElementById('stadium').value,
            gallery: document.getElementById('gallery').value,
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            numTickets: document.getElementById('numTickets').value,
            totalAmount: document.getElementById('totalAmount').textContent,
            bookingId: 'IPL' + Date.now().toString().slice(-6),
            bookingTime: new Date().toLocaleString()
        };

        // Display success modal
        document.getElementById('bookingDetails').innerHTML = `
            <div class="success-details">
                <h3>Booking Successful!</h3>
                <p><strong>Booking ID:</strong> ${bookingData.bookingId}</p>
                <p><strong>Stadium:</strong> ${bookingData.stadium}</p>
                <p><strong>Gallery:</strong> ${bookingData.gallery}</p>
                <p><strong>Customer:</strong> ${bookingData.fullName}</p>
                <p><strong>Total Amount:</strong> ${bookingData.totalAmount}</p>
                <p><strong>Booked on:</strong> ${bookingData.bookingTime}</p>
            </div>
            <p style="margin-top: 20px; color: #666;">
                Thank you for booking with IPL! Show this booking ID at the venue.
            </p>
        `;
        
        document.getElementById('successModal').style.display = 'block';
        
        // Log booking data (in real app, send to server)
        console.log('Booking Data:', bookingData);
    } else {
        alert('Please fill all required fields correctly!');
    }
}

function resetForm() {
    document.getElementById('bookingForm').reset();
    document.getElementById('ticketPrice').textContent = '₹1500';
    document.getElementById('totalAmount').textContent = '₹1500';
    currentTicketPrice = 1500;
    document.getElementById('summaryContent').innerHTML = '<p>Please fill all details to see summary</p>';
}

function closeModal() {
    document.getElementById('successModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('successModal');
    if (event.target == modal) {
        closeModal();
    }
}

// Initialize summary on page load
document.addEventListener('DOMContentLoaded', function() {
    updateSummary();
});