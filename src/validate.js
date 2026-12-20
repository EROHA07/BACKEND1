const CURRENT_YEAR = new Date().getFullYear();
const ALLOWED_FIELDS = ["title", "genre", "year", "rating"];

function validateMovie(input, partial = false) {
  const errors = [];

  const serverManagedFields = ["id", "createdAt", "updatedAt"];
  for (const key of Object.keys(input)) {
    if (!ALLOWED_FIELDS.includes(key) && !serverManagedFields.includes(key)) {
      errors.push(`${key} is not an allowed field`);
    }
  }

  const required = ["title", "genre", "year", "rating"];
  if (!partial) {
    for (const field of required) {
      if (!(field in input) || input[field] === "" || input[field] === null) {
        errors.push(`${field} is required`);
      }
    }
  }

  if ("title" in input && (typeof input.title !== "string" || input.title.trim().length === 0)) {
    errors.push("title must be a non-empty string");
  }
  if ("genre" in input && (typeof input.genre !== "string" || input.genre.trim().length === 0)) {
    errors.push("genre must be a non-empty string");
  }
  if ("year" in input && (!Number.isInteger(input.year) || input.year < 1888 || input.year > CURRENT_YEAR)) {
    errors.push(`year must be an integer from 1888 to ${CURRENT_YEAR}`);
  }
  if ("rating" in input && (typeof input.rating !== "number" || input.rating < 0 || input.rating > 10)) {
    errors.push("rating must be a number from 0 to 10");
  }

  return errors;
}

function pickMovieFields(input) {
  const movie = {};
  for (const field of ALLOWED_FIELDS) {
    if (field in input) movie[field] = input[field];
  }
  return movie;
}

module.exports = { validateMovie, pickMovieFields };
