var map = L.map('map').setView([49.8171606, 15.4766247], 8);

map.attributionControl._attributions = {};
map.attributionControl.setPrefix();
map.zoomControl.setPosition('topleft');
L.control.scale({ imperial: false, maxwidth: 200 }).addTo(map);

// Background layer
/*
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);
*/

L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap & CARTO'
}).addTo(map);

// Create layer groups for different categories
var venueLayer = L.layerGroup();
var fieldTripsLayer = L.layerGroup();
var guidedToursLayer = L.layerGroup();
var hotelsLayer = L.layerGroup();
var restaurantsLayer = L.layerGroup();
var cafesLayer = L.layerGroup();
var pubsLayer = L.layerGroup();
var transportLayer = L.layerGroup();
var sightseeingLayer = L.layerGroup();

// Data venues
var venues = [
    { name: "Strahov Monastery Library", lat: 50.0863503, lon: 14.3886968 },
    { name: "National Archive", lat: 50.0960121, lon: 14.4015668, desc: "Exhibition - The Czech Lands in the Centre of Europe" },
    { name: "National Library", lat: 50.0865979, lon: 14.4160186, desc: "Map Collection of the National Library" },
    { name: "Conference Venue", lat: 50.0689086, lon: 14.4245388 },
    { name: "Workshops", lat: 49.2047619, lon: 16.5969384, desc: "Faculty of Science, Masaryk University" },
    { name: "ISHMap meeting", lat: 49.2086683, lon: 16.5943799, desc: "Moravian Library" },
    { name: "Conference Dinner", lat: 50.0698292, lon: 14.4456911, desc: "Pavilon Grébovka" }
];

// Data field trips
var fieldTrips = [
    { name: "Valdštejnská Lodžie", lat: 50.4495621, lon: 15.3784161 },
    { name: "Opočno Castle", lat: 50.2648988, lon: 16.1153414 },
    { name: "Hospital Kuks", lat: 50.3974926, lon: 15.8894696 },
];

// Data guided tours
var guidedTours = [
    { name: "Strahov Monastery Library", lat: 50.0863503, lon: 14.3886968 },
    { name: "National Archive", lat: 50.0960121, lon: 14.4015668 },
    { name: "National Library", lat: 50.0865979, lon: 14.4160186 }
];

// Data hotels
var hotels = [
    { name: "Occidental Praha Five", lat: 50.0666851, lon: 14.4025104 },
    { name: "Grand Hotel Prague Towers", lat: 50.0629901, lon: 14.4316397 },
];

// Data transport
var transport = [
    { name: "Václav Havel Airport", lat: 50.1017910, lon: 14.2631811, },
    { name: "Prague Main Train Station", lat: 50.0832088, lon: 14.4353058 },
    { name: " Tram stop Albertov", lat: 50.0670689, lon: 14.421664 }
];

// Data sightseeing
var sightseeing = [
    { name: "Prague Castle", lat: 50.0910966, lon: 14.4016165 },
    { name: "St. Vitus Cathedral", lat: 50.0908918, lon: 14.4005114, desc: "Gothic cathedral inside Prague Castle" },
    { name: "Prague Astronomical Clock", lat: 50.0870215, lon: 14.4207065 },
    { name: "Old Town Bridge Tower", lat: 50.0862306, lon: 14.4136141 },
    { name: "Memorial to the Victims of Communism", lat: 50.0811535, lon: 14.4041143 },
    { name: "National Monument at Vítkov", lat: 50.0883569, lon: 14.4495220, desc: "Monument with panoramic views of Prague" },
    { name: "Vyšehrad", lat: 50.0641941, lon: 14.4188977, desc: "Historic fort with views over the Vltava river" },
    { name: "Vyhlídka - Congress Center", lat: 50.0632133, lon: 14.4296274, desc: "Viewpoint near Congress Center, Praha 4" },
    { name: "Old Town Square", lat: 50.0875692, lon: 14.4211874 },
    { name: "Lennon Wall", lat: 50.0862506, lon: 14.4067918, desc: "Iconic graffiti wall, Malá Strana" },
    { name: "The Powder Tower", lat: 50.0872730, lon: 14.4277887, desc: "Gothic tower at the entrance to Old Town" },
    { name: "Statue of Saint Wenceslas", lat: 50.0797799, lon: 14.4297318, desc: "Iconic equestrian statue, Wenceslas Square" },
    { name: "National Museum", lat: 50.0789704, lon: 14.4309369, desc: "Neo-Renaissance museum at Wenceslas Square" },
];

