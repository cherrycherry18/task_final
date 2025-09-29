export function notFoundHandler(req, res, next) {
  res.status(404).json({ message: 'Route not found' });
}

export function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.status || 500;
  const isDev = process.env.NODE_ENV !== 'production';
  const payload = { message: err.message || 'Internal Server Error' };
  if (isDev) {
    if (err.code) payload.code = err.code;
    if (err.sql) payload.sql = err.sql;
    if (err.sqlMessage) payload.sqlMessage = err.sqlMessage;
    if (err.stack) payload.stack = err.stack;
  }
  res.status(status).json(payload);
}



