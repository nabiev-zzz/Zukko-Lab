# ZukkoLab Profile Cosmetics

## Architecture
- Catalog: PostgreSQL `zc_cosmetic_products` (admin-managed, soft-hidden with `isActive`).
- Ownership: existing `zc_store_items`; unique user/item ownership remains permanent.
- Wallet: existing `users.zcBalance` and `zc_transactions`; purchases debit the wallet and record an audit transaction in one database transaction.
- Equipped state: `users.equippedCosmetics` JSONB stores one equipped item per category. Legacy `profileFrame`, `profileBadge`, and `avatarDecoration` values remain supported.
- Categories: `wings`, `frames`, `badges`, `auras`, `decorations`.
- Rarities: `rare`, `epic`, `legendary`, `premium`.

## API
- `GET /api/store/zc/catalog`
- `GET /api/store/zc/inventory`
- `POST /api/store/zc/purchase` with `{ "itemId": "..." }`
- `POST /api/store/zc/inventory/:itemId/equip`
- `DELETE /api/store/zc/inventory/:itemId/equip`
- `GET /api/store/zc/admin/catalog` (admin only)
- `POST /api/store/zc/admin/catalog` (admin only)
- `PATCH /api/store/zc/admin/catalog/:id` (admin only)
- `POST /api/store/zc/admin/assets/presign` (admin only)
- `GET /api/store/zc/assets?key=...` redirects to a short-lived signed asset URL.

## Security and data safety
- Product prices are read from the database, never trusted from the client.
- Purchases lock the user row, verify available ZC, prevent duplicate ownership, and save the debit transaction plus inventory row atomically.
- Inventory DELETE is intentionally non-destructive and only unequips; purchased ownership is permanent.
- Admin catalog writes and asset upload signing require an active database user with role `admin`.
- Asset keys must belong to the authenticated admin and must exist in storage before a product can reference them.
- The migration preserves existing wallet balances, transactions, inventory rows, and profile fields; it seeds the prior product IDs into the new catalog so existing ownership continues to resolve.

## Asset notes
- PNG/WebP/SVG previews and Lottie JSON, dotLottie, and Rive asset files can be uploaded through signed storage URLs; external HTTPS animation URLs are also accepted.
- The current bundled avatar wing motion uses React Native Reanimated. A dedicated Lottie/dotLottie/Rive playback runtime is not part of this change yet; animation assets are stored and exposed as metadata/URLs for a future renderer.
