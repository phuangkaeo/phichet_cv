/* English copy for projet-nuage-retail.html */
window.__I18N__ = {
  "p.eyebrow": "Project 01 · Power BI",
  "p.title": "Retail network performance",
  "p.lead": "A Power BI report for the network leadership of a 40-store retailer (Hyper, Super, Drive, 6 regions) over 2024–2025.",

  "p.s1": "stores tracked",
  "p.s2": "sales rows remodelled",
  "p.s3": "pages, one question each",

  "p.demand.t": "The brief",
  "p.demand.b1": "Track store performance over two years, by store, format and region, always against the previous year.",
  "p.demand.b2": "Spot top and bottom stores on revenue, customer count or margin.",
  "p.demand.b3": "Say whether promotions pay for themselves: effect on units sold, revenue and margin.",

  "p.fig1": "Overview: how is the network doing? KPIs vs last year, monthly revenue, revenue by format, growth by region.",
  "p.fig2": "Top / Flop: a toggle switches the ranking between revenue, customers and margin (field parameter).",
  "p.fig3": "Trends: where the growth comes from (region waterfall) and where it breaks (region × format heatmap).",

  "p.what.t": "What the data shows",
  "p.k1": "units per promotion day",
  "p.k2": "revenue only",
  "p.k3": "margin per promotion day",

  "p.what.p": "Promotions buy volume, not value. At the same discount (about 18%), Fresh loses the most margin (−7.4%) and Household the least (−3.6%). Recommendation: cut the discount depth on Fresh and favour Household for promotional pushes.",

  "p.fig4": "Promotions: effect of one promotion day per category on volume, revenue and margin, margin rate in and out of promotion, and the conclusion written for the board.",

  "p.model.t": "The model",
  "p.model.b1": "A flat sales table (day × store × category grain) restructured into a <strong>constellation schema</strong>: two fact tables (daily sales, monthly targets) and four dimensions, including a DAX-built date table.",
  "p.model.b2": "Cleaning in <strong>Power Query</strong>: inconsistent casing (“NORD” / “Nord”), stray spaces, missing floor areas, and one column identical to another on 100% of rows, dropped.",
  "p.model.b3": "<strong>DAX</strong> measures: year-on-year comparison (SAMEPERIODLASTYEAR), promotion effect per day, and a user-chosen KPI (SWITCH over a parameter).",
  "p.model.b4": "Saved in the <strong>PBIP</strong> format and versioned on GitHub.",
  "p.note": "Power BI assessment for the M1 MIADS (IAE Lille), on a teaching dataset provided by the school. The data is not published.",
  "p.github": "See the project on GitHub",

  "p.next": "Next project: supply chain BI"
};
