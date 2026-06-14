---
# ActFit — Project Defense

**Presenter:** Your Name

*Short demo-ready slides: architecture + 3 flows*
---
## Agenda

- Project overview
- Architecture & state model
- Flow 1: Login → Home
- Flow 2: Cart → Checkout → Payment
- Flow 3: Admin CRUD (Meals)
- Tech stack, security, testing
- Q&A / Next steps
---
## High-level Architecture

- Single-page app built with Angular (standalone components)
- Routing: lazy `loadComponent` routes in `src/app/app.routes.ts`
- State:
  - Signals in services (`signal`, `computed`) for local reactive state
  - `SubscriptionService` uses RxJS `BehaviorSubject`
- Key services:
  - `AuthService`, `MealService`, `EventService`, `CoachService`, `PaymentService`, `AiCoachService`
- No external backend in demo (data in-memory + `localStorage` for auth)

Diagram (conceptual):

Client (Angular) → Services (signals) → [No backend in demo]

Payment flow uses `PaymentService` as central context between pages.
---
## Flow 1 — Login → Home (User auth)

1. User enters email/password on `LoginComponent`.
2. `onLogin()` validates non-empty fields, calls `AuthService.login()` (mock).
3. `AuthService` sets `currentUser` signal and stores `actfit_user` in `localStorage`.
4. `authGuard` allows access to protected routes; router navigates to `/home`.

Notes:
- Replace `AuthService` mock with HTTP POST /auth/login for production.
- Use HttpOnly cookie or secure token for session persistence.
---
## Flow 2 — Cart → Checkout → Payment

1. User adds meals: `MealService.addToCart()` updates `cartItems` signal.
2. On Cart page, `checkout()` sets `PaymentService.setContext({type:'order', price, onSuccess})` and navigates to `/checkout`.
3. `UniversalPaymentComponent` reads context, selects method, validates forms (Reactive Forms for card/wallet).
4. On successful payment (simulated), `paymentService.handleSuccess()` invokes `onSuccess()` which calls `MealService.checkout()` and navigates to success page.

Production changes:
- Create server-side order resource and payment session (Stripe PaymentIntent).
- Confirm payment server-side via webhooks before marking order delivered.
---
## Flow 3 — Admin CRUD (Meals)

1. Admin logs in via `loginAsAdmin()` (demo shortcut).
2. Navigate to `/admin/meals` - `AdminMealsComponent` lists `MealService.allMeals`.
3. Add/Edit: modal collects meal data; calls `mealService.addMeal()` or `updateMeal()` which mutate signals.
4. UI reacts instantly; in production you'd call POST/PUT/DELETE to `/api/meals` and refresh cache.

Best practices:
- Add confirmation for delete actions.
- Protect admin endpoints with role-based auth server-side.
---
## Tech Stack & Key Decisions

- Framework: Angular (standalone components) + Router
- State: Angular Signals (primary) + RxJS `BehaviorSubject` (subscription sharing)
- Styling: utility classes (Tailwind-like) + FontAwesome icons
- Why signals: simple, high-performance reactive local state; zoneless change detection enabled

Trade-offs:
- Demo speed vs persistence: client-only simplifies demo but lacks durability and security.
---
## Security, Testing & Improvements

- Security:
  - Move auth to server; secure tokens in HttpOnly cookies.
  - Integrate PCI-compliant payment flows (Stripe/PayPal).
- Testing:
  - Unit tests for services (cart, events) and components; E2E for checkout flow.
- Performance:
  - Lazy-load heavy images, use optimized thumbnails, cache API responses.

Migration plan (short):
1. Implement backend API (users, meals, orders, events).
2. Replace service mocks with HttpClient calls & cache in signals.
3. Integrate payment gateway and webhooks.
---
## Q&A / Demo Script & Next Steps

Demo script (2–3 minutes):
- Show login → home → add meals → cart → checkout → simulate payment success.
- Switch to admin → add meal → show it appears on meals list.

Next steps I can implement for you:
- Export slides to PPTX; or
- Scaffold Express backend + wire `MealService` to it.

[Open slides file](docs/defense-slides.md)
---