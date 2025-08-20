# Frockly: Fashion Retail Management System

Frockly is a comprehensive web application designed to streamline operations for a fashion retail business. It provides a robust interface for managing clothing inventory, recording sales, tracking performance analytics, and empowering different user roles within the organization. The system is built with a modern tech stack, focusing on performance, scalability, and a great user experience.

## Key Features

- **Role-Based Access Control:** Pre-defined roles (Admin, Sales Manager, Tailor) with specific permissions and tailored dashboards.
- **Inventory Management:**
  - Add, edit, and delete clothing items.
  - Upload sample photos from a file or directly from a device camera.
  - Track stock quantities for different colors of the same item.
  - Categorize items as "Ready-Made" or "Tailored".
- **Sales & Finance:**
  - Record new sales and automatically update inventory.
  - Handle both full payments and customer deposits.
  - A simple one-click process to mark a deposit sale as "Completed" upon final payment.
- **Tailor-Specific Workflow:**
  - A dedicated dashboard for tailors to record and view bespoke orders.
  - Upload design photos for custom jobs.
- **Admin Dashboard & Analytics:**
  - At-a-glance statistics for total revenue, sales volume, and custom orders.
  - A chart visualizing monthly sales trends.
  - A list of top-selling designs to identify popular items.
- **User Management:**
  - Admins can view all registered users.
  - Approve new user registrations and manage user access (activate/deactivate).

## Roles & Permissions

- **Admin:** Has full access to all application features, including user management, inventory control, sales history, and the main analytics dashboard.
- **Sales Manager:** Can view sales history and record new sales, including handling deposits.
- **Tailor:** Has a focused dashboard to manage custom, tailored orders.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (with App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **UI:** [React](https://reactjs.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Charts:** [Recharts](https://recharts.org/)
- **Form Management:** [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/) for validation

> **Note:** The backend, which was previously on Firebase/Firestore, has been disconnected. The application currently has no active database connection. A new backend (e.g., MySQL, PostgreSQL, or a BaaS) needs to be implemented and the data-fetching/mutation logic in the components needs to be updated accordingly.

## Getting Started

Follow these instructions to get the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (version 20.x or later recommended)
- [npm](https://www.npmjs.com/) or another package manager like [Yarn](https://yarnpkg.com/) or [pnpm](https://pnpm.io/).

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone [repository-url]
    cd [repository-name]
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**
    Create a `.env` file in the root of your project. This file is intended for your new backend's environment variables.
    ```env
    # Example for a future database connection
    # DATABASE_HOST=localhost
    # DATABASE_USER=root
    # DATABASE_PASSWORD=secret
    # DATABASE_NAME=frockly
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:9002`.

## Project Structure

The project uses the Next.js App Router structure. Here is a brief overview of the key directories:

```
.
├── src/
│   ├── app/                # Main application routes and pages
│   │   ├── admin/          # Routes and components for the Admin role
│   │   ├── sales-manager/  # Routes and components for the Sales Manager role
│   │   ├── tailor/         # Routes and components for the Tailor role
│   │   ├── login/          # Login page
│   │   ├── profile/        # User profile page
│   │   ├── actions.ts      # (Cleared) Server actions
│   │   └── layout.tsx      # Root layout
│   ├── components/         # Shared UI components
│   │   ├── ui/             # ShadCN UI components
│   │   └── AppLayout.tsx   # Main sidebar and header layout
│   ├── hooks/              # Custom React hooks (e.g., use-toast)
│   ├── lib/                # Core libraries, utilities, and types
│   │   ├── firebase.ts     # (Cleared) Firebase configuration
│   │   ├── services.ts     # Client-side services (e.g., image resizing)
│   │   ├── types.ts        # TypeScript type definitions
│   │   └── utils.ts        # Utility functions
│   └── ...
├── public/                 # Static assets
└── tailwind.config.ts      # Tailwind CSS configuration
```
