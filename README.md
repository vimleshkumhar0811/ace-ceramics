# Premium Tiles Co. - E-Commerce & Admin Platform

A modern, high-performance web application designed for a premium ceramic tile manufacturer and exporter. This platform serves as both a public-facing product showcase and a secure internal administration dashboard for managing inventory, inquiries, and global operations.

## 🚀 Project Overview

This project was created to digitize the operations of a leading tile manufacturing company. The goal is to provide a seamless browsing experience for international buyers while giving the internal team a powerful tool to manage products, track customer inquiries, and update content dynamically without touching code.

### Key Objectives:
- **Global Reach:** Showcase products to 50+ countries with a fast, SEO-optimized interface.
- **Dynamic Management:** Allow non-technical staff to update tiles, prices, and categories via a secure admin panel.
- **Lead Generation:** Streamline the inquiry process for B2B bulk orders.
- **Brand Authority:** Establish a premium digital presence matching the quality of our physical products.

---

## ️ Tech Stack

We have chosen a modern, scalable stack that ensures high performance, excellent developer experience, and easy maintenance.

### Frontend
- **React + Vite:** For lightning-fast builds and a responsive user interface.
- **Tailwind CSS:** For utility-first styling, ensuring a consistent design system and rapid UI development.
- **Framer Motion:** To add subtle, professional animations that enhance the premium feel of the brand.
- **React Router DOM:** For client-side routing and smooth page transitions.
- **Lucide React:** For lightweight, customizable icons.

### Backend & Database
- **Supabase:** Chosen as our Backend-as-a-Service (BaaS) provider.
  - **PostgreSQL Database:** Robust relational database for storing products, categories, and inquiries.
  - **Real-time API:** Instant data synchronization between the admin panel and the live site.
  - **Row Level Security (RLS):** Ensures that only authenticated admins can modify data, while keeping product catalogs publicly readable.
  - **Authentication:** Secure management of admin sessions.

### SEO & Performance
- **React Helmet Async:** Manages dynamic meta tags, titles, and Open Graph data for every page to maximize search engine visibility.
- **Image Optimization:** Uses modern formats and lazy loading to ensure fast load times even with high-resolution tile imagery.

---

## 📁 Project Structure

```text
src/
├── components/       # Reusable UI components (Buttons, Inputs, Layouts)
── hooks/            # Custom React hooks (Auth, Data Fetching)
├── pages/            # Route-level components (Home, Products, Admin Dashboard)
├── services/         # API service layer (Supabase integration)
├── utils/            # Helper functions and constants
└── App.jsx           # Main application entry and routing logic