const STORAGE_KEY = "bunqmate:v1";

/**
 * Load saved app state from localStorage
 */
export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.error("Failed to load saved state", e);
    return null;
  }
}

/**
 * Save app state to localStorage
 */
export function saveState(state) {
  try {
    const payload = {
      version: 1,
      lastUpdated: Date.now(),
      ...state
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (e) {
    console.error("Failed to save state", e);
  }
}

/**
 * Optional: Reset saved data
 */
export function clearState() {
  localStorage.removeItem(STORAGE_KEY);
}
