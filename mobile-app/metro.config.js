// Sentry's serializer stamps a Debug ID into each bundle and its source map,
// which is how Sentry matches a production stack trace to its source.
const { getSentryExpoConfig } = require('@sentry/react-native/metro')

module.exports = getSentryExpoConfig(__dirname)
