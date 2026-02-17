export const formatPrice = (price) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price / 1);
};

// Ye check karega ke URL valid image hai ya nahi
export const validateImage = (url) => {
  if (!url) return false;
  return url.startsWith('http'); // Basic check for valid protocol
};