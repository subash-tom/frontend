# PulseWorks Frontend

## Run the frontend

Set `VITE_API_URL` to the backend API URL. For local development, create `.env`
from `.env.example`; the default URL is `http://localhost:20000/api/v1`.

```sh
npm install
npm run dev
```

For a Vercel deployment, set `VITE_API_URL` in the project environment variables
to `https://<backend-domain>/api/v1`, then redeploy. The frontend uses
credentialed requests for the backend's HTTP-only authentication cookie, so
configure the backend's `FRONTEND_URL` to the deployed frontend origin.
