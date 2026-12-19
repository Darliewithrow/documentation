import '@testing-library/jest-dom/jest-globals'
global.CSS = {supports: () => false, escape: value => String(value).replace(/[^a-zA-Z0-9_-]/g, '\\$&')}
