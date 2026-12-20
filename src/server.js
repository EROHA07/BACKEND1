const http = require("node:http");
const { routeRequest } = require("./router");
const { sendError } = require("./utils");

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer(async (req, res) => {
  const startedAt = Date.now();
  const timestamp = new Date().toISOString();

  res.on("finish", () => {
    const duration = Date.now() - startedAt;
    console.log(`[${timestamp}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`);
  });

  try {
    await routeRequest(req, res);
  } catch (error) {
    console.error("Request error:", error.message);
    if (!res.headersSent) {
      const status = error.statusCode === 400 ? 400 : 500;
      sendError(res, status, status === 400 ? error.message : "Internal server error");
    } else {
      res.destroy();
    }
  }
});

server.listen(PORT, () => {
  console.log(`Movies API is running at http://localhost:${PORT}`);
});
