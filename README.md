# Vulnerable Demo App

This project intentionally contains security vulnerabilities for testing and training.

## Run

1. Install dependencies:

   npm install

2. Start the app:

   npm start

3. Server URL:

   http://localhost:3000

## Vulnerable Endpoints

- `GET /search?q=...`
- `POST /run` with JSON body `{ "cmd": "..." }`
- `GET /file?name=...`
- `GET /redirect?next=...`

## Threat Report

Semgrep-style JSON report is available at `threat-report.semgrep.json`.