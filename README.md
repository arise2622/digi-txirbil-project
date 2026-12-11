# TXIRBIL Planta 4.0

> Plataforma web de gestión de planta para **TXIRBIL Mecanizados S.L.** (empresa ficticia)
> Proyecto de **Digitalización aplicada a los sectores productivos** · 2ª evaluación

| | |
|---|---|
| **Autor/a** | _Nombre y apellidos_ |
| **Web publicada** | _https://....vercel.app_ |
| **Usuarios de prueba** | _Ver la entrega en el aula virtual (nunca pongas contraseñas aquí)_ |

---

## 1. Qué es
**TXIRBIL Planta 4.0** es una plataforma web para digitalizar la gestión de una
empresa de mecanizado industrial. Su propósito es reunir en una sola aplicación
la información de producción: órdenes de fabricación, partes e incidencias,
calidad y indicadores de planta. La zona privada está pensada para dirección,
calidad y operarios, mientras que el asistente IA permitirá consultar los datos
de la planta en lenguaje natural.

El repositorio utiliza **Next.js 16 con App Router**, **React 19 y TypeScript**.
La interfaz se construye con **Tailwind CSS**, componentes **shadcn/ui** y
**Lucide React**; la autenticación y los datos se gestionan con **Supabase**;
los gráficos se preparan con **Recharts**; y la integración de IA usa el
**Vercel AI SDK** con Google Gemini. El proyecto se despliega en **Vercel**.

## 2. Funcionalidades
_Marca lo que está terminado y añade capturas en `docs/capturas/`._

- [ ] Portada e identidad visual
- [ ] Inicio de sesión y roles (dirección, calidad, operario, cliente)
- [ ] Consulta de órdenes de fabricación
- [ ] Formulario de parte de producción e incidencias
- [ ] Panel de control con KPI (OEE, rechazo, OTD, no calidad)
- [ ] Clasificador de incidencias con IA
- [ ] Asistente «Pregunta a la planta»
- [ ] Aviso legal, privacidad y cookies

## 3. Arquitectura
El navegador accede a una aplicación Next.js con App Router. Las páginas públicas
se sirven desde `/`, mientras que las rutas `/protected` forman la zona privada.
El proxy de Next.js revisa la sesión con Supabase antes de permitir el acceso.
Los componentes de servidor consultan la base de datos con el cliente SSR de
Supabase, y los componentes de cliente usan el cliente de navegador.

```mermaid
flowchart TD
    Usuario[Usuario en el navegador]

    subgraph NextJS[Next.js App Router en Vercel]
        Publica[Zona pública<br/>Portada y páginas legales]
        Privada[Zona /protected<br/>Panel, órdenes, planta, calidad]
        AuthUI[Inicio de sesión y registro]
        AsistenteUI[Vista del Asistente IA]
        Proxy[proxy.ts<br/>Control de sesión]
        ApiIA[API IA de servidor<br/>Próxima implementación]
    end

    subgraph Supabase[Supabase]
        Auth[Autenticación]
        BD[(Base de datos<br/>Órdenes, partes, calidad...)]
    end

    Gemini[Google Gemini<br/>Modelo IA]

    Usuario --> Publica
    Usuario --> AuthUI
    Usuario --> Privada
    Usuario --> AsistenteUI

    AuthUI --> Proxy
    Privada --> Proxy
    Proxy --> Auth
    Auth --> Proxy

    Privada --> BD
    AsistenteUI --> ApiIA
    ApiIA --> Gemini
    ApiIA --> BD

    classDef next fill:#0f172a,stroke:#38bdf8,color:#fff
    classDef supabase fill:#052e16,stroke:#22c55e,color:#fff
    classDef ai fill:#3b0764,stroke:#a855f7,color:#fff
    class Publica,Privada,AuthUI,AsistenteUI,Proxy,ApiIA next
    class Auth,BD supabase
    class Gemini ai
```

Las claves públicas de Supabase (`NEXT_PUBLIC_SUPABASE_URL` y
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) están en las variables de entorno.
La clave de Google Gemini (`GOOGLE_GENERATIVE_AI_API_KEY`) debe permanecer
exclusivamente en el servidor, dentro de las variables de entorno de Vercel o
`.env.local`, y nunca debe llevar el prefijo `NEXT_PUBLIC_`.

## 4. Datos y analítica
_Tablas usadas, KPI calculados y las 3 conclusiones de negocio más importantes que has descubierto._

## 5. Seguridad
_Roles, políticas RLS, gestión de secretos y resumen de la auditoría (enlace a `docs/checklist-seguridad.md`)._

## 6. Inteligencia artificial
_Qué hace la IA, qué modelo se usa, qué datos se le envían y cuáles no, el system prompt, la precisión medida y la clasificación de riesgo según el AI Act._

## 7. Proceso
- Diario de prompts: [`docs/diario-de-prompts.md`](docs/diario-de-prompts.md)
- Fichas de sprint: [`docs/sprints/`](docs/sprints/)

## 8. Tecnologías
Next.js · TypeScript · Tailwind CSS · shadcn/ui · Supabase · Vercel · Recharts · Vercel AI SDK · Google Gemini · GitHub Copilot

---
<sub>Plantilla basada en el *Next.js + Supabase Starter* (MIT). Para la puesta en marcha, consulta [`docs/00-guia-de-arranque.md`](docs/00-guia-de-arranque.md).</sub>
