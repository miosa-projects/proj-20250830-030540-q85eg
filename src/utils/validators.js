const validator = {
  isValidEmail: (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },

  isValidUsername: (username) => {
    return username && username.length >= 3 && /^[a-zA-Z0-9_-]+$/.test(username);
  },

  isValidPassword: (password) => {
    return password && password.length >= 6;
  },

  sanitizeInput: (input) => {
    return input.trim().replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  }
};

module.exports = validator;