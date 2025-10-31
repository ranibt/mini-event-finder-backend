import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let events = [
  {
    id: 1,
    title: "Tech Meetup",
    description: "Networking event for developers",
    location: "Bangalore",
    date: "2025-11-05",
    maxParticipants: 100,
    currentParticipants: 25,
    lat: 12.9716,
    lon: 77.5946,
  },
  {
    id: 2,
    title: "Dance Show",
    description: "Cultural performance event",
    location: "Mysore",
    date: "2025-11-20",
    maxParticipants: 50,
    currentParticipants: 10,
    lat: 12.2958,
    lon: 76.6394,
  },
];

// Haversine distance in km
function calcDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (R * c).toFixed(1);
}

// GET all events (with optional ?location=Bangalore)
app.get("/api/events", (req, res) => {
  const { location, lat, lon } = req.query;

  let filtered = events;

  if (location) {
    filtered = filtered.filter((e) =>
      e.location.toLowerCase().includes(location.toLowerCase())
    );
  }

  if (lat && lon) {
    filtered = filtered.map((e) => ({
      ...e,
      distance: calcDistance(lat, lon, e.lat, e.lon),
    }));
  }

  res.json(filtered);
});

app.post("/api/events", (req, res) => {
  const newEvent = { id: events.length + 1, ...req.body };
  events.push(newEvent);
  res.status(201).json(newEvent);
});

app.get("/api/events/:id", (req, res) => {
  const event = events.find((e) => e.id === parseInt(req.params.id));
  if (event) res.json(event);
  else res.status(404).json({ message: "Event not found" });
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));

  