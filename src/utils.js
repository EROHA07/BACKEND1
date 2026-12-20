function sendJson(res, statusCode, payload, headers = {}) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    ...headers
  });
  res.end(statusCode === 204 ? undefined : JSON.stringify(payload, null, 2));
}

async function parseBody(req) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 1_000_000) {
      const error = new Error("Request body is too large");
      error.statusCode = 400;
      throw error;
    }
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    const error = new Error("Invalid JSON");
    error.statusCode = 400;
    throw error;
  }

  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    const error = new Error("Request body must be a JSON object");
    error.statusCode = 400;
    throw error;
  }
  return body;
}

function sendError(res, status, message, details) {
  const error = { status, message };
  if (details) error.details = details;
  sendJson(res, status, { error });
}

module.exports = { sendJson, parseBody, sendError };
