## 1. Návrh architektury
```mermaid
flowchart LR
    A["Uživatel"] --> B["Next.js aplikace"]
    B --> C["Aplikační vrstvy UI"]
    C --> D["Veřejný obsah"]
    C --> E["Členská zóna"]
    C --> F["Studentské nástroje"]
    E --> G["Supabase Auth"]
    E --> H["Databáze anket a členství"]
    F --> I["Databáze nástrojů"]
    B --> J["CMS / administrační rozhraní"]
    J --> H
    J --> I
    B --> K["Externí služby"]
    K --> L["Instagram odkaz / embed"]
    K --> M["Newsletter provider"]
```

## 2. Technologický popis
- Frontend: `Next.js 16` + `React 19` + `TypeScript`
- Stylování: `Tailwind CSS` + design tokeny přes CSS proměnné
- UI architektura: App Router, server components pro statický a obsahový rendering, client components jen pro interaktivní části
- Internacionalizace: route-based i18n pro `cs` a `en` s centralizovanými slovníky a jazykovým přepínačem
- Autentizace: `Supabase Auth` s bezpečným přihlášením členů a rolemi
- Data a obsah: `Supabase Postgres` pro ankety, ztráty a nálezy, burzu, tým, dokumenty a případné novinky
- Média: optimalizované obrázky přes `next/image`, lazy loading a CDN-friendly asset pipeline
- Formuláře: server actions nebo typed API handlery s validací přes `zod`
- Nasazení: Vercel nebo obdobné edge-ready prostředí kompatibilní s Next.js 16
- Inicializační základ: nový projekt v kořeni repozitáře, protože aktuální workspace je prázdný

## 3. Definice rout
| Routa | Účel |
|-------|------|
| `/` | Domovská stránka s kompletní prezentací Pupenu |
| `/cs` | Česká varianta domovské stránky |
| `/en` | Anglická varianta domovské stránky |
| `/[locale]/akce` | Přehled akcí |
| `/[locale]/akce/[slug]` | Detail akce |
| `/[locale]/novinky` | Přehled novinek a oznámení |
| `/[locale]/novinky/[slug]` | Detail článku nebo oznámení |
| `/[locale]/nastroje` | Rozcestník studentských nástrojů |
| `/[locale]/ztraty-a-nalezy` | Veřejný seznam ztrát a nálezů |
| `/[locale]/burza` | Burza učebnic |
| `/[locale]/mapa` | Mapa areálu ČZU Suchdol |
| `/[locale]/archiv` | Archiv aktivit |
| `/[locale]/galerie` | Fotogalerie |
| `/[locale]/o-nas` | Příběh spolku, tým, dokumenty a partneři |
| `/[locale]/kontakt` | Kontakt, přihláška, spolupráce |
| `/[locale]/prihlaseni` | Přihlášení členů |
| `/[locale]/clen/anketa` | Chráněná anketa pro přihlášené členy |

## 4. API definice

### 4.1 Doménové typy
```ts
export type Locale = "cs" | "en";

export type UserRole = "visitor" | "member" | "editor" | "board";

export interface NewsPost {
  id: string;
  slug: string;
  locale: Locale;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  coverImageUrl: string | null;
  featured: boolean;
}

export interface EventItem {
  id: string;
  slug: string;
  locale: Locale;
  title: string;
  summary: string;
  startsAt: string;
  endsAt: string | null;
  location: string | null;
  category: "party" | "education" | "trip" | "community";
  coverImageUrl: string | null;
}

export interface PollQuestion {
  id: string;
  locale: Locale;
  title: string;
  description: string;
  options: { id: string; label: string }[];
  isActive: boolean;
}

export interface LostFoundItem {
  id: string;
  title: string;
  category: string;
  foundAt: string;
  eventName: string | null;
  status: "found" | "returned" | "archived";
  imageUrl: string | null;
}

export interface BookListing {
  id: string;
  title: string;
  subject: string;
  priceCzk: number | null;
  condition: "new" | "good" | "used";
  type: "offer" | "demand";
  sellerName: string;
  contactEmail: string;
}

export interface NewsletterSubscriptionInput {
  email: string;
  categories: Array<"all" | "party" | "education" | "trips">;
  locale: Locale;
}
```

### 4.2 API endpointy
| Metoda | Endpoint | Účel |
|--------|----------|------|
| `GET` | `/api/public/home` | Složená data pro homepage: novinky, CTA, Instagram odkazy, aktivní anketa |
| `GET` | `/api/public/news` | Výpis novinek podle jazyka |
| `GET` | `/api/public/events` | Výpis akcí podle filtru |
| `GET` | `/api/public/lost-found` | Veřejný seznam ztrát a nálezů |
| `GET` | `/api/public/books` | Výpis burzy učebnic |
| `POST` | `/api/public/newsletter` | Uložení newsletter odběru podle kategorií |
| `POST` | `/api/auth/sign-in` | Přihlášení člena bezpečným tokem |
| `GET` | `/api/member/poll` | Načtení aktivní ankety pro přihlášeného člena |
| `POST` | `/api/member/poll/vote` | Odevzdání hlasu do ankety |

