document.addEventListener("DOMContentLoaded", async () => {
    const locationName = window.locationName || "<%= listing.location %>";
    const countryName = window.countryName || "<%= listing.country %>";

    // Initialize map with default view
    const map = L.map('map').setView([20, 0], 2);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Custom Airbnb-style red marker
    const redIcon = L.icon({
        iconUrl: "data:image/svg+xml," + encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="40" viewBox="0 0 30 40">
                <path d="M15 0C8 0 2 6 2 13c0 9.9 13 27 13 27s13-17.1 13-27C28 6 22 0 15 0z" fill="#fe424d"/>
                <circle cx="15" cy="13" r="6" fill="white"/>
            </svg>
        `),
        iconSize: [30, 40],
        iconAnchor: [15, 40],
        popupAnchor: [0, -35]
    });

    try {
        // Geocode location
        const url = `https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(locationName)}&country=${encodeURIComponent(countryName)}&format=json&limit=1`;
        const res = await fetch(url, { headers: { 'User-Agent': 'wanderlust-app' } });
        const data = await res.json();

        if (data.length > 0) {
            const lat = parseFloat(data[0].lat);
            const lon = parseFloat(data[0].lon);

            map.setView([lat, lon], 12);
            L.marker([lat, lon], { icon: redIcon })
                .addTo(map)
                .bindPopup(`<b>${locationName}, ${countryName}</b>`)
                .openPopup();
        } else {
            console.warn("No coordinates found for", locationName, countryName);
        }
    } catch (err) {
        console.error("Error fetching coordinates:", err);
    }
});
