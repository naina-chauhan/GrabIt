const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500, // Increased from 100 to 500 requests
  message: 'Too many requests from this IP, please try again later.'
});

module.exports = limiter;
