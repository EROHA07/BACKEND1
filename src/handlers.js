const { randomUUID } = require("node:crypto");
const { readAll, writeAll } = require("./storage");
const { validateMovie, pickMovieFields } = require("./validate");
const { sendJson, sendError, parseBody } = require("./utils");

const RESOURCE_PATH = "/api/movies";
const STUDENT = {
  fullName: "Nassypkeliyev Yerassyl",
  group: "SE2538",
  variant: 2,
  resource: "Movies",
  endpoints: [
    "GET /",
    "GET /api/movies",
    "GET /api/movies/:id",
    "POST /api/movies",
    "PUT /api/movies/:id",
    "PATCH /api/movies/:id",
    "DELETE /api/movies/:id"
  ]
};

async function getInfo(_req, res) {
  sendJson(res, 200, STUDENT);
}

async function listMovies(req, res, url) {
  let movies = await readAll();
  const genre = url.searchParams.get("genre");
  if (genre !== null) {
    movies = movies.filter(movie => movie.genre.toLowerCase() === genre.toLowerCase());
  }
  sendJson(res, 200, { count: movies.length, data: movies });
}

async function getMovie(_req, res, _url, id) {
  const movies = await readAll();
  const movie = movies.find(item => item.id === id);
  if (!movie) return sendError(res, 404, "Movie not found");
  sendJson(res, 200, { data: movie });
}

async function createMovie(req, res) {
  const body = await parseBody(req);
  const errors = validateMovie(body);
  if (errors.length) return sendError(res, 400, "Validation failed", errors);

  const now = new Date().toISOString();
  const movie = {
    ...pickMovieFields(body),
    title: body.title.trim(),
    genre: body.genre.trim(),
    id: randomUUID(),
    createdAt: now,
    updatedAt: now
  };
  const movies = await readAll();
  movies.push(movie);
  await writeAll(movies);
  sendJson(res, 201, { data: movie }, { Location: `${RESOURCE_PATH}/${movie.id}` });
}

async function updateMovie(req, res, _url, id, partial) {
  const movies = await readAll();
  const index = movies.findIndex(item => item.id === id);
  if (index === -1) return sendError(res, 404, "Movie not found");

  const body = await parseBody(req);
  const errors = validateMovie(body, partial);
  if (errors.length) return sendError(res, 400, "Validation failed", errors);

  const fields = pickMovieFields(body);
  const updated = {
    ...movies[index],
    ...fields,
    ...(typeof fields.title === "string" ? { title: fields.title.trim() } : {}),
    ...(typeof fields.genre === "string" ? { genre: fields.genre.trim() } : {}),
    updatedAt: new Date().toISOString()
  };
  movies[index] = updated;
  await writeAll(movies);
  sendJson(res, 200, { data: updated });
}

async function putMovie(req, res, url, id) {
  return updateMovie(req, res, url, id, false);
}

async function patchMovie(req, res, url, id) {
  return updateMovie(req, res, url, id, true);
}

async function deleteMovie(_req, res, _url, id) {
  const movies = await readAll();
  const index = movies.findIndex(item => item.id === id);
  if (index === -1) return sendError(res, 404, "Movie not found");
  movies.splice(index, 1);
  await writeAll(movies);
  sendJson(res, 204, null);
}

module.exports = {
  RESOURCE_PATH, getInfo, listMovies, getMovie, createMovie,
  putMovie, patchMovie, deleteMovie
};
