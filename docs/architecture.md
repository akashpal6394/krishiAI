# Architecture

KrishiAI is split into three independently deployable layers.

## Backend API

Spring Boot owns user-facing workflows and persistent state:

- Farmer profile and farm metadata
- Conversation history
- Forecast records
- Alert eligibility
- Authentication and notification integrations
- Scheduling ingestion jobs

The backend calls the ML service over HTTP for latency-sensitive inference. Batch pipelines can later move to Kafka events without changing the public API shape.

## ML Service

FastAPI owns model inference and data science workflows:

- Multilingual advisory generation
- Commodity price forecasting
- Yield prediction
- Disease detection
- Speech transcription
- Translation

The current implementation returns deterministic placeholder outputs to keep local development fast. Real models should be introduced behind the same service interfaces.

## Web App

The web app is a PWA-oriented interface for demos and field testing. It is not meant to replace WhatsApp delivery; it gives the project a visual surface for farmer profiles, market intelligence, and advisory conversations.

## Initial Data Flow

```mermaid
flowchart LR
    Farmer["Farmer PWA / WhatsApp"] --> Backend["Spring Boot API"]
    Backend --> Database["PostgreSQL"]
    Backend --> ML["FastAPI ML Service"]
    ML --> Backend
    Backend --> Alerts["Push / WhatsApp Alerts"]
```

