const handlers = require("./handlers");
const { sendError } = require("./utils");

const routes = [
  { method: "GET", path: "/", handler: handlers.getInfo },
  { method: "GET", path: "/api/movies", handler: handlers.listMovies },
  { method: "POST", path: "/api/movies", handler: handlers.createMovie },
  { method: "GET", path: "/api/movies/:id", handler: handlers.getMovie },
  { method: "PUT", path: "/api/movies/:id", handler: handlers.putMovie },
  { method: "PATCH", path: "/api/movies/:id", handler: handlers.patchMovie },
  { method: "DELETE", path: "/api/movies/:id", handler: handlers.deleteMovie }
];

async function routeRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = url.pathname;

  const exact = routes.find(route => route.path === pathname);
  const dynamic = routes.find(route => route.path.endsWith("/:id") &&
    pathname.startsWith(route.path.slice(0, -3)) &&
    pathname.length > route.path.slice(0, -3).length &&
    !pathname.slice(route.path.slice(0, -3).length).includes("/"));

  const matched = exact || dynamic;
  if (!matched) return sendError(res, 404, "Route not found");

  if (req.method !== matched.method) {
    res.setHeader("Allow", matched.method);
    return sendError(res, 405, "Method not allowed");
  }

  const id = dynamic && !exact ? pathname.slice("/api/movies/".length) : undefined;
  return matched.handler(req, res, url, id);
}

module.exports = { routeRequest };
