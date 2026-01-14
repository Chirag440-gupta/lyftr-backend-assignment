# Lyftr AI – Webhook Backend Assignment

A production-grade, containerized webhook API built with **Node.js**, **Express**, and **SQLite**, following real-world backend engineering practices.

---

##  Features

- Secure webhook ingestion with **HMAC-SHA256 verification**
- **Idempotent** message storage using SQLite
- Message querying with **pagination & filters**
- Aggregated **stats API**
- **Prometheus-style metrics**
- **Health probes** (live & ready)
- **Structured JSON logging**
- Fully **Dockerized** with persistent volume
- 100% **12-factor app** (env-based config)

---

##  Tech Stack

- **Language:** Node.js (JavaScript)
- **Framework:** Express.js
- **Database:** SQLite
- **Containerization:** Docker, Docker Compose
- **Logging:** Structured JSON logs
- **Metrics:** Prometheus text format

---

##  Project Structure


src/
├── app.js
├── server.js
├── config/
│ └── env.js
├── db/
│ └── index.js
├── controllers/
├── routes/
├── middlewares/
├── utils/


Each layer has a **single responsibility**:
- routes → HTTP wiring
- controllers → business logic
- middlewares → cross-cutting concerns
- utils → pure helpers

---

##  Webhook Security (HMAC)

### Flow
1. Raw request body is captured
2. HMAC-SHA256 is computed using `WEBHOOK_SECRET`
3. Signature is compared using `timingSafeEqual`
4. Invalid or missing signature → `401 Unauthorized`
5. Valid signature → request processed

### Why raw body?
JSON parsing mutates data.  
HMAC must be computed on **exact bytes received**.

---

##  Idempotency Strategy

- `message_id` is the **PRIMARY KEY** in SQLite
- Duplicate webhook requests cause a constraint error
- Constraint error is **gracefully ignored**
- API still returns `200 { "status": "ok" }`

This ensures:
- No duplicate data
- Safe retries from webhook provider

---

##  API Endpoints

### Webhook
POST /webhook  
Accepts signed webhook payload and stores message idempotently.

---

### Messages
GET /messages  

Query params:
- limit
- offset
- from
- since
- q

---

### Stats
GET /stats  
Returns aggregated message statistics.

---

### Health
GET /health/live  
GET /health/ready  

---

### Metrics
GET /metrics  
Prometheus-style metrics endpoint.


##  Environment Variables

| Variable | Description |
|--------|------------|
| PORT | Server port |
| NODE_ENV | Environment |
| WEBHOOK_SECRET | HMAC secret |
| SQLITE_DB_PATH | SQLite DB path |


##  Running Locally

```bash
npm install
npm run server


##  Running with Docker

Running with Docker


