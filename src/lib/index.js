// Utility functions
export const formatMessage = (data) => {
  return data?.message || 'Welcome';
};

// Accessibility helper functions
export const setFocus = (element) => {
  if (element && typeof element.focus === 'function') {
    element.focus();
  }
};

export const announceToScreenReader = (message) => {
  const announcement = document.createElement('div');
  announcement.setAttribute('role', 'status');
  announcement.setAttribute('aria-live', 'polite');
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  document.body.appendChild(announcement);
  
  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
};
