# Data Directory

This folder holds datasets. **Do not commit large files to git.**

## Required Datasets

### A) Supermarket Sales Dataset (Forecasting)
- **Source:** [Kaggle – Supermarket Sales](https://www.kaggle.com/datasets/aungpyaeap/supermarket-sales)
- **License:** Database Contents License (DbCL) v1.0
- **Download:** Download `supermarket_sales.csv` and place it in this folder.
- **Size:** ~1,000 rows × 17 columns

### B) Instacart Market Basket Analysis (Recommendations)
- **Source:** [Kaggle – Instacart Market Basket Analysis](https://www.kaggle.com/c/instacart-market-basket-analysis/data)
- **License:** Instacart competition data license (research/education use)
- **Download:** Download and extract these files into this folder:
  - `orders.csv`
  - `products.csv`
  - `order_products__prior.csv`
- **Size:** ~3.4M orders, ~50K products

## Sample File
`sample_supermarket.csv` is a tiny 20-row sample included for grading/demo
purposes so the notebook can run without the full dataset.

## Steps
1. Visit the Kaggle links above (create a free Kaggle account if needed).
2. Download the files.
3. Place them in this `data/` folder.
4. The Python scripts and notebook expect filenames as listed above.
