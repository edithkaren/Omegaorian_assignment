# CORE People Management Dashboard

A professional, high-fidelity HR and Project Management dashboard built with React, TypeScript, and Tailwind CSS. This application features a comprehensive suite of tools for managing employees, teams, projects, and hiring pipelines.

## 🚀 Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animations:** [Motion](https://motion.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)

## ✨ Key Features

- **Multi-Page Navigation:** Seamless switching between Home, People, Team Management, Project Setup, Hiring, Reports, and Settings.
- **Employee Directory:**
  - Toggle between **Grid View** (cards) and **List View** (table).
  - Dynamic **Sorting** by Name or Role.
  - Search functionality (UI implemented).
  - Admin badges and status indicators.
- **Analytics & Reporting:** Visual data representations including revenue growth charts and department distribution.
- **Project Tracking:** Monitor project progress with visual bars and status tags.
- **Hiring Pipeline:** Track candidates through various stages of the recruitment process.
- **Responsive Design:** Fully optimized for Mobile, Tablet, and Desktop views with a slide-out mobile sidebar.
- **Modern UI/UX:** Clean "mission control" aesthetic with smooth transitions and high-contrast typography.

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Steps
1. **Clone the repository** (or download the source):
   ```bash
   git clone <repository-url>
   cd core-people-management
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Variables**:
   Create a `.env` file in the root directory (refer to `.env.example`):
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

## 📂 Project Structure

```text
/src
  ├── components/       # Reusable UI components
  │   ├── Sidebar.tsx   # Main navigation rail
  │   ├── Header.tsx    # Page-specific actions and search
  │   ├── EmployeeCard.tsx
  │   ├── EmployeeList.tsx
  │   └── Pagination.tsx
  ├── pages/            # Main view components
  │   ├── Home.tsx      # Dashboard overview
  │   ├── People.tsx    # Employee directory
  │   ├── TeamManagement.tsx
  │   ├── ProjectSetup.tsx
  │   ├── Hiring.tsx
  │   ├── Report.tsx
  │   └── Settings.tsx
  ├── data.ts           # Mock employee and project data
  ├── App.tsx           # Main routing and layout assembly
  ├── main.tsx          # Entry point
  └── index.css         # Global styles and Tailwind config
```

## 🎨 Implementation Details

- **State Management:** Uses React's `useState` and `useMemo` for efficient sorting and view switching.
- **Responsive Sidebar:** The sidebar uses Tailwind's utility classes to switch between a fixed desktop rail and a mobile overlay controlled by a state-driven toggle.
- **Theme Configuration:** Custom colors and fonts are configured in the Tailwind `@theme` block within `src/index.css`.
- **Animations:** Motion is used for entrance animations (`initial`, `animate`) to give the dashboard a "crafted" feel.

## 📄 License

This project is licensed under the Apache-2.0 License.
