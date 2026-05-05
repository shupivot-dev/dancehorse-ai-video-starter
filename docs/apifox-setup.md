# Apifox Setup

DanceHorse uses Apifox as the default Try API surface.

## 1. Import OpenAPI

In Apifox:

1. Create a new project.
2. Choose Import.
3. Import `openapi/dancehorse-openapi.yaml`.
4. Keep the API paths relative, such as `/v1/videos/generations`.

## 2. Configure Environments

Create these environments:

```text
Production
Base URL: https://api.dancehorse.ai

Sandbox
Base URL: https://api-sandbox.dancehorse.ai
```

## 3. Configure Variables

Add:

```text
DANCEHORSE_API_KEY
WEBHOOK_URL
```

## 4. Configure Auth

Use Bearer Token:

```text
{{DANCEHORSE_API_KEY}}
```

This maps to:

```http
Authorization: Bearer dh_live_xxx
```

## 5. First Run Order

Use this order:

1. `GET /v1/models`
2. `POST /v1/videos/generations`
3. `GET /v1/videos/generations/{id}`

## 6. Recommended Public Docs Links

After publishing Apifox docs, add these links to the DanceHorse site:

- Open API docs
- Run Create Video
- Run Get Video Status
- Clone Apifox project

Do not make Playground the default CTA. The default CTA should be:

```text
Open in Apifox
```
