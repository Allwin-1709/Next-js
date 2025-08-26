# Next.js Redux-Saga Blog (DummyJSON)

A full-featured demo aligned with the assignment:

- Pages: Home, About, Contact, Blog List, Blog Detail (SSG), Dashboard (protected), Login
- State management: Redux Toolkit
- Side effects: Redux-Saga (`takeLatest`, `call`, `put`) for posts + auth
- Data: DummyJSON APIs
- Routing: Next.js Pages Router
- SSR: Home shows server time via `getServerSideProps`
- SSG: Blog details use `getStaticProps` + `getStaticPaths`
- API Routes: `/api/auth/login`, `/api/posts/*` proxy to DummyJSON
- Styling: Tailwind CSS
- Structure matches the requested layout

## Quickstart

```bash
npm install
npm run dev
# open http://localhost:3000
```

### Dummy Login
Visit `/login`. Prefilled valid DummyJSON credentials:
- Username: `kminchelle`
- Password: `0lelplR`

### Project Structure (key parts)
```
components/
  Button/ Card/ ItemList/ Loader/ Navbar/
pages/
  api/auth/login.js
  api/posts/index.js
  api/posts/[id].js
  index.js about.js contact.js
  blog/index.js blog/[id].js
  login.js dashboard.js
store/
  index.js rootSaga.js
  slices/authSlice.js slices/postsSlice.js
  sagas/authSaga.js sagas/postsSaga.js
styles/
  globals.css
utils/
  api.js
services/
  authService.js postService.js
```

## Notes

- Demonstrates both **client-side data via Sagas** (blog list) and **SSG/SSR** (detail + home).
- Protected route implemented on client via redirect in `/dashboard`.
- Uses `next-redux-wrapper` to ensure store works seamlessly on Next.js.

## Deploy (Vercel)
- Push to GitHub
- Import repo in Vercel
- Build command: `npm run build`
- Output directory: `.next`
- No special env required (uses `https://dummyjson.com` by default)

---

**Assignment coverage:** Modular components, separation of concerns, DRY helpers, error/loading states, and Tailwind-based clean UI.
"# Next-js" 
