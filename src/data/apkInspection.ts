/**
 * Facts read directly from the APK file served at `APK_CONFIG.url`
 * (public/downloads/winrummy_8JT9D83WCC3.apk), using the file's binary
 * AndroidManifest.xml and META-INF/CERT.RSA. Re-run the inspection and update
 * every value here whenever the hosted file is replaced.
 */
export const APK_INSPECTION = {
  inspectedAt: "2026-10-01",
  fileName: "winrummy_8JT9D83WCC3.apk",
  fileSizeBytes: 38_660_205,
  fileSizeLabel: "38.7 MB",
  sha256: "2cd20a31d4088b2bbeac2e1834118b4e44c0c8cb014f1743ee0eb1d40552eb5d",
  packageId: "com.winrmy.joy.games",
  versionName: "1.0.1",
  versionCode: 101,
  minAndroid: "Android 5.0 (API 21)",
  targetAndroid: "Android 15 (API 35)",
  signer: {
    subject: "CN=lamislot, OU=lamislot, O=lamislot",
    selfSigned: true,
    validFrom: "2020-04-27",
    validUntil: "2045-04-21",
    sha256Fingerprint:
      "5C:BB:22:5F:FF:2A:B9:DB:2C:E0:18:BC:BA:DB:D3:78:15:1F:7E:D8:FC:BD:3E:C9:DB:EA:E6:CC:1C:A8:EE:EA",
  },
  permissions: [
    { name: "android.permission.INTERNET", purpose: "Network access" },
    { name: "android.permission.ACCESS_NETWORK_STATE", purpose: "Check connectivity" },
    { name: "android.permission.VIBRATE", purpose: "Vibration feedback" },
    {
      name: "android.permission.WAKE_LOCK",
      purpose: "Keep the device awake during tasks",
    },
    { name: "android.permission.POST_NOTIFICATIONS", purpose: "Show notifications" },
    {
      name: "com.google.android.c2dm.permission.RECEIVE",
      purpose: "Receive push messages (Firebase Cloud Messaging)",
    },
    {
      name: "com.google.android.providers.gsf.permission.READ_GSERVICES",
      purpose: "Read Google Services configuration",
    },
    {
      name: "com.google.android.gms.permission.AD_ID",
      purpose: "Read the advertising ID",
    },
    {
      name: "com.google.android.finsky.permission.BIND_GET_INSTALL_REFERRER_SERVICE",
      purpose: "Read the install referrer",
    },
  ],
} as const;
