# India-economic-growth-analysis
This project examines India’s macroeconomic performance over the past six decades, focusing on GDP trends, growth rates, and structural economic shifts. Using historical economic data, the analysis identifies major patterns, shocks, and long-term transformations in India’s economy through clear visualizations and statistical summaries.

# About the Project

Objective:- 

The goal of this project is to understand how India’s economy has evolved by analyzing major indicators such as:

- GDP levels
- Per-capita income
- Annual GDP growth rates
- Economic shocks and recovery periods
- Long-term development patterns

The project uses Python-based data analysis to uncover economic insights through effective cleaning, visualization, and interpretation.

Dataset:- 

This project uses the [India Economic Growth Historical Dataset](https://www.kaggle.com/datasets/shreyaskeote23/india-economics-data), which includes:

- GDP (in USD billions)
- Per Capita Income
- Annual GDP Growth (%)
- Year-wise data from 1960 onward

The dataset contains core economic indicators necessary to analyze India’s long-term macroeconomic performance.

# Features:- 

1. Data Cleaning

- Converted year column into numerical format
- Cleaned GDP and Per Capita values
- Removed symbols such as $, %, B
- Converted columns to numeric datatypes
- Prepared dataset for smooth EDA

2. Exploratory Data Analysis (EDA)

The notebook explores:

- Long-term GDP growth
- Year-on-year growth rate patterns
- Changes in per capita income
- High-growth vs. low-growth phases
- Economic shocks (e.g., 1991 crisis, 2008 recession, COVID-19 slowdown)

3. Visual Insights

The project includes clear plots such as:

- GDP Trend Line (1960–Present)
- Per Capita Income Trend
- Annual GDP Growth (%) Chart
- Highlighting major economic disruptions

These visualizations help understand India’s development journey from a low-income to a major emerging economy.

# Sample Visuals:- 

Annual GDP Growth Over Time
<img width="1014" height="547" alt="output" src="https://github.com/user-attachments/assets/b46ace10-006d-41e0-a19d-8cbfaa767f52" />

Annual Percentage Growth Over Time
<img width="999" height="547" alt="1111" src="https://github.com/user-attachments/assets/19bb44aa-e0cf-462c-8b40-0a9f4b5973ec" />

# Dependencies Used:- 

- `NumPy` — numerical operations
- `Pandas` — data cleaning & manipulation
- `Matplotlib` — static charts
- `Seaborn` — styled visualizations

# How to Run the Project:- 

1️⃣ Clone the Repository
```
git clone <your-repository-link>
cd <your-project-folder>
```

2️⃣ Create a Virtual Environment
```
python -m venv venv
```

Activate it:
- Windows: venv\Scripts\activate
- macOS/Linux: source venv/bin/activate

Install required libraries:

```
pip install -r requirements.txt
```
(Or install manually using the list above.)

3️⃣ Add the Dataset

Place the dataset inside a data/ folder:
```
data/
    India_Economic_Growth_Historical_Data.csv
```

4️⃣ Open the Notebook

```
jupyter notebook
```
Then open:
```
India_Macroeconomic_Analysis.ipynb
```

5️⃣ Run All Cells

Use:

- Run All, or
- Shift + Enter for step-by-step execution

Charts will appear inline.

# File Details:- 

- `India_Macroeconomic_Analysis.ipynb`:- Contains the complete workflow for the analysis — including data loading, cleaning, exploratory data analysis, visualizations, and interpretation of India’s long-term economic trends.
- `India_Economic_Growth_Historical_Data.csv`:- The dataset used in the project, containing year-wise GDP, per capita income, and annual growth rate data for India from 1960 onward.
- `README.md`:- Documentation for the project, including the objective, dataset description, analysis process, visual insights, and instructions on how to run the project.
- `insights_summary.pdf`:- A downloadable summary of key findings from the analysis, presented in a clean, readable format for quick reference.

<p align="center"> <strong> Built by Sandeep Mehta </strong> </p> <p align="center"> <a href="https://github.com/sandeepmehta08"> <img src="https://img.shields.io/badge/GitHub-sandeepmehta08-black?logo=github&style=for-the-badge"/> </a> <a href="https://www.linkedin.com/in/sandeep-mehta-25bb99231/"> <img src="https://img.shields.io/badge/LinkedIn-Connect-blue?logo=linkedin&style=for-the-badge"/> </a> </p>
