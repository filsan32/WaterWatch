import axios from "axios";

let cachedUrl = null;

export const getPublicUrl = async () => {
  try {
    // If already cached, reuse it
    if (cachedUrl) return cachedUrl;

    const res = await axios.get("http://127.0.0.1:4040/api/tunnels");

    const tunnels = res.data.tunnels;

    const httpsTunnel = tunnels.find(
      (t) => t.proto === "https"
    );

    if (!httpsTunnel) {
      console.warn("⚠️ No ngrok tunnel found");
      return process.env.BASE_URL;
    }

    cachedUrl = httpsTunnel.public_url;

    console.log("🌐 Auto-detected ngrok URL:", cachedUrl);

    return cachedUrl;
  } catch (err) {
    console.warn("⚠️ Ngrok detection failed, using BASE_URL");
    return process.env.BASE_URL;
  }
};