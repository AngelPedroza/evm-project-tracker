/**
 * Jest uses this file in every test instead of `expo-router`, without a `jest.mock` call:
 * it is the mock of a package, next to `node_modules`.
 *
 * Screen tests render one screen alone, outside the app's navigator. There `useFocusEffect`
 * has no screen to follow and throws, so here it does nothing. Everything else is the real
 * `expo-router`. A test that needs the focus effect mocks it on its own.
 */
module.exports = {
  ...jest.requireActual('expo-router'),
  useFocusEffect: jest.fn(),
};
