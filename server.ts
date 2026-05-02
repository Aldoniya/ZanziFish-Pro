import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Database
  const fishingSites = [
    { id: 1, name: "Mnemba Atoll", lat: -5.8167, lng: 39.3833, elevation: 2, description: "A popular snorkeling and diving spot with diverse marine life.", tags: ["Tuna", "Snapper"] },
    { id: 2, name: "Kizimkazi Dimbani", lat: -6.4475, lng: 39.4633, elevation: 5, description: "Famous for dolphin tours and deep-sea fishing.", tags: ["Marlin", "Sailfish"] },
    { id: 3, name: "Nungwi Coast", lat: -5.72, lng: 39.29, elevation: 8, description: "Great for sunset fishing and large game fish.", tags: ["Kingfish", "Barracuda"] },
    { id: 4, name: "Misali Island (Pemba)", lat: -5.2411, lng: 39.6014, elevation: 3, description: "Pristine waters in a protected conservation area.", tags: ["Tuna", "Wahoo"] },
    { id: 5, name: "Chake Chake Bay (Pemba)", lat: -5.2458, lng: 39.7608, elevation: 4, description: "Calm waters ideal for reef fishing.", tags: ["Grouper"] },
  ];

  const users = [
    { id: "1", name: "Admin User", email: "admin@zpfish.com", role: "admin", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" },
    { id: "2", name: "Fisherman Ali", email: "ali@example.com", role: "user", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ali" },
  ];

  // API Routes
  app.get("/api/sites", (req, res) => {
    res.json(fishingSites);
  });

  app.get("/api/stats", (req, res) => {
    res.json({
      totalUsers: users.length + 124, // Adding some mock numbers to make it look "powerful"
      activeSites: fishingSites.length,
      recentAlerts: 2,
      userTrends: [
        { name: 'Mon', count: 40 },
        { name: 'Tue', count: 63 },
        { name: 'Wed', count: 89 },
        { name: 'Thu', count: 124 },
        { name: 'Fri', count: 156 },
        { name: 'Sat', count: 198 },
        { name: 'Sun', count: 210 },
      ]
    });
  });

  // Mock Auth Routes
  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    if (email === "admin@zpfish.com" && password === "admin123") {
      return res.json({ user: users[0], token: "mock-token-admin" });
    }
    if (email === "ali@example.com" && password === "pass123") {
      return res.json({ user: users[1], token: "mock-token-user" });
    }
    res.status(401).json({ message: "Invalid credentials" });
  });

  app.post("/api/auth/register", (req, res) => {
    const { email } = req.body;
    const newUser = {
      id: String(users.length + 128),
      name: email.split('@')[0],
      email: email,
      role: 'user',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
    };
    res.json({ user: newUser, token: "token-new" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
