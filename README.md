# LuxEstate frontend

React and Vite frontend for the FastAPI real estate API in `../6weeks_Sujal_Python_backend`.

## Run locally

Start MongoDB and the backend first, following its README. Then run:

```sh
npm install
npm run dev
```

Open `http://127.0.0.1:5173/`. The frontend calls `http://localhost:5001/api` by default. Set `VITE_API_URL` to use another API origin.

Run `npm run build` and `npm run lint` to check the frontend.
