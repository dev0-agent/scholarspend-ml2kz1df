# ScholarSpend 🎓💸

> Privacy-first financial tracking for students.

## Overview

ScholarSpend is a simple, lightweight expense tracker designed for students. It helps you keep track of your daily spending on textbooks, food, rent, and fun without needing to connect your bank account. 

**Privacy Promise:** All data is stored locally on your device using your browser's LocalStorage. Nothing is ever sent to a cloud server.

## Tech Stack

*   **Framework:** React
*   **Build Tool:** Vite
*   **Styling:** Tailwind CSS
*   **Icons:** Lucide React / Heroicons
*   **Charts:** Recharts
*   **Persistence:** LocalStorage API

## Features

*   **Offline Ready:** Works without an internet connection.
*   **Quick Logging:** Add expenses in seconds.
*   **Budget Tracking:** Set a monthly limit and see your progress.
*   **Visual Insights:** See exactly where your money goes with simple charts.
*   **Data Backup:** Export your data to JSON to keep it safe.

## Getting Started

### Prerequisites

Ensure you have Node.js (v16+) installed.

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/scholarspend.git
    cd scholarspend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

4.  Open your browser at `http://localhost:5173`

## Project Structure

*   `/src/components` - Reusable UI components
*   `/src/context` - State management (Transactions, Budget)
*   `/src/hooks` - Custom hooks (useLocalStorage)
*   `/src/pages` - Main views (Dashboard, History)

## Documentation

*   [Task List](./TASKLIST.md) - Track development progress
*   [Learnings](./LEARNINGS.md) - Developer notes and decisions
*   [Rules](./.dev0/RULES.md) - Coding standards