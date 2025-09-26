
export const validateName = (name) => {
  if (!name) return "Name is required";
  if (name.trim().length < 2) return "Name must be at least 2 characters";
  return "";
};

export const validateEmail = (email) => {
  if (!email) return "Email is required";
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email)) return "Invalid email format";
  return "";
};

export const validateAddress = (address) => {
  if (!address) return "Address is required";
  if (address.trim().length < 10) return "Address must be at least 10 characters";
  return "";
};

export const validatePhone = (phone) => {
  if (!phone) return "Phone number is required";
  const regex = /^\d{10}$/;
  if (!regex.test(phone)) return "Phone must be exactly 10 digits";
  return "";
};

export const validateCardNumber = (cardNumber) => {
  if (!cardNumber) return "Card number is required";
  const regex = /^\d{16}$/;
  if (!regex.test(cardNumber)) return "Card number must be 16 digits";
  return "";
};

export const validateExpiry = (expiry) => {
  if (!expiry) return "Expiry date is required";
  const regex = /^(0[1-9]|1[0-2])\/\d{2}$/; 
  if (!regex.test(expiry)) return "Expiry must be in MM/YY format";

  const [month, year] = expiry.split("/").map(Number);
  const now = new Date();
  const expiryDate = new Date(2000 + year, month - 1); 

  if (expiryDate < now) return "Expiry date must be in the future";
  return "";
};

export const validateCVV = (cvv) => {
  if (!cvv) return "CVV is required";
  const regex = /^\d{3}$/;
  if (!regex.test(cvv)) return "CVV must be 3 digits";
  return "";
};
