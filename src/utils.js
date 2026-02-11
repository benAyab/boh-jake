export function createPageUrl(jsxFileName) {
    
    const pageName = jsxFileName.replace(/\.(jsx|js|tsx|ts)$/, '').toLowerCase();
  
  // Special case for home page
  if (pageName === 'dashboard' || pageName === 'index') {
    return '/';
  }
  
  // Convert to kebab-case if needed (e.g., "ContactUs" → "contact-us")
  
  return `/${pageName}`;
}