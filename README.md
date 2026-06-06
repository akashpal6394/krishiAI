# KrishiAI

Multilingual agri intelligence platform with crop advisory, disease triage, yield estimation, and market price forecasting.

This repository is a starter monorepo with three services:

- `backend/` - Spring Boot API for farmer profiles, conversations, forecasts, alerts, and ML service orchestration.
- `ml-service/` - FastAPI service for advisory, market forecast, yield prediction, transcription, and disease detection stubs.
- `web/` - Lightweight PWA-style farmer dashboard prototype.

## Quick Start

### Prerequisites

- Java 21
- Maven 3.9+
- Python 3.11+
- Node.js 20+
- Docker Desktop, optional but recommended for PostgreSQL

### Run with Docker dependencies

```bash
docker compose up -d postgres
```

### Backend

```bash
cd backend
mvn spring-boot:run
```

The backend starts at `http://localhost:8080`.

### ML Service

```bash
cd ml-service
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

The ML service starts at `http://localhost:8000`.

### Web App

```bash
cd web
npm install
npm run dev
```

The web app starts at `http://localhost:5173`.

## API Surface

Backend:

- `GET /api/health`
- `POST /api/farmers`
- `GET /api/farmers/{id}`
- `POST /api/advisory/chat`
- `POST /api/market/forecast`
- `POST /api/yield/predict`

ML service:

- `GET /health`
- `POST /chat`
- `POST /market-price`
- `POST /yield`
- `POST /transcribe`
- `POST /disease`

## Development Notes

The first implementation uses deterministic heuristics for ML responses so the platform is runnable without model downloads, API keys, or paid services. The contracts are shaped so real integrations can replace these stubs incrementally:

- AGMARKNET ingestion and NeuralProphet forecasting
- ICRISAT and weather features for XGBoost yield prediction
- IndicWhisper/Bhashini transcription
- IndicTrans2 translation
- RAG over ICAR/KVK documents
- PlantVillage/EfficientNet disease classifier

