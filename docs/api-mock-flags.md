# Feature Flags para Mocks de API

Esta guía explica cómo alternar cada endpoint entre una respuesta mock y una llamada real al backend.

## Objetivo

El sistema permite seguir trabajando y probando flujos del frontend aunque el backend no esté disponible. Cada endpoint tiene su propio flag, por lo que puedes simular solo una parte del API y dejar el resto consumiendo el servicio real.

## Archivos Principales

- `src/app/shared/constants/navigation/api-mock-flags.constant.ts`: define qué endpoints usan mock o API real.
- `src/app/shared/mocks/invitation.mock.ts`: contiene las respuestas mock tipadas.
- `src/app/shared/mocks/invitation-mock-api.service.ts`: simula el API con estado en memoria.
- `src/app/shared/services/routed-invitation-api.service.ts`: decide si usa el mock o llama al backend.
- `src/app/shared/services/http-invitation-api.service.ts`: llama al backend real.
- `src/app/shared/constants/navigation/api-routes.constant.ts`: mantiene las rutas reales centralizadas.

## Cómo Activar o Desactivar Mocks

Edita `src/app/shared/constants/navigation/api-mock-flags.constant.ts`:

```typescript
export const API_MOCK_FLAGS = {
  invitation: {
    getInfo: false,
    accept: false,
    decline: false,
  },
} as const;
```

El significado de cada valor es:

- `true`: usa la respuesta mock definida en `src/app/shared/mocks/invitation.mock.ts`.
- `false`: consume el endpoint real usando `HttpClient`.

## Endpoints Disponibles

| Flag | Endpoint Real | Método | Mock |
| --- | --- | --- | --- |
| `invitation.getInfo` | `/v1/invitation/info/:invitation_token` | `GET` | `INVITATION_MOCKS.getInfo` |
| `invitation.accept` | `/v1/invitation/accept/:invitation_token` | `POST` | `INVITATION_MOCKS.accept` |
| `invitation.decline` | `/v1/invitation/decline/:invitation_token` | `GET` | `INVITATION_MOCKS.decline` |

## Ejemplos de Uso

### Trabajar completamente con mocks

```typescript
export const API_MOCK_FLAGS = {
  invitation: {
    getInfo: true,
    accept: true,
    decline: true,
  },
} as const;
```

### Probar solo el endpoint real de aceptación

```typescript
export const API_MOCK_FLAGS = {
  invitation: {
    getInfo: true,
    accept: false,
    decline: true,
  },
} as const;
```

### Probar todo contra el backend real

```typescript
export const API_MOCK_FLAGS = {
  invitation: {
    getInfo: false,
    accept: false,
    decline: false,
  },
} as const;
```

## Cómo Cambiar las Respuestas Mock

Las respuestas están en `src/app/shared/mocks/invitation.mock.ts` y usan las interfaces de `src/app/shared/interfaces/invitation.interface.ts`.

Ahí puedes cambiar el nombre, los cupos o los invitados. El `status` no: `createInitialState`, en `invitation-mock-api.service.ts`, siempre arranca en `PENDING`. Para simular una invitación ya aceptada, cambia ese valor:

```typescript
status: 'ACCEPTED',
```

Mantén la forma de los datos igual a la del backend para que los componentes se comporten como si estuvieran consumiendo el API real.

## Consideraciones

- Los mocks actuales simulan una API con estado en memoria durante la sesión: aceptar o rechazar actualiza el resultado posterior de `getInfo` para el mismo token.
- Al recargar la página se reinicia el estado mock; no persiste en `localStorage`.

## Verificación

Después de cambiar flags, mocks o el servicio, ejecuta:

```bash
npm test -- --watch=false
```

Las pruebas de `src/app/shared/services/routed-invitation-api.service.spec.ts` validan que cada endpoint pueda alternar entre mock y llamada real.
