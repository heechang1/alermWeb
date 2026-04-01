export default function handler(req, res) {
  global.currentStatus = global.currentStatus || "ERROR";

  if (req.method === "POST") {
    global.currentStatus = "OK";
    console.log("[ack] status reset to OK");
    res.status(200).json({ success: true });
    return;
  }

  res.status(405).json({ message: "Method Not Allowed" });
}