// Data restaurants
var restaurants = [
    { name: "U Fleků", lat: 50.0788000, lon: 14.4172000, url: "https://www.ufleku.cz" },
    { name: "Restaurace Mincovna", lat: 50.0882963, lon: 14.4212728, url: "https://www.restauracemincovna.cz" },
    { name: "U Pivrnce", lat: 50.0883540, lon: 14.4185440, url: "https://www.upivrnce.cz" },
    { name: "U Červeného páva", lat: 50.0865898, lon: 14.4229101 },
    { name: "Kozlovna U Paukerta", lat: 50.0819915, lon: 14.4170026, url: "https://www.kozlovna-paukert.cz" },
    { name: "Restaurace U Dvou velbloudů", lat: 50.0858749, lon: 14.4211633 },
    { name: "Pivní přístav", lat: 50.0737332, lon: 14.4142177 },
    { name: "U Kroka", lat: 50.0666104, lon: 14.4179643, url: "https://www.ukroka.cz" },
    { name: "Hostinec na Výtoni", lat: 50.0678574, lon: 14.4153899 },
    { name: "Pod Vyšehradem", lat: 50.0670350, lon: 14.4167725 },
    { name: "Na Hradbách", lat: 50.0636012, lon: 14.4220077 },
    { name: "Smíchovský radniční sklípek", lat: 50.0727632, lon: 14.4069400, url: "https://www.radnicnisklipek.cz" },
    { name: "Smíchovna", lat: 50.0702708, lon: 14.4048608 },
    { name: "Tradice Original Czech Restaurant", lat: 50.0691197, lon: 14.4013825 },
    { name: "Restaurace U Bansethů", lat: 50.0629240, lon: 14.4399607 },
    { name: "U Pečeného Kolena", lat: 50.0571627, lon: 14.4495939 },
    { name: "Manifesto Market Anděl", lat: 50.0693051, lon: 14.4042358 },
    { name: "The Italians | Wine & Food", lat: 50.0631245, lon: 14.4103504, url: "https://www.theitalians.cz" },
    { name: "Pasta Fidli Pizzeria", lat: 50.0770570, lon: 14.4043405 },
    { name: "Restaurace U Bansethů", lat: 50.0629240, lon: 14.4399607 },
    { name: "GRØN Bistro", lat: 50.0764792, lon: 14.4341271 },
    { name: "Pizzeria Da Pietro", lat: 50.0725004, lon: 14.4332161 },
];

// Data pubs
var pubs = [
    { name: "Hany Bany", lat: 50.0879372, lon: 14.4162121, desc: "Classic Czech pub, cash only, great prices" },
    { name: "U Kunštátů - Craft Beer", lat: 50.0854300, lon: 14.4170134, desc: "Craft beer bar, Old Town, beer tasting boards" },
    { name: "FAT CAT Old Town", lat: 50.0860664, lon: 14.4187637, desc: "Popular pub & bar, Karlova, Staré Město" },
    { name: "The Beer Spot Prague", lat: 50.0805173, lon: 14.4058639 },
    { name: "U Fleků", lat: 50.0788000, lon: 14.4172000, url: "https://www.ufleku.cz" },
    { name: "Hospoda U Benyho", lat: 50.0776437, lon: 14.4421673 },
    { name: "Bašta Neighborhood Brewery", lat: 50.0628617, lon: 14.4398265 },
    { name: "Mark's Pub", lat: 50.0703769, lon: 14.4032858 },
];

//Data cafe
var cafes = [
    { name: "The Spot Malá Strana", lat: 50.0780891, lon: 14.4043770, url: "https://www.thespotprague.cz" },
    { name: "Bistro Monk", lat: 50.0859057, lon: 14.4200254, url: "https://www.bistromonk.cz" },
    { name: "Klub Betlémská", lat: 50.0844835, lon: 14.4178745 },
    { name: "Merrybeans", lat: 50.0674527, lon: 14.4182531, url: "https://www.merrybeans.cz" },
    { name: "MATOKA Georgian Brunch & Coffee", lat: 50.0760456, lon: 14.4378953 },
    { name: "ô-mai Coffee & Brunch", lat: 50.0723362, lon: 14.4361346, url: "https://www.omai.cz" },
    { name: "Version Coffee", lat: 50.0767525, lon: 14.4333945 },
    { name: "Ty kávo!", lat: 50.0705280, lon: 14.4059455 },
    { name: "Kavárna co hledá jméno", lat: 50.0697543, lon: 14.4039134, url: "https://www.kavarnacohledajmeno.cz" },
    { name: "Liberica Cafe", lat: 50.0886190, lon: 14.4168818 },
    { name: "onesip coffee", lat: 50.0912818, lon: 14.4253929 },
    { name: "Café Tone", lat: 50.0724678, lon: 14.4073683 },
    { name: "Café v zahradě", lat: 50.0639660, lon: 14.4399592 },
];

function createAwesomeMarker(icon, markerColor) {
    return L.AwesomeMarkers.icon({
        icon: icon,
        prefix: 'fa',
        markerColor: markerColor
    });
}

