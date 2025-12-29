# Resume Analyzer

A Next.js application for analyzing resumes, built with TypeScript, Tailwind CSS, Framer Motion, ESLint, and Prettier.

## Features

- Responsive landing page with header, hero section, and footer
- Drag-and-drop resume upload (PDF and DOCX)
- Automatic text extraction and analysis
- Display analysis results in animated cards (Skills, Experience, Education)
- Copy analysis sections to clipboard
- Download analysis as PDF
- Dark mode toggle
- Smooth fade-in animations using Framer Motion
- Error handling with friendly messages
- Fallback to local parsing if API is unavailable

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Project Structure

- `components/` - Reusable React components (Header, Hero, Footer, ResumeUploader, DarkModeToggle)
- `utils/` - Utility functions (parseResume, analyzeResume, generatePDF)
- `app/` - Next.js app router pages

## Technologies Used

- Next.js 16
- TypeScript
- Tailwind CSS
- Framer Motion
- pdfjs-dist (PDF parsing)
- mammoth (DOCX parsing)
- jsPDF (PDF generation)
