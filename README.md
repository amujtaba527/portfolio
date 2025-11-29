# Neobrutalist Portfolio

A bold, high-performance portfolio website built with Next.js 16, React 19, and Tailwind CSS 4. Featuring a distinct "Neobrutalist" design aesthetic, smooth animations with Framer Motion, and an integrated AI Chat Assistant powered by Google's Gemini API.

## 🚀 Tech Stack

-   **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
-   **Library**: [React 19](https://react.dev/)
-   **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **AI Integration**: [Google GenAI SDK](https://ai.google.dev/) (Gemini 2.5 Flash)
-   **Language**: TypeScript

## ✨ Features

-   **Neobrutalist Design**: Bold borders, high contrast, vibrant colors, and raw typography.
-   **AI Chat Widget**: A smart assistant that answers questions about the portfolio owner using the Gemini API.
-   **Responsive Layout**: Fully optimized for mobile, tablet, and desktop.
-   **Smooth Navigation**: Sticky header with scroll-to-section functionality.
-   **Interactive Elements**: Hover effects, marquees, and scroll-triggered animations.
-   **Sections**:
    -   **Hero**: Impactful introduction.
    -   **About**: Personal bio with a stylized image frame.
    -   **Services**: Grid layout showcasing skills.
    -   **Projects**: Selected works with links to code and live demos.
    -   **Experience**: Timeline of professional history.
    -   **Contact**: Functional contact form layout.

## 🛠️ Getting Started

### Prerequisites

-   Node.js 18+ installed.
-   A Google Gemini API Key.

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/portfolio.git
    cd portfolio
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**:
    Create a `.env.local` file in the root directory and add your Gemini API key:
    ```env
    GEMINI_API_KEY=your_gemini_api_key_here
    ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

5.  **Open your browser**:
    Navigate to [http://localhost:3000](http://localhost:3000) to see the site in action.

## 📁 Project Structure

```
src/
├── app/              # Next.js App Router pages and layout
│   ├── actions.ts    # Server Actions (e.g., AI chat handler)
│   ├── layout.tsx    # Root layout
│   └── page.tsx      # Main landing page
├── components/       # Reusable UI components
│   ├── About.tsx
│   ├── ChatWidget.tsx
│   ├── Contact.tsx
│   ├── Experience.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Marquee.tsx
│   ├── Projects.tsx
│   └── Services.tsx
├── services/         # External service integrations
│   └── geminiService.ts # Gemini API configuration
└── utils/            # Helper functions and types
    └── types.ts
```

## 🎨 Customization

-   **Colors**: The design uses a custom color palette defined in `src/app/globals.css` (or Tailwind config). Look for classes like `bg-neo-blue`, `bg-neo-pink`, etc.
-   **Content**: Update the data arrays in `src/components/` files (e.g., `projects` array in `Projects.tsx`) to reflect your own information.
-   **AI Persona**: Modify the `SYSTEM_INSTRUCTION` in `src/services/geminiService.ts` to change how the AI assistant behaves and what it knows about you.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
