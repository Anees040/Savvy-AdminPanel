import './commands';

// Suppress Firebase internal errors that don't affect UI behaviour
Cypress.on('uncaught:exception', (err) => {
  if (
    err.message.includes('Firebase') ||
    err.message.includes('firestore') ||
    err.message.includes('offline') ||
    err.message.includes('ResizeObserver') ||
    err.message.includes('ChunkLoadError') ||
    err.message.includes('Loading chunk')
  ) {
    return false;
  }
  return true;
});
