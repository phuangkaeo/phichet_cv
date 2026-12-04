/* English copy for projet-scoring-pd.html */
window.__I18N__ = {
  "p.eyebrow": "Project 03 · Databricks",
  "p.title": "Probability of default scoring",
  "p.lead": "A Medallion pipeline on companies in northern France, from API extraction through to the risk score.",

  "p.s1": "companies analysed",
  "p.s2": "sectors covered",
  "p.s3": "Bronze, Silver, Gold layers",

  "p.pipe.t": "The pipeline",
  "p.pipe.b1": "<strong>Bronze</strong> — raw extraction from the INPI RNE API in Python, with a fallback to Pappers.fr wherever the register does not cover the entity.",
  "p.pipe.b2": "<strong>Silver</strong> — one schema per sector. Insurers get their own schema: their statutory accounting framework (the Code des assurances) did not fit the same model as the French GAAP chart of accounts.",
  "p.pipe.b3": "<strong>Gold</strong> — a probability of default score per company, ready for reporting.",

  "p.sectors.t": "Companies by sector",
  "p.bar1": "Manufacturing",
  "p.bar2": "Retail",
  "p.bar3": "Services",
  "p.bar4": "Insurance",
  "p.bar5": "Transport",
  "p.sectors.p": "16 companies in total, all in northern France, chosen to cover different accounting frameworks.",
  "p.note": "Sample data: the actual results are not published.",

  "p.change.t": "What the pipeline changes",
  "p.change.b1": "A single command reruns extraction, transformation and scoring: the pipeline is automated end to end in Databricks.",
  "p.change.b2": "Keeping the Silver schemas separate avoids forcing insurers into a GAAP model that does not fit them; Gold then brings everyone back into one place.",
  "p.change.b3": "The score stays a learning exercise: across 16 companies it shows the mechanics, not production-grade performance.",

  "p.prev": "Previous project: supply chain BI",
  "p.next": "Next project: RFM customer segmentation"
};
