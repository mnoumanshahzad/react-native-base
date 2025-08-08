#!/bin/bash

# Development setup script for Zen Dot project
# This script helps with common development tasks

set -e

echo "🚀 Zen Dot Development Setup"
echo "============================"

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to install dependencies
install_dependencies() {
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed successfully"
}

# Function to start development server
start_dev_server() {
    echo "🌐 Starting Expo development server..."
    echo "Available options:"
    echo "  1. Web (default)"
    echo "  2. iOS Simulator"
    echo "  3. Android Emulator"
    echo "  4. Tunnel (for external devices)"
    echo "  5. LAN (for local network devices)"
    
    read -p "Choose an option (1-5): " choice
    
    case $choice in
        1)
            npm run web
            ;;
        2)
            npm run ios
            ;;
        3)
            npm run android
            ;;
        4)
            npx expo start --tunnel
            ;;
        5)
            npx expo start --lan
            ;;
        *)
            echo "Starting web development server..."
            npm run web
            ;;
    esac
}

# Function to run linting
run_lint() {
    echo "🔍 Running ESLint..."
    npm run lint
    echo "✅ Linting completed"
}

# Function to clear caches
clear_caches() {
    echo "🧹 Clearing caches..."
    npx expo start --clear
    echo "✅ Caches cleared"
}

# Function to reset project
reset_project() {
    echo "🔄 Resetting project..."
    npm run reset-project
    echo "✅ Project reset completed"
}

# Function to show help
show_help() {
    echo "Available commands:"
    echo "  install    - Install dependencies"
    echo "  start      - Start development server"
    echo "  lint       - Run ESLint"
    echo "  clear      - Clear caches"
    echo "  reset      - Reset project"
    echo "  help       - Show this help"
}

# Main script logic
case "${1:-help}" in
    install)
        install_dependencies
        ;;
    start)
        start_dev_server
        ;;
    lint)
        run_lint
        ;;
    clear)
        clear_caches
        ;;
    reset)
        reset_project
        ;;
    help|*)
        show_help
        ;;
esac 