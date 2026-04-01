export default function handler(req, res) {
  global.currentStatus = global.currentStatus || "ERROR";

  console.log("[signal] currentStatus =", global.currentStatus);
  res.status(200).json({ status: global.currentStatus });
}
