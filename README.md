# Noor Quran Reader

A modern full-stack Quran reader application powered by Cloudflare Workers. Features real-time chat boards for discussions, user management, and a responsive React frontend with TypeScript.

## Features

- **Real-time Chat Boards**: Create and join chat boards with instant messaging using Cloudflare Durable Objects.
- **User Management**: Create, list, and manage users.
- **Indexed Entity Storage**: Efficient listing and pagination of users and chats.
- **Responsive UI**: Built with Tailwind CSS, shadcn/ui components, and React Router.
- **Type-Safe APIs**: Hono backend with full TypeScript support.
- **Modern Stack**: TanStack Query for data fetching, dark mode, and animations.
- **Production-Ready**: CORS, error handling, logging, and Cloudflare deployment.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/gread-gread/noor-elegant-quran-reader)

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide React, TanStack Query, React Router, Framer Motion, Sonner (toasts).
- **Backend**: Cloudflare Workers, Hono, Durable Objects (GlobalDurableObject for multi-entity storage), TypeScript.
- **State & Utils**: Zustand, Immer, Zod validation.
- **Build & Deploy**: Bun, Wrangler, Cloudflare Pages + Workers.
- **Dev Tools**: ESLint, Tailwind IntelliSense.

## Quick Start

1. **Clone & Install**:
   ```bash
   git clone <your-repo>
   cd noor-quran-reader-2tgg36hg-llw5i94flwtm
   bun install
   ```

2. **Development**:
   ```bash
   bun run dev
   ```
   Open `http://localhost:3000` (or `PORT=3000 bun run dev`).

3. **Type Generation** (Workers):
   ```bash
   bun run cf-typegen
   ```

## Development

- **Frontend**: Edits in `src/` hot-reload automatically.
- **Backend Routes**: Add API routes in `worker/user-routes.ts`. Core utils in `worker/core-utils.ts` and entities in `worker/entities.ts`.
- **Shared Types**: Edit `shared/types.ts` and `shared/mock-data.ts` for seed data.
- **Custom Entities**: Extend `IndexedEntity` in `worker/entities.ts`.
- **UI Components**: Use shadcn/ui from `src/components/ui/`. Install new: `bunx shadcn-ui@latest add <component>`.
- **Linting**: `bun run lint`.
- **Build**: `bun run build` (generates `dist/` for Pages).

## API Endpoints

Base URL: `/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/users` | List users (?cursor=&limit=) |
| POST | `/api/users` | Create user `{name: string}` |
| DELETE | `/api/users/:id` | Delete user |
| POST | `/api/users/deleteMany` | Delete multiple `{ids: string[]}` |
| GET | `/api/chats` | List chats (?cursor=&limit=) |
| POST | `/api/chats` | Create chat `{title: string}` |
| GET | `/api/chats/:chatId/messages` | List messages |
| POST | `/api/chats/:chatId/messages` | Send message `{userId: string, text: string}` |
| DELETE | `/api/chats/:id` | Delete chat |
| POST | `/api/chats/deleteMany` | Delete multiple `{ids: string[]}` |

Responses: `{success: boolean, data?: T, error?: string}`

Example (fetch):
```ts
const users = await api<User[]>('/api/users');
```

## Deployment

Deploy to Cloudflare Workers/Pages with one command:

```bash
bun run deploy
```

Or manually:
1. `bun run build`
2. `wrangler deploy`

Configuration in `wrangler.jsonc`:
- Durable Objects: `GlobalDurableObject`
- Assets: SPA fallback
- API routing: `/api/*` via Worker

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/gread-gread/noor-elegant-quran-reader)

**Custom Domain**: Update `wrangler.jsonc` and run `wrangler deploy`.

## Project Structure

```
├── shared/          # Shared types & mock data
├── src/             # React frontend
│   ├── components/  # UI components (shadcn/ui)
│   ├── hooks/       # Custom hooks
│   ├── lib/         # Utils, API client
│   └── pages/       # Routes
├── worker/          # Cloudflare Worker
│   ├── core-utils.ts # Entity base (DO NOT MODIFY)
│   ├── entities.ts  # UserEntity, ChatBoardEntity
│   └── user-routes.ts # API routes
├── tsconfig*.json   # TypeScript configs
├── tailwind.config.js
├── vite.config.ts
├── wrangler.jsonc
└── package.json     # Bun scripts
```

## Customization

- **Add Entities**: Extend `IndexedEntity<S>` in `worker/entities.ts`, add routes in `user-routes.ts`.
- **Seed Data**: Update `shared/mock-data.ts`.
- **UI**: Replace `src/pages/HomePage.tsx`. Use `AppLayout` for sidebar.
- **Theme**: Dark/light mode with `useTheme` hook.
- **Error Reporting**: Client errors to `/api/client-errors`.

## Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start dev server |
| `bun run build` | Build for production |
| `bun run lint` | Lint code |
| `bun run deploy` | Build + deploy |
| `bun run cf-typegen` | Generate Worker types |

## License

MIT. See [LICENSE](LICENSE) for details.