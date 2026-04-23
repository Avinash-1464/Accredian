# Accredian Clone

This project is a Next.js application built as a clone of the Accredian landing page. It includes responsive UI components and a fully functional API route for capturing lead information.

## Setup Instructions

Follow these steps to get the project running locally on your machine.

### Prerequisites
- Node.js (v18.x or later)
- npm or yarn

### Installation
1. **Clone the repository:**
   ```bash
   git clone https://github.com/Avinash-2508/Accredian.git
   cd accredian-clone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your web browser to view the project.

## Approach Taken

The project was developed using a modern, component-driven architecture:
* **Framework:** Next.js (App Router) to take advantage of server-side features, optimized routing, and an API handler within the same application.
* **Component Design:** The UI is broken down into modular, reusable React functional components (e.g., `Testimonials`, `Stats`, `StrategicSkills`) for better maintainability.
* **Styling:** Tailwind CSS was utilized for utility-first, highly responsive styling without the need for bloated CSS files.
* **API & Data Flow:** Implemented a `/api/lead` Next.js route handler. For rapid prototyping and simplicity in the current iteration, this endpoint captures form submissions and stores leads in an in-memory array.

## AI Usage Explanation

AI tools (such as ChatGPT/Gemini) were used during the development of this project for the following purposes:
* **Boilerplate Generation:** Scaffolding standard Next.js API route handlers.
* **Layout Assistance:** Structuring complex responsive grid layouts and debugging Tailwind CSS classes.
* **Code Optimization:** Assisting with TypeScript syntax, structuring the Lead data types, and formatting basic React components efficiently.

## Improvements with More Time

Given more time, the following enhancements would be prioritized:
1. **Database Integration:** Replace the current in-memory storage array with a robust transactional database (e.g., PostgreSQL) using an ORM like Prisma or Drizzle ORM to persist leads properly.
2. **Form Validation:** Integrate comprehensive client and server-side form validation mechanisms using tools like Zod and React Hook Form.
3. **Admin Dashboard & Authentication:** Create a protected `/admin` route utilizing NextAuth.js to securely view and manage captured leads.
4. **Testing Suite:** Introduce unit tests using Jest/React Testing Library, and End-to-End tests with Cypress or Playwright to ensure application resilience.
5. **Enhanced Animations:** Implement Framer Motion for more sophisticated micro-interactions and scroll animations to increase visual appeal.
