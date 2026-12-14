const fs = require("fs");
const path = require("path");

const sidebars = {
  someSidebar: [
    { type: "doc", id: "index" },
    // { type: "ref", id: "tutorials/index" },
    // { type: "ref", id: "faqs/index" },
    {
      type: "category",
      label: "Extensions",
      collapsed: false,
      items: [
        { type: "ref", id: "adverts/index" },
        { type: "ref", id: "agerange/index" },
        { type: "ref", id: "appgroupdefaults/index" },
        { type: "ref", id: "applesignin/index" },
        { type: "ref", id: "application/index" },
        { type: "ref", id: "applicationrater/index" },
        { type: "ref", id: "applifecycle/index" },
        { type: "ref", id: "appsettings/index" },
        { type: "ref", id: "audiorecorder/index" },

        { type: "ref", id: "battery/index" },
        { type: "ref", id: "beacon/index" },
        { type: "ref", id: "bluetooth/index" },
        { type: "ref", id: "bluetoothle/index" },
        { type: "ref", id: "branch/index" },
        { type: "ref", id: "bugsnag/index" },

        { type: "ref", id: "calendar/index" },
        { type: "ref", id: "camera/index" },
        { type: "ref", id: "camerarollextended/index" },
        { type: "ref", id: "cameraui/index" },
        { type: "ref", id: "cloudstorage/index" },
        { type: "ref", id: "compass/index" },
        { type: "ref", id: "contacts/index" },

        { type: "ref", id: "devicemotion/index" },
        { type: "ref", id: "dialog/index" },
        { type: "ref", id: "display/index" },
        { type: "ref", id: "dynamicicon/index" },

        { type: "ref", id: "exceptions/index" },
        { type: "ref", id: "expansionfiles/index" },

        { type: "ref", id: "facebookapi/index" },
        { type: "ref", id: "firebase/index" },
        { type: "ref", id: "flurry/index" },
        { type: "ref", id: "forcetouch/index" },

        { type: "ref", id: "gameanalytics/index" },
        { type: "ref", id: "gameservices/index" },
        { type: "ref", id: "googleanalytics/index" },
        { type: "ref", id: "googleidentity/index" },
        { type: "ref", id: "googletagmanager/index" },
        { type: "ref", id: "gyroscope/index" },

        { type: "ref", id: "idfa/index" },
        { type: "ref", id: "image/index" },
        { type: "ref", id: "inappbilling/index" },
        { type: "ref", id: "inappupdates/index" },
        { type: "ref", id: "ironsource/index" },

        { type: "ref", id: "jobscheduler/index" },

        { type: "ref", id: "localauth/index" },
        { type: "ref", id: "location/index" },

        { type: "ref", id: "mediaplayer/index" },
        { type: "ref", id: "memory/index" },

        { type: "ref", id: "nativemaps/index" },
        { type: "ref", id: "nativewebview/index" },
        { type: "ref", id: "networkinfo/index" },
        { type: "ref", id: "nfc/index" },
        { type: "ref", id: "notifications/index" },

        { type: "ref", id: "ocr/index" },

        { type: "ref", id: "packagemanager/index" },
        { type: "ref", id: "pdfreader/index" },
        { type: "ref", id: "permissions/index" },
        { type: "ref", id: "pushnotifications/index" },

        { type: "ref", id: "restartapp/index" },
        { type: "ref", id: "rootchecker/index" },

        { type: "ref", id: "scanner/index" },
        { type: "ref", id: "share/index" },
        { type: "ref", id: "systemgestures/index" },
        { type: "ref", id: "systeminfo/index" },

        { type: "ref", id: "unityads/index" },

        { type: "ref", id: "vibration/index" },
        { type: "ref", id: "volume/index" },

        { type: "ref", id: "webp/index" },
        { type: "ref", id: "windowsstore/index" },

        { type: "ref", id: "ziputils/index" },
      ],
    },
  ],

  faqs: [
    // { type: "ref", id: "index" },
    { type: "doc", id: "faqs/index" },
    "faqs/updates",
    "faqs/ld-unknown-option",
    "faqs/ld-warning",
    "faqs/ld-framework-not-found",
    "faqs/error-context-create",
    "faqs/error-404",
  ],

  tutorials: [
    // { type: "ref", id: "index" },
    { type: "doc", id: "tutorials/index" },
    {
      "Getting Started": [
        "tutorials/build-environment",
        "tutorials/getting-started",
        {
          IDE: [
            "tutorials/getting-started-intellij",
            "tutorials/getting-started-flashbuilder4.7",
            "tutorials/getting-started-flashbuilder4.5",
            "tutorials/getting-started-flashdevelop",
            "tutorials/getting-started-animate",
          ],
        },
      ],
    },
    {
      "CI & Automation": [
        "tutorials/generating-icons-using-github-actions",
      ],
    },
    {
      Debugging: [
        "tutorials/device-logs",
        "tutorials/android-device-debugging",
      ],
    },
    {
      "iOS Development": [
        "tutorials/ios-icons-assets-car",
        "tutorials/ios-launchscreens",
        "tutorials/ios-sdk-custom",
        "tutorials/ios-sdk-versions",
      ],
    },
    {
      "Android Development": [
        "tutorials/android-splash-screen",
        "tutorials/android-adaptive-icons",
        "tutorials/android-resources",
      ],
    },
    {
      "Windows Development": [
        "tutorials/windows-appx-packaging",
        "tutorials/windows-appx-packaging-method1",
        "tutorials/windows-appx-packaging-method2",
        "tutorials/windows-appx-packaging-method3",
      ],
    },
  ],
};

// Auto-load per-extension sidebars from docs/<extension>/sidebar.js (or sidebar.json)
const docsDir = path.join(__dirname, "docs");
if (fs.existsSync(docsDir)) {
  const entries = fs
    .readdirSync(docsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const extDir = path.join(docsDir, entry.name);
    const jsPath = path.join(extDir, "sidebar.js");
    const jsonPath = path.join(extDir, "sidebar.json");

    if (fs.existsSync(jsPath)) {
      delete require.cache[require.resolve(jsPath)];
      sidebars[entry.name] = require(jsPath);
    } else if (fs.existsSync(jsonPath)) {
      sidebars[entry.name] = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
    }
  }
}

module.exports = sidebars;
