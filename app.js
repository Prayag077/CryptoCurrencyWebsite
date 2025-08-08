const apiURL = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd";

// Function to fetch prices
async function fetchCryptoPrices() {
    try {
        const response = await fetch(apiURL);
        const data = await response.json();

        // Update Bitcoin price
        document.querySelectorAll(".coin")[0].querySelector("h3").innerText = `$${data.bitcoin.usd}`;

        // Update Ethereum price
        document.querySelectorAll(".coin")[1].querySelector("h3").innerText = `$${data.ethereum.usd}`;

        // Update Dogecoin price
        document.querySelectorAll(".coin")[2].querySelector("h3").innerText = `$${data.dogecoin.usd}`;

    } catch (error) {
        console.error("Error fetching crypto prices:", error);
    }
}

// Fetch prices on page load
fetchCryptoPrices();

// Refresh prices every 30 seconds
setInterval(fetchCryptoPrices, 30000);