# Vercel Deployment

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Click **Deploy**.

## Notes

- Frontend and API are served from the same domain, so CORS is not needed.
- API routes are Vercel serverless functions under `/api`.
- Debug logs are included in `api/signal.js` and `api/ack.js`.
