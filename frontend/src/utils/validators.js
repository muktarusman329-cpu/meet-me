export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateUsername = (username) => {
  return username && username.length >= 3;
};

export const validateLoginForm = (email, password) => {
  if (!validateEmail(email)) {
    return 'Please enter a valid email address';
  }
  if (!validatePassword(password)) {
    return 'Password must be at least 6 characters';
  }
  return null;
};

export const validateRegisterForm = (email, username, password, confirmPassword) => {
  if (!validateEmail(email)) {
    return 'Please enter a valid email address';
  }
  if (!validateUsername(username)) {
    return 'Username must be at least 3 characters';
  }
  if (!validatePassword(password)) {
    return 'Password must be at least 6 characters';
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  return null;
};
