# event-log

A production-grade event ingestion service for immutable, deduplicated event logging.

## ✨ Features
- **Idempotent ingestion** (`event_id` deduplication)
- **Real-time metrics** (`/metrics` endpoint)
- **GDPR-compliant retention** (90-day cleanup job)
- **Structured logging** (Pino with trace IDs)
- **Health checks** (`/health` endpoint)

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- PostgreSQL ≥ 12

### Setup
```bash
# 1. Clone
git clone https://github.com/IslemEdu/event-log.git
cd event-log

# 2. Install
npm install

# 3. Configure DB
createdb event_log
psql event_log < schema.sql

# 4. Start
npm start