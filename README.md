# GroceryBudgetAI

> A Smart Grocery & Budget Planner powered by Machine Learning — DSA 502 Course Project

**Live Demo:** Run locally (see setup below)  
**Project Type:** B — Classification / Prediction  
**Datasets:** Supermarket Sales + Instacart Market Basket Analysis

---

## Features

- **Budget Tracking** — Set weekly grocery budgets and track spending
- **AI Forecasting** — Predict next week's grocery spend with confidence intervals
- **Smart Grocery List** — Add items with AI-powered price estimation and real-time budget calculator
- **Recommendations** — "Frequently bought together" powered by Instacart co-occurrence data
- **Visual Dashboards** — Spending trends, category breakdowns, and top stores via interactive charts
- **Responsible AI** — Transparent documentation of limitations, biases, and safe use

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 |
| Backend | Next.js API Routes |
| Database/Auth | Supabase (Postgres + RLS + Auth) |
| Charts | Recharts |
| ML Pipeline | Python (scikit-learn, pandas, numpy) |
| Recommendations | Co-occurrence analysis on Instacart data |

## Project Structure

```
project/
├── docker-compose.yml     # Run the Next.js app in Docker
├── data/                  # Dataset links + small sample CSV
├── notebooks/             # Jupyter notebooks (EDA, baseline)
├── src/
│   ├── ml/                # Forecast model training + prediction
│   └── recs/              # Recommendation engine (frequent itemsets)
├── reports/               # Generated figures and reports
├── supabase/              # Database schema + RLS policies (SQL)
├── webapp/                # Next.js web application
│   ├── app/               # Pages (App Router)
│   ├── components/        # Reusable UI components
│   ├── lib/               # Supabase clients + demo data
│   └── ...
├── README.md
└── requirements.txt       # Python dependencies
```

## Quick Start

### 1. Clone the repo

```bash
git clone https://github.com/Rasy84/GroceryBudgetAI.git
cd GroceryBudgetAI
```

### 2. Set up the web app

```bash
cd webapp
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app runs in **demo mode** with mock data (no Supabase needed).

### Docker (web app)

From the repo root (with [Docker](https://docs.docker.com/get-docker/) running):

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). The image uses Next.js [standalone](https://nextjs.org/docs/app/api-reference/config/next-config-js/output) output (`webapp/Dockerfile`). For Supabase, set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in your environment (or a `.env` file beside `docker-compose.yml`) so Compose can pass them as build args.

### 3. Set up Python environment (for ML pipeline)

```bash
pip install -r requirements.txt
```

### 4. Download datasets

See [`data/README.md`](data/README.md) for download links:
- **Supermarket Sales** — [Kaggle](https://www.kaggle.com/datasets/aungpyaeap/supermarket-sales)
- **Instacart Market Basket** — [Kaggle](https://www.kaggle.com/c/instacart-market-basket-analysis/data)

### 5. Run ML pipeline

```bash
python -m src.ml.train_forecast_model
python -m src.recs.frequent_itemsets
```

### 6. (Optional) Connect Supabase

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Run the SQL in `supabase/schema.sql` in the SQL Editor
3. Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cd webapp
cp .env.example .env.local
# Edit .env.local with your Supabase URL and anon key
```

## App Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/app` | Dashboard — spending charts, budget status, AI forecast |
| `/app/grocery-list` | Smart grocery list with AI budget calculator |
| `/app/transactions` | Add/filter/delete grocery purchases |
| `/app/budget` | Set weekly budget and currency |
| `/app/recommendations` | Search "frequently bought together" items |
| `/responsible-ai` | Limitations, data biases, safe use |
| `/about-data` | Dataset citations and licenses |

## Database Schema

See [`supabase/schema.sql`](supabase/schema.sql) for full schema including:
- `profiles` — User profiles (auto-created on signup)
- `budgets` — Weekly budget settings per user
- `transactions` — Grocery purchase entries
- `model_predictions` — Stored AI forecast results
- Row Level Security policies (users can only access their own data)

## AI Usage Log

| Date | Tool | Prompt / Request | What was used | What was changed |
|------|------|-----------------|---------------|-----------------|
| 2026-02-14 | Cursor AI (Claude) | Build full GroceryBudgetAI webapp with Next.js, Supabase, ML pipeline | Full codebase scaffold, pages, components, API routes, Python scripts | Reviewed all generated code, verified functionality, customized demo data |

## License

This project is for educational purposes (DSA 502 — Data Science with AI).  
Datasets are subject to their respective licenses (see `/about-data` page).
