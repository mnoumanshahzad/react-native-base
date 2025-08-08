# 3. Use Expo Defaults with Selected Additional Tooling

Date: 2025-08-08

## Status

Accepted

## Context

We want to begin development quickly by starting with the out-of-the-box setup provided by `create-expo-app` (managed workflow). Expo’s defaults cover core mobile development needs such as project setup, native modules for common device features, asset handling, and TypeScript support.

However, Expo does not provide some essential tooling or libraries for navigation, state management, forms, animations, and testing. These will be required early in the project to maintain productivity, ensure scalability, and support planned gameplay and UI features.

The chosen additions must:

- Be widely adopted and actively maintained.
- Work seamlessly with Expo’s managed workflow.
- Be TypeScript-friendly.
- Avoid unnecessary complexity for the early stage of the project.

## Decision

We will start with the `create-expo-app` defaults and add the following libraries to cover missing capabilities:

- **Navigation:** `@react-navigation/native` — Industry-standard navigation for React Native.
- **Styling:** `nativewind` — Utility-first styling with Tailwind syntax.
- **Reusable Components:** `@react-native-reusables/cli` — Common UI building blocks.
- **State Management:** `zustand` — Lightweight, scalable state management.
- **Server State/Data Fetching:** `@tanstack/react-query` — Caching and async data handling.
- **Form Handling:** `react-hook-form` — Efficient form state and validation.
- **Testing:** `jest` — Unit testing framework.
- **Graphics & Animation:**
  - `react-native-svg` — Scalable vector graphics support.
  - `react-native-reanimated` — High-performance animations.
- **Media & Assets:**
  - `expo-asset` — Asset management.
  - `expo-av` — Audio/video playback.
- **Gestures:** `react-native-gesture-handler` — Touch and gesture control.
- **Game Loop & Entities:** `react-native-game-engine` — Game logic and entity-component architecture.

## Consequences

**Positive:**

- Expo-managed workflow ensures fast setup and development iteration.
- Added libraries fill key capability gaps without overloading the initial stack.
- Strong community support for each selected tool.
- TypeScript across the stack improves maintainability and developer experience.

**Negative:**

- Increases initial dependency count compared to pure Expo defaults.
- Some libraries (e.g., `react-native-reanimated`) require more learning time.
- Upgrades will involve tracking compatibility between Expo SDK versions and third-party libraries.
