# ActFit

> ActFit is a modern, full-stack-ready fitness platform designed to demonstrate a real-world SaaS fitness product for coursework or prototyping.

## Project Overview

ActFit combines the core features a fitness service needs:

- Gym membership subscriptions
- Monthly coach subscriptions
- Healthy meals ordering with basic nutrition tracking
- Events and trips booking system
- An AI fitness assistant (concept or simple implementation)
- An admin dashboard (basic features or planned)

The project focuses on frontend architecture, UX, and system design ready to connect to a backend and real payments.

## Features

- Authentication (Login / Register): secure pages for users to sign up and sign in.
- Membership Plans & Subscription: browse plans, subscribe, and view membership benefits.
- Coach Subscription System: subscribe to coach plans (monthly) and access coach content.
- Meals & Cart System: browse meals, add to cart, view totals and nutrition info.
- Events Booking System: view events, reserve seats, and complete booking.
- Unified Payment System: a reusable payment component supporting card, wallet, PayPal, and bank methods (mocked or pluggable).
- Profile Management: edit user profile, view subscriptions and order history.
- Discount System: membership discounts applied across purchases.
- Responsive Design: mobile-first and desktop-friendly layouts.

## Tech Stack

- Frontend: Angular (Standalone Components), Tailwind CSS, FontAwesome
- State Management: Angular Services
- Forms: Reactive Forms
- Routing: Angular Router
- Architecture: component-based, modular structure
- Optional: fake API / mock data for offline demos

## Architecture & Structure

The project uses a clear folder layout to stay scalable:

- `core/` — services and guards (authentication, business logic)
- `shared/` — reusable components (navbar, sidebar, toasts, payment widget)
- `pages/` — main app screens (home, coaches, meals, events, admin pages)
- `layouts/` — application layouts and wrappers (main and admin)

This separation keeps UI, business logic, and shared UI elements independent, making the app easier to maintain and extend.

## Payment System Explanation

ActFit includes a `UniversalPayment` component that is designed to be reused across the app. It:

- Provides a single integration point for payment methods (card, wallet, PayPal, bank)
- Can be used by membership checkout, coach subscriptions, meal orders, and event reservations
- Is intentionally modular so a real payment gateway (Stripe, Paymob, etc.) can be plugged in later

## User Flow

1. Membership: Home → Plans → Checkout → Success
2. Coach: Coaches → Details → Checkout → Success
3. Meals: Meals → Cart → Checkout → Success
4. Events: Events → Reserve → Checkout → Success

Each flow uses the same checkout/payment component so UX and logic remain consistent.

## UI / UX Design

- Theme: dark-first design with a green primary color for calls-to-action
- Visual style: clean layout with glassmorphism cards and modern spacing
- Accessibility: responsive breakpoints and clear contrast for readability

## Roadmap

- Integrate real payment providers (Stripe, Paymob)
- Build a backend API (Node.js / Express or .NET) and persist data
- Add JWT authentication and secure protected APIs
- Improve the AI fitness assistant (personalized plans, chat interface)
- Implement notification system (email / push) and analytics

## How to Run (Frontend only)

1. Install dependencies:

```
npm install
```

2. Run the development server:

```
ng serve
```

3. Open the app in a browser:

http://localhost:4200

Note: The project is frontend-focused. To enable real persistence and payments, connect a backend API and configure keys.

## Conclusion

ActFit simulates a real-world SaaS fitness platform. It demonstrates:

- Robust frontend architecture using Angular
- Thoughtful UX patterns and component reuse
- System design considerations for subscriptions, payments, and bookings

This repository is suitable for academic demonstrations, prototypes, and as a starting point for a production system.

## Important

- This README is written for presentation to instructors and reviewers.
- The app is intentionally modular so backend and payment integrations can be added later.
- For questions or follow-ups, review the `src/` folder and the main app modules.
# FitGym

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
