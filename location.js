// location.js - Finds the nearest NET tram stop using GPS
const NET_STOPS_COORDS = [
  { name: "Hucknall", lat: 53.0355, lon: -1.1982 },
  { name: "Butler's Hill", lat: 53.0256, lon: -1.1965 },
  { name: "Moor Bridge", lat: 53.0124, lon: -1.1947 },
  { name: "Bulwell Forest", lat: 53.0053, lon: -1.1969 },
  { name: "Bulwell", lat: 53.0006, lon: -1.1973 },
  { name: "Highbury Vale", lat: 52.9901, lon: -1.1932 },
  { name: "David Lane", lat: 52.9845, lon: -1.1868 },
  { name: "Basford", lat: 52.9801, lon: -1.1823 },
  { name: "Wilkinson Street", lat: 52.9718, lon: -1.1782 },
  { name: "Radford Road", lat: 52.9678, lon: -1.1725 },
  { name: "Hyson Green Market", lat: 52.9642, lon: -1.1681 },
  { name: "The Forest", lat: 52.9619, lon: -1.1604 },
  { name: "High School", lat: 52.9592, lon: -1.1558 },
  { name: "Nottingham Trent University", lat: 52.9566, lon: -1.1531 },
  { name: "Royal Centre", lat: 52.9547, lon: -1.1507 },
  { name: "Old Market Square", lat: 52.9531, lon: -1.1492 },
  { name: "Lace Market", lat: 52.9515, lon: -1.1449 },
  { name: "Nottingham Station", lat: 52.9472, lon: -1.1467 },
  { name: "Queens Walk", lat: 52.9395, lon: -1.1489 },
  { name: "Meadows Embankment", lat: 52.9348, lon: -1.1511 },
  { name: "NG2", lat: 52.9362, lon: -1.1654 },
  { name: "Gregory Street", lat: 52.9341, lon: -1.1812 },
  { name: "Queen's Medical Centre", lat: 52.9389, lon: -1.1874 },
  { name: "University of Nottingham", lat: 52.9368, lon: -1.1965 },
  { name: "University Boulevard", lat: 52.9312, lon: -1.2014 },
  { name: "Middle Street", lat: 52.9275, lon: -1.2136 },
  { name: "Beeston Centre", lat: 52.9268, lon: -1.2179 },
  { name: "Chilwell Road", lat: 52.9241, lon: -1.2268 },
  { name: "High Road - Central College", lat: 52.9219, lon: -1.2351 },
  { name: "Cator Lane", lat: 52.9198, lon: -1.2432 },
  { name: "Bramcote Lane", lat: 52.9181, lon: -1.2519 },
  { name: "Eskdale Drive", lat: 52.9165, lon: -1.2598 },
  { name: "Inham Road", lat: 52.9154, lon: -1.2682 },
  { name: "Toton Lane", lat: 52.9175, lon: -1.2778 },
  { name: "Phoenix Park", lat: 52.9896, lon: -1.2155 },
  { name: "Cinderhill", lat: 52.9882, lon: -1.2061 },
  { name: "Wilford Village", lat: 52.9301, lon: -1.1558 },
  { name: "Wilford Lane", lat: 52.9255, lon: -1.1589 },
  { name: "Compton Acres", lat: 52.9198, lon: -1.1612 },
  { name: "Ruddington Lane", lat: 52.9142, lon: -1.1635 },
  { name: "Southchurch Drive North", lat: 52.9078, lon: -1.1742 },
  { name: "Rivergreen", lat: 52.9035, lon: -1.1778 },
  { name: "Clifton Centre", lat: 52.9001, lon: -1.1765 },
  { name: "Holy Trinity", lat: 52.8962, lon: -1.1789 },
  { name: "Summerwood Lane", lat: 52.8924, lon: -1.1812 },
  { name: "Clifton South", lat: 52.8885, lon: -1.1835 }
];

function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearestStop(onSuccess, onError) {
  if (!navigator.geolocation) {
    if (onError) onError("Geolocation is not supported by your browser.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      let nearest = null;
      let shortest = Infinity;

      for (const stop of NET_STOPS_COORDS) {
        const dist = getDistanceKm(latitude, longitude, stop.lat, stop.lon);
        if (dist < shortest) {
          shortest = dist;
          nearest = stop;
        }
      }

      if (onSuccess && nearest) {
        onSuccess(nearest.name, shortest.toFixed(2));
      }
    },
    (err) => {
      if (onError) onError("Location permission denied or unavailable.");
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
}