// Helper to build content string
function buildContent(item) {
    var content = `<b>${item.name}</b>`;
    if (item.url) {
        // Ensure URL has http if missing for the href
        var link = item.url.startsWith('http') ? item.url : `https://${item.url}`;
        content += `<br><a href='${link}' target='_blank'>${item.url}</a>`;
    }
    if (item.details) content += `<br>${item.details}`;
    if (item.desc) content += `<br><i>Tip: ${item.desc}</i>`;
    return content;
}

// 1. Conference Venues (Keeping as Permanent Labels/Tooltips)
venues.forEach(function (venue) {
    L.marker([venue.lat, venue.lon], { icon: createAwesomeMarker('circle', 'red') })
        .bindTooltip(`<b>${venue.name}</b>`, { permanent: true, direction: 'top', offset: [0, -20], opacity: 0.8 })
        .addTo(venueLayer);
});

// 2. Field Trips (Popups)
fieldTrips.forEach(function (trip) {
    L.marker([trip.lat, trip.lon], { icon: createAwesomeMarker('map', 'blue') })
        .bindPopup(buildContent(trip), { className: 'transparent-popup', closeButton: false })
        .addTo(fieldTripsLayer);
});

// 3. Guided Tours (Popups)
guidedTours.forEach(function (tour) {
    L.marker([tour.lat, tour.lon], { icon: createAwesomeMarker('walking', 'darkblue') })
        .bindPopup(buildContent(tour), { className: 'transparent-popup', closeButton: false })
        .addTo(guidedToursLayer);
});

// 4. Transport (Popups)
transport.forEach(function (node) {
    L.marker([node.lat, node.lon], { icon: createAwesomeMarker('bus', 'cadetblue') })
        .bindPopup(buildContent(node), { className: 'transparent-popup', closeButton: false })
        .addTo(transportLayer);
});

function getLinesColor(property) {
    switch (property) {
        case 'T12': return '#558e90';
        case 'TB26': return '#426E70';
        case 'TB25': return '#426E70';
        default: return '#ff7f00';
    }
};

// 5. Sightseeing (Popups)
sightseeing.forEach(function (landmark) {
    L.marker([landmark.lat, landmark.lon], { icon: createAwesomeMarker('landmark', 'green') })
        .bindPopup(buildContent(landmark), { className: 'transparent-popup', closeButton: false })
        .addTo(sightseeingLayer);
});

// 6. Hotels (Popups)
hotels.forEach(function (hotel) {
    L.marker([hotel.lat, hotel.lon], { icon: createAwesomeMarker('bed', 'darkblue') })
        .bindPopup(buildContent(hotel), { className: 'transparent-popup', closeButton: false })
        .addTo(hotelsLayer);
});

// 7. Restaurants (Popups)
restaurants.forEach(function (restaurant) {
    L.marker([restaurant.lat, restaurant.lon], { icon: createAwesomeMarker('utensils', 'darkpurple') })
        .bindPopup(buildContent(restaurant), { className: 'transparent-popup', closeButton: false })
        .addTo(restaurantsLayer);
});

// 8. Cafes (Popups)
cafes.forEach(function (cafe) {
    L.marker([cafe.lat, cafe.lon], { icon: createAwesomeMarker('mug-saucer', 'purple') })
        .bindPopup(buildContent(cafe), { className: 'transparent-popup', closeButton: false })
        .addTo(cafesLayer);
});

// 9. Pubs (Popups)
pubs.forEach(function (pub) {
    L.marker([pub.lat, pub.lon], { icon: createAwesomeMarker('beer-mug-empty', 'orange') })
        .bindPopup(buildContent(pub), { className: 'transparent-popup', closeButton: false })
        .addTo(pubsLayer);
});

// --- URL Parameter Logic ---
function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    return params.get('layers') ? params.get('layers').split(',') : [];
}

var activeLayers = getUrlParams();
if (activeLayers.includes("hotels")) hotelsLayer.addTo(map);
if (activeLayers.includes("restaurants")) restaurantsLayer.addTo(map);
if (activeLayers.includes("pubs")) pubsLayer.addTo(map);
if (activeLayers.includes("transport")) transportLayer.addTo(map);
if (activeLayers.includes("sightseeing")) sightseeingLayer.addTo(map);
if (activeLayers.includes("venues")) venueLayer.addTo(map);
if (activeLayers.includes("fieldtrips")) fieldTripsLayer.addTo(map);
if (activeLayers.includes("guidedtours")) guidedToursLayer.addTo(map);
if (activeLayers.includes("cafes")) cafesLayer.addTo(map);

// Layer control
var overlayMaps = {
    "Conference Venues": venueLayer,
    "Field Trips": fieldTripsLayer,
    "Guided Tours": guidedToursLayer,
    "Hotels": hotelsLayer,
    "Restaurants": restaurantsLayer,
    "Pubs": pubsLayer,
    "Cafes": cafesLayer,
    "Sightseeing": sightseeingLayer,
    "Transport": transportLayer
};

L.control.layers(null, overlayMaps, { collapsed: false }).addTo(map);