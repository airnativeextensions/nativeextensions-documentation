module.exports = [
  {
    "type": "ref",
    "id": "index"
  },
  {
    "type": "doc",
    "id": "gameservices/index"
  },
  {
    "type": "category",
    "label": "Services",
    "collapsed": false,
    "items": [
      {
        "Apple Game Center": [
          "gameservices/service/gamecenter/setup",
          "gameservices/service/gamecenter/add-the-extension",
          "gameservices/service/gamecenter/troubleshooting"
        ]
      },
      {
        "Google Play Games": [
          "gameservices/service/playgames/setup",
          "gameservices/service/playgames/add-the-extension",
          "gameservices/service/playgames/troubleshooting"
        ]
      },
      {
        "Huawei Game Services": [
          "gameservices/service/huawei/setup",
          "gameservices/service/huawei/add-the-extension",
          "gameservices/service/huawei/troubleshooting"
        ]
      }
    ]
  },
  {
    "Usage": [
      "gameservices/initialise-the-service",
      "gameservices/sign-in",
      "gameservices/leaderboards",
      "gameservices/achievements",
      {
        "Saved Games": [
          "gameservices/saved-games",
          "gameservices/saved-games---conflicts"
        ]
      },
      {
        "Turn Based Multiplayer": [
          "gameservices/turn-based-multiplayer---key-concepts",
          "gameservices/turn-based-multiplayer---implementation-overview",
          "gameservices/turn-based-multiplayer---implementation",
          "gameservices/turn-based-multiplayer---invitations"
        ]
      },
      "gameservices/quests-and-events",
      "gameservices/screen-recording",
      {
        "User Interface": [
          "gameservices/user-interface",
          "gameservices/access-point"
        ]
      }
    ]
  },
  {
    "Help": [
      "gameservices/troubleshooting",
      "gameservices/migrating-to-v11.0",
      "gameservices/migrating-to-v10.0",
      "gameservices/migrating-to-androidx"
    ]
  },
  {
    "Other": [
      {
        "type": "doc",
        "id": "gameservices/changelog"
      },
      {
        "type": "link",
        "label": "asdocs",
        "href": "https://docs.airnativeextensions.com/asdocs/gameservices/"
      },
      {
        "type": "link",
        "label": "Contact Support",
        "href": "https://github.com/airnativeextensions/ANE-GameServices/issues/new"
      }
    ]
  }
];
