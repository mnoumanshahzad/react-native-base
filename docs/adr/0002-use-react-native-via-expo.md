# 2. Use React Native via Expo for Cross-Platform Mobile App Development

Date: 2025-08-08

## Status

Accepted

## Context

We need to build a mobile application that targets both iOS and Android
platforms with a single codebase. We want to minimize setup complexity and
start delivering features quickly, while maintaining the flexibility to grow
the stack later.

Expo provides:

- A managed workflow that abstracts native build configuration.
- Out-of-the-box tooling, asset management, and device APIs.
- Over-the-Air (OTA) updates.
- Access to React Native’s ecosystem without the initial friction of setting up
a bare workflow.

Alternatives considered:

- Native development for iOS (Swift/SwiftUI) and Android (Kotlin/Jetpack Compose).
- React Native without Expo (bare workflow).
- Flutter for cross-platform mobile apps.
- Progressive Web App (PWA) for mobile web delivery.

## Decision

We will use **React Native** via **Expo (managed workflow)** and initialize
the project with `npx create-expo-app`, starting with Expo’s out-of-the-box
defaults.

## Consequences

**Positive:**

- Simplifies initial setup, allowing rapid prototyping and development.
- Single JavaScript/TypeScript codebase for iOS and Android.
- Strong ecosystem and community support.
- OTA updates without going through app store submissions for minor fixes.
- Access to many device features via Expo SDK without writing native code.

**Negative:**

- Some native modules are unavailable or require the bare workflow.
- Potential lock-in to Expo tooling unless migrated later.
- Slight performance overhead compared to pure native in certain advanced cases.
