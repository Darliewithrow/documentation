module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest-setup.js'],
  transform: {
    '^.+\\.jsx?$': [`<rootDir>/jest-preprocess.js`, {supportsStaticESM: true}],
  },
  transformIgnorePatterns: ['/node_modules/(?!(@primer|@lit-labs|@lit|lit|@github)/)'],
  moduleNameMapper: {
    '.+\\.(css|styl|less|sass|scss)$': `identity-obj-proxy`,
  },
}
