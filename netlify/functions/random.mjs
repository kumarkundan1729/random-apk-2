export default async function handler() {
  const apkLinks = [
    "https://github.com/kumarkundan1729/motors/releases/download/v1/E-Challan.apk",
    "https://github.com/kumarkundan1729/motors/releases/download/v1/Challan-Gov.apk",
    "https://github.com/kumarkundan1729/motors/releases/download/v1/Challan.Info.apk"
  ];

  const randomIndex = Math.floor(Math.random() * apkLinks.length);
  const selectedAPK = apkLinks[randomIndex];

  return new Response(null, {
    status: 302,
    headers: {
      "Location": selectedAPK,
      "Cache-Control": "no-store"
    }
  });
}
