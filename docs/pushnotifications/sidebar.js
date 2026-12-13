module.exports = [
  {
    "type": "ref",
    "id": "index"
  },
  {
    "type": "doc",
    "id": "pushnotifications/index"
  },
  "pushnotifications/add-the-extension",
  {
    "Notification services": [
      {
        "Apple Push Notification Service": [
          "pushnotifications/apple/add-the-extension",
          "pushnotifications/apple/apple-push-notification-service",
          "pushnotifications/apple/packaging-macos"
        ]
      },
      {
        "Firebase Messaging": [
          "pushnotifications/firebase/add-the-extension",
          "pushnotifications/firebase/firebase-cloud-messaging",
          "pushnotifications/migrating-to-v10.1"
        ]
      },
      {
        "One Signal": [
          "pushnotifications/onesignal/add-the-extension",
          "pushnotifications/onesignal/onesignal",
          "pushnotifications/onesignal/huawei",
          "pushnotifications/migrating-to-v11.2",
          "pushnotifications/migrating-to-v10.2"
        ]
      },
      {
        "Windows": [
          "pushnotifications/windows/add-the-extension",
          "pushnotifications/windows/windows-notification-service"
        ]
      },
      "pushnotifications/azure/azure-notifications",
      "pushnotifications/pushy/pushy",
      {
        "Amazon Device Messaging": [
          "pushnotifications/amazon/add-the-extension",
          "pushnotifications/amazon/amazon-device-messaging",
          "pushnotifications/amazon/amazon-message"
        ]
      }
    ]
  },
  {
    "Setup, authorisation, and registration": [
      "pushnotifications/setup-your-service",
      {
        "Service Type Details": [
          "pushnotifications/azure/setup-your-service",
          "pushnotifications/onesignal/setup-your-service"
        ]
      },
      "pushnotifications/request-authorisation",
      "pushnotifications/register-for-notifications",
      "pushnotifications/topics",
      "pushnotifications/tags",
      "pushnotifications/user-consent",
      "pushnotifications/inapp-messaging"
    ]
  },
  {
    "Notifications": [
      "pushnotifications/receiving-notifications",
      "pushnotifications/icons",
      "pushnotifications/handling-startup-notifications",
      "pushnotifications/notification-scenarios",
      "pushnotifications/sounds"
    ]
  },
  {
    "Other features": [
      "pushnotifications/set-badge-number"
    ]
  },
  {
    "Payloads": [
      "pushnotifications/apple/ios-apns-payload",
      "pushnotifications/firebase/fcm-gcm-payload",
      "pushnotifications/windows/windows-wns-payload",
      "pushnotifications/pushy/pushy-payload"
    ]
  },
  {
    "Sending Messages": [
      "pushnotifications/apple/ios-apns-message",
      "pushnotifications/firebase/firebase-cloud-message",
      "pushnotifications/windows/windows-wns-message",
      "pushnotifications/pushy/pushy-message"
    ]
  },
  {
    "Troubleshooting": [
      "pushnotifications/migrating-to-v16.0",
      "pushnotifications/migrating-to-v13.0",
      "pushnotifications/migrating-to-v11.3",
      "pushnotifications/migrating-to-v11.2",
      "pushnotifications/migrating-to-v10.2",
      "pushnotifications/migrating-to-v10.1",
      "pushnotifications/migrating-to-androidx"
    ]
  },
  {
    "Other": [
      {
        "type": "doc",
        "id": "pushnotifications/changelog"
      },
      {
        "type": "link",
        "label": "asdocs",
        "href": "https://docs.airnativeextensions.com/asdocs/pushnotifications/"
      },
      {
        "type": "link",
        "label": "Contact Support",
        "href": "https://github.com/airnativeextensions/ANE-PushNotifications/issues/new"
      }
    ]
  }
];
