# Prem PS Portfolio

A personal portfolio and learning journal built with React and Vite. It showcases my profile, projects, certifications, lessons learned, and GitHub activity.

## Features

- Personal introduction and education information
- Project and certification gallery
- Lessons Learned Over Time (LLOT) archive with detail pages
- GitHub contribution calendar and year filtering
- Responsive navigation and layout
- Client-side routing with React Router

## Tech Stack

- React
- Vite
- React Router
- JavaScript
- CSS

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

### Production Build

```bash
npm run build
```

The production output is generated in the `dist` directory.

To preview the production build locally:

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
src/
  assets/       Images used by the project and certification sections
  components/   Shared layout, navigation, footer, and activity components
  data/         Lesson journal content
  Pages/        Route pages
public/         Public images and static assets
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/llot` | Lessons Learned Over Time |
| `/llot/:id` | Lesson details |
| `/about` | About and GitHub activity |
| `/college` | College page |
| `/projects` | Projects and certifications |

## Author

Prem PS

- [GitHub](https://github.com/prempscode)
