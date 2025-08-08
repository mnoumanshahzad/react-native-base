# Dev Container Setup for Zen Dot

This directory contains the configuration for a development container that provides a complete environment for React Native development with Expo.

## What's Included

### Base Environment

- **Node.js 18** (LTS) on Debian Bullseye
- **Git** for version control
- **GitHub CLI** for GitHub integration
- **Docker-in-Docker** for containerized development

### Development Tools

- **Expo CLI** - Global installation for Expo project management
- **TypeScript** - Global installation for type checking
- **Watchman** - File watching for better development experience
- **Python3** - Required for some native dependencies
- **Build tools** - Essential for compiling native modules

### VS Code Extensions

- **TypeScript support** - Enhanced TypeScript language support
- **ESLint** - Code linting and formatting
- **Prettier** - Code formatting
- **React Native tools** - React Native development support
- **Expo tools** - Expo-specific development tools
- **Path Intellisense** - Auto-completion for file paths
- **Auto Rename Tag** - Automatic tag renaming in JSX/TSX

### Port Forwarding

The following ports are automatically forwarded:

- **8081** - Metro Bundler (React Native packager)
- **19000** - Expo Dev Tools
- **19001** - Expo Dev Server
- **19002** - Expo Dev Server (Tunnel)
- **19006** - Expo Dev Server (LAN)

## Getting Started

### Prerequisites

- Docker Desktop installed and running
- VS Code with the "Dev Containers" extension installed

### Steps to Use

1. Open the project in VS Code
2. When prompted, click "Reopen in Container" or use the command palette:
   - Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
   - Type "Dev Containers: Reopen in Container"
   - Select the command

3. Wait for the container to build and start
4. Once inside the container, run:

   ```bash
   npm install
   npm start
   ```

### Development Commands

- `npm start` - Start the Expo development server
- `npm run android` - Start on Android emulator/device
- `npm run ios` - Start on iOS simulator/device
- `npm run web` - Start web development server
- `npm run lint` - Run ESLint

### Environment Variables

The container is configured with the following environment variables:

- `EXPO_DEVTOOLS_LISTEN_ADDRESS=0.0.0.0` - Allows external access to Expo DevTools
- `EXPO_USE_DEV_SERVER=1` - Enables the new Expo dev server

### Troubleshooting

#### Dev Container Build Issues

If you encounter build errors with the main dev container configuration:

1. **Try the simple configuration**: Rename `devcontainer-simple.json` to `devcontainer.json` and try again
2. **Check Docker Desktop**: Ensure Docker Desktop is running and has sufficient resources
3. **Clear Docker cache**: Run `docker system prune -a` to clear Docker cache
4. **Check extensions**: Some VS Code extensions might not be available in the container

#### Port Issues

If you encounter port conflicts, you can modify the port forwarding in `.devcontainer/devcontainer.json`.

#### Permission Issues

The container runs as a non-root user (`node`) for security. If you encounter permission issues, check file ownership.

#### Metro Bundler Issues

If Metro Bundler fails to start, try:

```bash
npx expo start --clear
```

#### Cache Issues

To clear all caches:

```bash
npx expo start --clear
rm -rf node_modules
npm install
```

#### Common Error Solutions

**Error: "Command failed" during container build**
- Try the simple configuration in `devcontainer-simple.json`
- Ensure Docker has enough memory (at least 4GB recommended)
- Restart Docker Desktop

**Error: "Extension not found"**
- Some extensions might not be available in the container environment
- Remove problematic extensions from the `extensions` array in `devcontainer.json`

**Error: "Permission denied"**
- The container runs as non-root user for security
- Check file permissions in your local workspace

## Customization

### Adding More Extensions

Edit `.devcontainer/devcontainer.json` and add extension IDs to the `extensions` array.

### Modifying the Base Image

Edit `.devcontainer/Dockerfile` to customize the base environment.

### Adding Environment Variables

Add environment variables to the Dockerfile or devcontainer.json as needed.

## Security Notes

- The container runs as a non-root user
- Docker-in-Docker is enabled for containerized development
- Git credentials are preserved for seamless development

## Performance Tips

- The `.expo` directory is mounted as a volume for better performance
- Use the tunnel option (`npm start --tunnel`) for external device testing
- Consider using the LAN option for faster local development
