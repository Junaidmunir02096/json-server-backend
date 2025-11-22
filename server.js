const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();
const cors = require("cors");

// Enable CORS
server.use(cors());
server.use(middlewares);

// To handle POST, PUT, PATCH (body parsing)
server.use(jsonServer.bodyParser);

// Custom Middlewares (Optional)
server.use((req, res, next) => {
  // Add timestamps automatically for POST reviews
  if (req.method === "POST" && req.path === "/reviews") {
    req.body.date = new Date().toISOString();
  }
  next();
});

// All API Routes
server.use(router);

// Server Listen
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`JSON Server is running on port ${PORT}`);
});
