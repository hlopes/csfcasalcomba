# csfcasalcomba

Welcome to the csfcasalcomba project! This is a modern, high-performance web application built with Next.js, TypeScript, and Tailwind CSS.

## 📖 About This Site

This website serves as the online presence for the "Centro Social da Freguesia de Casal Comba", a social solidarity institution. The site provides information about the institution, its services, and its projects. It is designed to be a resource for the community, offering details on services for children and seniors, as well as institutional documents and contact information.

## Sitemap

The website is organized into the following main sections:

- `/`: The homepage, featuring a brief introduction to the institution and its key services.
- `/instituicao`: Information about the institution's history, mission, and values.
- `/infancia`: Details about the services and programs available for children.
- `/area-senior`: Information on the services and support provided for seniors.
- `/documentos`: A collection of important institutional documents.
- `/organograma`: The organizational chart of the institution.
- `/projectos-parcerias`: Information about ongoing projects and partnerships.
- `/contato`: Contact information and a form to get in touch with the institution.

## ✨ Features

- **Next.js 16**: The latest version of the popular React framework for server-side rendering, static site generation, and more.
- **TypeScript**: Strongly typed programming language that builds on JavaScript, giving you better tooling at any scale.
- **Tailwind CSS 4**: A utility-first CSS framework for rapid UI development.
- **ESLint and Prettier**: For consistent code style and quality.
- **Vitest and React Testing Library**: For unit and integration tests of interactive components.
- **Playwright**: For end-to-end smoke tests of the primary routes.
- **Husky and commitlint**: To enforce conventional commit messages.
- **React Email and Resend**: For building and sending beautiful emails with React.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (npm)

### Installation and Development

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/csfcasalcomba.git
    cd csfcasalcomba
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env.local` file in the root of the project and add the following environment variables:

    ```
    # Resend API Key
    # You can get one from https://resend.com/
    RESEND_API_KEY=your-api-key
    # Recipient address for the contact form
    RESEND_TO=your-email@example.com
    ```

4.  **Run the development server:**

    ```bash
    npm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🛠️ Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts a production server.
- `npm run lint`: Lints the codebase for errors.
- `npm run typecheck`: Runs the TypeScript compiler without emitting files.
- `npm run test`: Runs the Vitest unit and integration tests.
- `npm run test:watch`: Runs Vitest in watch mode.
- `npm run test:e2e`: Builds the app and runs the Playwright smoke tests.
- `npm run format`: Formats the code with Prettier.
- `npm run email:dev`: Starts the React Email development server.

## 📂 Project Structure

```
csfcasalcomba/
├── .github/              # GitHub Actions and issue templates
├── .husky/               # Husky pre-commit hooks
├── .next/                # Next.js build output
├── public/               # Static assets
├── src/
│   ├── app/              # Next.js App Router pages, layouts and global styles
│   ├── components/       # Reusable components, one folder per type
│   │   ├── mail-template/ # React Email templates
│   │   └── ui/           # UI primitives (e.g., buttons, inputs)
│   ├── data/             # Structured site content
│   ├── helper/           # Server-side helpers (e.g., rate limiting)
│   ├── lib/              # Library functions and utilities
│   └── types/            # TypeScript type definitions
├── package-lock.json     # npm lockfile
├── components.json       # Shadcn UI components configuration
├── commitlint.config.js  # Commitlint configuration
├── eslint.config.mjs     # ESLint configuration
├── next.config.ts        # Next.js configuration
├── package.json          # Project dependencies and scripts
├── postcss.config.mjs    # PostCSS configuration
├── prettier.config.js    # Prettier configuration
├── README.md             # This file
└── tsconfig.json         # TypeScript configuration
```

## 🏛️ Architecture

This project utilizes the Next.js App Router, which enables a file-system-based routing mechanism and allows for the easy creation of layouts, pages, and components. The architecture is designed to be modular and scalable, with a clear separation of concerns.

- **`src/app`**: Contains all the routes and pages of the application.
- **`src/components`**: Home to all reusable components, one folder per component type, alongside the `ui` primitives and `mail-template` email templates.
- **`src/data`**: Structured content used by the pages.
- **`src/helper`**: Server-side helpers, such as rate limiting.
- **`src/lib`**: Includes utility functions, API clients, and other library code.

## 🎨 Styling

Styling is handled with Tailwind CSS 4, a utility-first CSS framework configured CSS-first (there is no `tailwind.config.js`). We use `clsx` to conditionally apply classes and `tailwind-merge` to resolve conflicting classes.

- **`src/app/globals.css`**: Global styles, Tailwind CSS directives, and theme tokens (`@theme inline`, light/dark variables).
- **`postcss.config.mjs`**: The configuration file for PostCSS.

## 📧 Email

This project uses React Email to build and style emails with React components, and Resend to send them.

- **`src/components/mail-template`**: Contains all the email templates.
- **`npm run email:dev`**: Starts a development server at [http://localhost:4000](http://localhost:4000) to preview your email templates.

## 🎨 Linting and Formatting

This project uses ESLint and Prettier to maintain code quality and consistency.

- **ESLint**: Checks for code quality and style issues. The configuration is in `eslint.config.mjs`.
- **Prettier**: An opinionated code formatter. The configuration is in `prettier.config.js`.

We recommend installing the [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) and [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) extensions for your code editor.

## 📝 Commit Conventions

This project follows the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) specification. A pre-commit hook is set up with Husky and commitlint to enforce this.

When you commit, your commit message should be in the following format:

```
<type>[optional scope]: <description>

[optional body]

[optional footer]
```

**Example:**

```
feat(auth): add login page
```

## 🚀 Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
