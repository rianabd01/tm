# 精品商店 (Next.js Storefront)

Aplikasi e-commerce storefront berbasis **Next.js 16.5.1 (App Router)**, **Zustand**, **shadcn/ui** (Tailwind CSS v4), dan **Vitest** dengan struktur Domain-Driven Design (`module/products`, `module/cart`, `module/checkout`) serta `app/` sebagai glue layer.

## Prasyarat

- **Node.js** (v20+ atau v25)
- **pnpm** (`10.15.0`)

## Cara Menjalankan Aplikasi

1. **Install dependencies**

   ```bash
   pnpm install
   ```

2. **Jalankan development server**

   ```bash
   pnpm dev
   ```

   Buka [http://localhost:3000](http://localhost:3000) di browser.

3. **Build & jalankan mode production (opsional)**

   ```bash
   pnpm build
   pnpm start
   ```

## Script Tersedia

| Perintah | Fungsi |
| :--- | :--- |
| `pnpm dev` | Menjalankan Next.js development server |
| `pnpm build` | Build production (`next build`) |
| `pnpm start` | Menjalankan hasil build production (`next start`) |
| `pnpm test` | Menjalankan unit test (`vitest run`) |
| `pnpm lint` | Menjalankan pemeriksaan ESLint |
| `pnpm exec tsc --noEmit` | Pemeriksaan tipe TypeScript |

## Struktur Proyek

```text
app/                 # Glue layer (layout, page, dan StorefrontGlue)
components/          # Shared components lintas-modul & primitif shadcn/ui (components/ui/)
module/
├── products/        # Katalog produk, pencarian, dan grid daftar produk
├── cart/            # State keranjang, total kuantitas, kelipatan qty, drawer & konfirmasi hapus
└── checkout/        # Simulasi proses checkout & dialog konfirmasi
```
