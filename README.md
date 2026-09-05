# Dhivyasri M - Portfolio

Personal portfolio website for Dhivyasri M, a Java Full Stack Developer. The site presents my technical skills, projects, professional experience, education, achievements, and ways to connect.

## Features

- Responsive portfolio layout for desktop and mobile screens
- Dark and light theme toggle with saved theme preference
- Animated section transitions powered by Framer Motion
- Hero section with role rotation and resume download
- Project showcase with technology stacks, GitHub links, demos, and project images
- Skills grouped by programming, frontend, backend, database, and tools
- Experience, education, and achievements sections
- Contact form connected to FormSubmit
- Social links for GitHub, LinkedIn, and LeetCode

## Tech Stack

- React 19
- Vite
- JavaScript (ES modules)
- Framer Motion
- React Icons
- CSS
- ESLint

## Featured Projects

### ZeroWaste Connect

A full-stack social impact application that connects donors and recipients. It includes donation discovery, role-based access, REST APIs, email notifications, OpenStreetMap, and Leaflet.

Stack: React, Spring Boot, PostgreSQL, OpenStreetMap, Leaflet

- [GitHub repository](https://github.com/dhivyasri0126/ZeroWaste-Connect)
- [Live demo](https://zerowaste-connect.vercel.app/)

### YumSpot

A MERN restaurant booking platform with restaurant discovery, booking workflows, responsive screens, and frontend-backend integration.

Stack: MongoDB, Express.js, React.js, Node.js

- [GitHub repository](https://github.com/dhivyasri0126/YumSpot)
- [Live demo](https://yumspot-pi.vercel.app/)

### Local Service Connection

A MERN marketplace platform that connects local service seekers with service providers through service listings, authentication, booking, ratings, reviews, search, and filtering.

Stack: MongoDB, Express.js, React.js, Node.js

- [GitHub repository](https://github.com/dhivyasri0126/LocalConnect)

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Vite will print the local development URL in the terminal.

### Create a production build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Run lint checks

```bash
npm run lint
```

## Project Structure

```text
src/
|-- components/       # Portfolio sections and reusable UI components
|-- data/              # Profile and project content
|-- styles/            # Component-specific styles
|-- App.jsx            # Main page composition and theme state
|-- index.css          # Global styles and theme variables
`-- main.jsx           # React entry point
public/
|-- projects/          # Project images
`-- Dhivyasri_M.pdf    # Downloadable resume
```

## Contact Form

The contact form submits to [FormSubmit](https://formsubmit.co/). FormSubmit may require one-time email activation the first time the form is used. The recipient address is configured in `src/components/Contact.jsx`.

## Contact

- Email: dhivyasri0126@gmail.com
- GitHub: https://github.com/dhivyasri0126
- LinkedIn: https://linkedin.com/in/dhivyasri
- LeetCode: https://leetcode.com/u/dhivyasri_m
