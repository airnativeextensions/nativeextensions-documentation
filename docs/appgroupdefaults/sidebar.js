module.exports = [
  {
    "type": "ref",
    "id": "index"
  },
  {
    "type": "doc",
    "id": "appgroupdefaults/index"
  },
  {
    label: "Get Started",
    type: "category",
    collapsible: true,
    collapsed: false,
    description: "How to add this extension to your project",
    items: [
      {
        "type": "category",
        "label": "Setup",
        "collapsed": false,
        "items": [
          "appgroupdefaults/ios",
          "appgroupdefaults/android"
        ]
      },
      "appgroupdefaults/add-the-extension",
      "appgroupdefaults/add-the-plugin"
    ],
    "link": {
      "slug": "/appgroupdefaults/get-started",
      "type": "generated-index",
      "title": "Get Started"
    }
  },
  {
    "Usage": [
      "appgroupdefaults/usage",
      "appgroupdefaults/migrating-to-v4.3"
    ]
  },
  {
    "Other": [
      {
        "type": "doc",
        "id": "appgroupdefaults/changelog"
      },
      {
        "type": "link",
        "label": "asdocs",
        "href": "https://docs.airnativeextensions.com/asdocs/appgroupdefaults/"
      },
      {
        "type": "link",
        "label": "Contact Support",
        "href": "https://github.com/airnativeextensions/ANE-AppGroupDefaults/issues/new"
      }
    ]
  }
];
