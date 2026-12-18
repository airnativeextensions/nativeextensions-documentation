module.exports = [
  {
    "type": "ref",
    "id": "index"
  },
  {
    "type": "doc",
    "id": "dialog/index"
  },
  {
    label: "Get Started",
    type: "category",
    collapsible: true,
    collapsed: false,
    description: "How to add this extension to your project",
    items: [
      "dialog/add-the-extension",
      "dialog/add-the-plugin"
    ],
    "link": {
      "slug": "/dialog/get-started",
      "type": "generated-index",
      "title": "Get Started"
    }
  },
  {
    "Usage": [
      "dialog/dialog-views-and-builders",
      "dialog/toast",
      "dialog/alerts",
      "dialog/text-view-alert",
      "dialog/action-sheet",
      "dialog/progress-dialog",
      "dialog/activity-dialog",
      "dialog/custom-picker",
      "dialog/date-time-dialog",
      "dialog/colour-picker"
    ]
  },
  {
    "Additional Features": [
      "dialog/air-fallback"
    ]
  },
  {
    "Help": [
      "dialog/migrating-to-androidx"
    ]
  },
  {
    "Other": [
      {
        "type": "doc",
        "id": "dialog/changelog"
      },
      {
        "type": "link",
        "label": "asdocs",
        "href": "https://docs.airnativeextensions.com/asdocs/dialog/"
      },
      {
        "type": "link",
        "label": "Contact Support",
        "href": "https://github.com/airnativeextensions/ANE-Dialog/issues/new"
      }
    ]
  }
];
