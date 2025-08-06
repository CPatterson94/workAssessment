In Touch Work Assessment

A React + Vite application recreating a church discipleship program interface with interactive dropdowns, progress tracking, and responsive design.

## Features

- **Interactive UI**: Expandable/collapsible section cards
- **Progress Tracking**: Checkmark completion states for each section
- **Responsive Design**: Mobile-friendly layout matching the original mockup
- **Church Branding**: Blue and orange color scheme with green accents
- **Modern Tech Stack**: React 19, Vite 5, and Tailwind CSS 4

## Tech Stack

- **React** 19.1.1 - Frontend framework
- **Vite** 5.4.10 - Build tool and development server
- **Tailwind CSS** 4.1.11 - Utility-first CSS framework
- **JavaScript** (ES6+) - Programming language

## Project Structure

```
src/
├── assets/
│   └── wholeChurchLogo.png
├── components/
│   ├── DiscipleshipProgram.jsx  # Main container component
│   ├── Header.jsx               # Logo and call-to-action banner
│   ├── Modal.jsx                # Pop up for the Click Here to Order
│   ├── ProgressSection.jsx      # Manages section states
│   └── SectionCard.jsx          # Individual expandable sections
├── App.jsx                      # Root component
├── main.jsx                     # Entry point
└── index.css                    # Tailwind imports
```

## Getting Started

### Prerequisites

- Node.js 20.19.0+ or 22.12.0+ (recommended: Node.js 24+)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Node Version Management

This project uses nvm for Node.js version management. To ensure compatibility:

```bash
# Install nvm if not already installed
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Use Node.js 24
nvm install 24
nvm use 24
```

## Component Overview

### DiscipleshipProgram

Main container that manages the overall state and layout of the application.

### Header

Displays the church logo, main heading, and orange call-to-action banner.

### ProgressSection

Handles the logic for section states (open/closed, completed/incomplete).

### SectionCard

Reusable component for each interactive section with expandable content and completion status.

## Content Structure

The application displays a discipleship program with:

1. **Welcome Section**: Introduction and program overview
2. **Start Section**: Expandable content about "Who and What Are We?"
3. **Download Section**: Resource download functionality
4. **Reflect Section**: Reflection activities
5. **Next Steps Section**: Guidance for continued learning

## User Interactions

- Click section headers to expand/collapse content
- Click "Mark Complete" to toggle completion status
- Visual feedback with hover effects and state changes

## Testing

This project includes a comprehensive testing suite using Vitest and React Testing Library to ensure code quality and functionality.

### Test Setup

The testing environment includes:

- **Vitest** - Fast test runner optimized for Vite
- **React Testing Library** - Component testing utilities
- **jsdom** - DOM simulation environment
- **@testing-library/jest-dom** - Additional DOM matchers

### Running Tests

```bash
# Run all tests once
npm run test:run

# Run tests in watch mode (for development)
npm test

# Run tests with UI interface
npm run test:ui

# Run tests with coverage report
npm run test:coverage

# Run specific test file
npm run test:run -- src/test/App.test.jsx

# Run linting
npm run lint
```

### Test Coverage

The test suite includes **32 comprehensive tests** covering:

#### Unit Tests

- **App.test.jsx** (3 tests) - Main application rendering
- **Header.test.jsx** (5 tests) - Header component functionality
- **ProgressSection.test.jsx** (5 tests) - Section state management
- **SectionCard.test.jsx** (9 tests) - Individual section behavior
- **DiscipleshipProgram.test.jsx** (6 tests) - Main component logic

#### Integration Tests

- **integration.test.jsx** (4 tests) - Complete user workflows

### What's Tested

- **Component Rendering** - All components render correctly
- **User Interactions** - Clicking, expanding/collapsing sections
- **State Management** - Section completion and open/closed states
- **Responsive Design** - Multiple screen size handling
- **Full User Flows** - End-to-end discipleship program workflows
- **Edge Cases** - Button functionality based on section state
- **UI Elements** - Headers, logos, text content, visual indicators

### Test Structure

```
src/test/
├── setup.js                    # Test configuration
├── App.test.jsx               # Main app tests
├── Header.test.jsx            # Header component tests
├── ProgressSection.test.jsx   # Progress section tests
├── SectionCard.test.jsx       # Section card tests
├── DiscipleshipProgram.test.jsx # Main component tests
└── integration.test.jsx       # End-to-end workflow tests
```

### Adding New Tests

When adding new features:

1. Create test files following the naming convention: `ComponentName.test.jsx`
2. Import necessary testing utilities:
   ```javascript
   import { render, screen, fireEvent } from "@testing-library/react";
   import { expect, test } from "vitest";
   ```
3. Write descriptive test names that explain the expected behavior
4. Test both positive and negative scenarios
5. Run tests frequently during development with `npm test`
