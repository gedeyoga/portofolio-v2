# Architecture Decision Records

Catatan keputusan yang sulit dibalik. Format: konteks → keputusan → konsekuensi → alternatif.

| ID | Judul | Status |
| --- | --- | --- |
| [0001](./0001-api-first-content-layer.md) | API-first content layer with a mock source | Accepted |
| [0002](./0002-webfont-substitution.md) | Open-licensed fonts (TeX Gyre Pagella, Inconsolata, Inter) | Accepted |
| [0003](./0003-route-model.md) | Route model: anchor sections + detail routes | Accepted |
| [0004](./0004-contact-form-stub.md) | Contact page with a UI-only form (stub) | Accepted |
| [0005](./0005-deploy-vps.md) | Deploy on a self-managed VPS (Docker + Caddy) | Accepted |

## Kapan menulis ADR

Tulis ADR bila keputusan:

- mempengaruhi lebih dari satu modul,
- sulit dibalik (kontrak data, font, routing, deploy),
- pernah diperdebatkan dan alasannya perlu diingat.

Jangan menulis ADR untuk rename komponen atau perubahan styling kecil.

## Template

```md
# ADR-000X — Judul

- **Status:** Proposed | Accepted | Superseded by ADR-000Y
- **Date:** YYYY-MM-DD
- **Deciders:** ...
- **Related:** ...

## Context
## Decision
## Consequences
## Alternatives considered
## Follow-up
```
