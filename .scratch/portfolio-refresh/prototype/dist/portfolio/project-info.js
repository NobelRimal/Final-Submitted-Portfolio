window.PORTFOLIO_COPY = {
  "about": {
    "summaries": {
      "zine": "Follow a protest zine from the streets of Kathmandu into a Telegram group.",
      "memepatra": "Follow an audience map from one account to the people around it.",
      "writing": "An interactive map of my writing."
    }
  },
  "projects": [
    {
      "id": "zine",
      "title": "MemePack HQ"
    },
    {
      "id": "memepatra",
      "title": "MemePatra"
    },
    {
      "id": "writing",
      "title": "Writing.exe"
    }
  ],
  "archive": [
    {
      "id": "nepstalgia",
      "title": "Nepstalgia"
    }
  ]
};

// Keep the original project openings. Named beats avoid reusing old numbers
// for different stories. Each entry below maps an old step to a current row.
window.portfolioBeatId = (project, step, index) =>
  project + '-' + (index && step.media ? step.media : index + 1);

window.PORTFOLIO_LEGACY_ROWS = {
  zine: [1, 3, 6, 3, 3, 3, 3, 4, 5, 5, 5, 6, 2],
  memepatra: [1, 1, 2, 3, 3, 3, 3, 4],
  writing: [1, 2, 2, 2, 2, 2, 2, 2],
};
