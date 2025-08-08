FROM mcr.microsoft.com/devcontainers/javascript-node:18-bullseye

# Install additional system dependencies
RUN apt-get update && export DEBIAN_FRONTEND=noninteractive \
    && apt-get -y install --no-install-recommends \
        git \
        curl \
        wget \
        unzip \
        build-essential \
        python3 \
        python3-pip \
        watchman \
    && apt-get autoremove -y \
    && apt-get clean -y \
    && rm -rf /var/lib/apt/lists/*

# Install Expo CLI globally
RUN npm install -g @expo/cli

# Install additional useful global packages
RUN npm install -g \
    typescript \
    @types/node \
    nodemon \
    concurrently

# Set up environment variables
ENV EXPO_DEVTOOLS_LISTEN_ADDRESS=0.0.0.0
ENV EXPO_USE_DEV_SERVER=1

# Create a non-root user for better security
ARG USERNAME=node
ARG USER_UID=1000
ARG USER_GID=$USER_UID

# Switch to non-root user
USER $USERNAME

# Set up workspace directory
WORKDIR /workspaces/zen-dot

# Create development script
RUN echo '#!/bin/bash\n\
# Development setup script for Zen Dot project\n\
echo "🚀 Zen Dot Development Setup"\n\
echo "============================"\n\
case "${1:-help}" in\n\
    install)\n\
        echo "📦 Installing dependencies..."\n\
        npm install\n\
        echo "✅ Dependencies installed successfully"\n\
        ;;\n\
    start)\n\
        echo "🌐 Starting Expo development server..."\n\
        npm start\n\
        ;;\n\
    lint)\n\
        echo "🔍 Running ESLint..."\n\
        npm run lint\n\
        echo "✅ Linting completed"\n\
        ;;\n\
    clear)\n\
        echo "🧹 Clearing caches..."\n\
        npx expo start --clear\n\
        echo "✅ Caches cleared"\n\
        ;;\n\
    reset)\n\
        echo "🔄 Resetting project..."\n\
        npm run reset-project\n\
        echo "✅ Project reset completed"\n\
        ;;\n\
    help|*)\n\
        echo "Available commands:"\n\
        echo "  install    - Install dependencies"\n\
        echo "  start      - Start development server"\n\
        echo "  lint       - Run ESLint"\n\
        echo "  clear      - Clear caches"\n\
        echo "  reset      - Reset project"\n\
        echo "  help       - Show this help"\n\
        ;;\n\
esac' > /usr/local/bin/dev-setup && chmod +x /usr/local/bin/dev-setup

# Expose common development ports
EXPOSE 8081 19000 19001 19002 19006 