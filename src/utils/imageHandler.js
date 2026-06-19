/**
 * Image handling utilities
 * Stores images in localStorage or as base64
 */

export const imageHandler = {
  // Save image to localStorage
  saveImage: (key, file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          localStorage.setItem(key, reader.result);
          resolve(reader.result);
        } catch (e) {
          reject(e);
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  },

  // Get image from localStorage
  getImage: (key) => {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.error('Error reading image:', e);
      return null;
    }
  },

  // Remove image from localStorage
  removeImage: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error('Error removing image:', e);
    }
  },

  // Check if file is valid image
  isValidImage: (file) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    return validTypes.includes(file.type) && file.size <= maxSize;
  },

  // Get image with fallback
  getImageWithFallback: (key, fallback) => {
    const image = localStorage.getItem(key);
    return image || fallback;
  }
};
