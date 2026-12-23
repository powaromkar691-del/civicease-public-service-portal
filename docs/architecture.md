# Architecture notes

CivicEase is currently a static React client. Browser state is ephemeral; no personal data is transmitted to an application backend. Netlify serves the compiled assets. Express is included as an optional Node static server.

## Trust boundaries
- Browser UI: user-controlled input and transient demo state.
- Static host: delivers build assets; no authenticated data service.
- Department integrations: future scope only; shown as dashed conceptual flows in the DFDs.

The README contains the DFD context and level-1 diagrams, UML use-case view, application tracking sequence, grievance activity flow and conceptual application state machine.
