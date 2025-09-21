// Function to retrieve query parameters from the URL
function getQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const queryData = {};
    params.forEach((value, key) => {
        queryData[key] = value;
    });
    return queryData;
}

// Function to populate booking details on the confirmation page
function populateConfirmationDetails() {
    const queryParams = getQueryParams();

    // Populate the details if the elements exist
    if (document.getElementById('cardholder-name')) {
        document.getElementById('cardholder-name').textContent = queryParams['cardholder-name'] || 'N/A';
    }
    if (document.getElementById('card-number')) {
        document.getElementById('card-number').textContent = queryParams['card-number'] || 'N/A';
    }
    if (document.getElementById('expiry-date')) {
        document.getElementById('expiry-date').textContent = queryParams['expiry'] || 'N/A';
    }
}

// Call the function to populate details when the page loads
document.addEventListener('DOMContentLoaded', populateConfirmationDetails);