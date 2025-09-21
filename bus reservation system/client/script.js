document.addEventListener("DOMContentLoaded", function () {
    // Home Page Search Form
    if (document.getElementById("searchForm")) {
        document.getElementById("searchForm").addEventListener("submit", function (e) {
            e.preventDefault();
            window.location.href = "search.html";
        });
    }

    // Display Available Buses
    if (document.getElementById("busList")) {
        const buses = [
            { id: 1, name: "Express Bus", price: 500 },
            { id: 2, name: "Luxury Bus", price: 800 },
        ];
        const busList = document.getElementById("busList");
        buses.forEach(bus => {
            const li = document.createElement("li");
            li.innerHTML = `${bus.name} - ₹${bus.price} 
            <button onclick="selectBus(${bus.id}, ${bus.price})">Select</button>`;
            busList.appendChild(li);
        });
    }

    // Select Bus & Go to Seats
    window.selectBus = function (id, price) {
        localStorage.setItem("selectedBus", id);
        localStorage.setItem("busPrice", price);
        window.location.href = "seats.html";
    };

    // Payment Simulation
    if (document.getElementById("payNow")) {
        const totalAmount = localStorage.getItem("busPrice") || 0;
        document.getElementById("totalAmount").innerText = totalAmount;
        document.getElementById("payNow").addEventListener("click", function () {
            alert("Payment Successful!");
            window.location.href = "index.html";
        });
    }
});
