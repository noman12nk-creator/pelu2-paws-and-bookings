# Pelu2 Paws And Bookings

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://pelu2-paws-and-bookings.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8bff495c-e14f-4613-bbde-3a3aed4e1d79).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? Install Bun (or use a compatible Node.js setup).

```sh
git clone https://github.com/noman12nk-creator/pelu2-paws-and-bookings.git
cd pelu2-paws-and-bookings
bun install
bun run dev
```

## Before deployment

- Configure the required Supabase server environment variables in the hosting environment. Never commit `.env` files or service-role keys.
- Apply the SQL migrations in `supabase/migrations/` to the connected Supabase project before enabling the updated booking backend.
- Run `bun run test`, `bun run lint`, and `bun run build` before release.
- Rotate any credentials that were ever committed to this public repository; removing a file from the current branch does not erase Git history.
