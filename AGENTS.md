# AGENTS.md — `clino-landing`

Este repositorio forma parte del ecosistema **Clino** (landing estática y `demo.html` personalizada en vivo en `https://clino-landing.vercel.app`, conectada a `https://clino-app-khaki.vercel.app`).

Antes de realizar cambios, leer la central multi-agente en el repo hermano:

1. `../clino-hq/AGENTS.md`
2. `../clino-hq/PROJECT_STATE.md`
3. `../clino-hq/DECISIONS.md`
4. `../clino-hq/BACKLOG.json`
5. `../clino-hq/AGENT_LOG.md`

## Flujo multi-agente obligatorio

```bash
# Tomar tarea antes de editar
python3 ../clino-hq/scripts/claim_task.py CLN-XXX --owner <tu-agente> --status in_progress

# Al cerrar, actualizar backlog y dejar log para el siguiente agente
python3 ../clino-hq/scripts/claim_task.py CLN-XXX --owner <tu-agente> --status done --notes "Resumen"
python3 ../clino-hq/scripts/log_agent.py --agent <tu-agente> --role Web --repo clino-landing --commit <hash> --tasks CLN-XXX --summary "..." --verification "..." --next "..."
```