## 5. Serverová architektura
```mermaid
flowchart TD
    A["Route Handler / Server Action"] --> B["Service vrstva"]
    B --> C["Repozitář / Query vrstva"]
    C --> D["Supabase Postgres"]
    B --> E["Auth guard"]
    E --> F["Supabase Auth"]
```

## 6. Datový model

### 6.1 Definice datového modelu
```mermaid
erDiagram
    USERS ||--o{ MEMBER_PROFILES : "ma"
    USERS ||--o{ POLL_VOTES : "odesílá"
    POLLS ||--o{ POLL_OPTIONS : "obsahuje"
    POLL_OPTIONS ||--o{ POLL_VOTES : "přijímá"
    NEWS_POSTS ||--o{ NEWS_TRANSLATIONS : "má"
    EVENTS ||--o{ EVENT_TRANSLATIONS : "má"
    LOST_FOUND_ITEMS }o--|| EVENTS : "souvisí s"
    BOOK_LISTINGS }o--|| USERS : "vytváří"
    TEAM_MEMBERS ||--o{ TEAM_MEMBER_TRANSLATIONS : "má"
    DOCUMENTS ||--o{ DOCUMENT_TRANSLATIONS : "má"
```

### 6.2 Definice dat
```sql
create table if not exists member_profiles (
  id uuid primary key,
  user_id uuid not null unique,
  role text not null default 'member',
  full_name text,
  faculty_email text unique,
  created_at timestamptz not null default now()
);

create table if not exists polls (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  is_active boolean not null default false,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists poll_options (
  id uuid primary key default gen_random_uuid(),
  poll_id uuid not null references polls(id) on delete cascade,
  locale text not null,
  label text not null
);

create table if not exists poll_votes (
  id uuid primary key default gen_random_uuid(),
  poll_id uuid not null references polls(id) on delete cascade,
  poll_option_id uuid not null references poll_options(id) on delete cascade,
  user_id uuid not null,
  created_at timestamptz not null default now(),
  unique (poll_id, user_id)
);

create table if not exists lost_found_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  event_name text,
  found_at timestamptz not null,
  status text not null default 'found',
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists book_listings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subject text not null,
  price_czk integer,
  condition text not null,
  listing_type text not null,
  seller_name text not null,
  contact_email text not null,
  created_at timestamptz not null default now()
);
```

## 7. Komponentová architektura
- `app/[locale]/layout.tsx`: globální layout, fonty, theme tokeny, hlavička, patička, SEO.
- `app/[locale]/page.tsx`: domovská stránka složená z čistě oddělených sekcí.
- `components/layout/*`: navigace, jazykový přepínač, mobile menu, footer.
- `components/home/*`: hero, pilíře, story blok, novinky, anketa, Instagram, newsletter, CTA.
- `components/tools/*`: sdílené UI pro nástroje, filtry, seznamy, mapové karty.
- `components/ui/*`: tlačítka, badge, container, section heading, inputy, checkboxy, cards.
- `lib/i18n/*`: slovníky, locale resolver, překladové utility.
- `lib/auth/*`: guards, session helpers, role helpers.
- `lib/data/*`: fetchery a DTO mapování pro obsah a nástroje.

## 8. Bezpečnost a výkon
- Přihlášení členů musí probíhat přes bezpečný auth provider bez ukládání citlivých údajů v klientovi.
- Chráněné routy se validují na serveru, ne pouze v klientském UI.
- Formuláře validují vstupy na klientu i serveru, včetně newsletteru a hlasování.
- Většina obsahu domovské stránky se renderuje server-side nebo staticky kvůli rychlosti a SEO.
- Obrázky a galerie využívají optimalizaci velikostí, lazy loading a omezení CLS.
- Přístupnost je povinná: kontrast, focus states, klávesová navigace, lokalizované `aria` texty.

## 9. Implementační fáze
1. Inicializace Next.js projektu v prázdném repozitáři a nastavení TypeScript, Tailwind, lintingu a základního App Routeru.
2. Vytvoření globálního layoutu, design tokenů, navigace, patičky a i18n kostry pro `cs` / `en`.
3. Implementace domovské stránky se všemi požadovanými sekcemi a texty.
4. Příprava rout a placeholder rozcestníků pro nástroje, O nás, kontakt, akce a novinky.
5. Přidání autentizačního rozhraní a zamčené členské ankety ve stavu připraveném na backendové napojení.
