# Turia Assignment Backend

## Setup

1. Copy `.env.example` to `.env` and fill values.
2. Install deps: `npm install`
3. Start server in dev: `npm run dev`
4. Production start: `npm start`

## Endpoints

- POST `/api/clients` - create client
- GET `/api/clients/:id` - get client by id
- PUT `/api/clients/:id` - update client
- DELETE `/api/clients/:id` - delete client
- POST `/api/gst/verify` - body `{ gstin }` - verify via MasterGST

## Tests
