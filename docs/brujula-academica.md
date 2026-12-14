# Horarios FILOSOFIA 2027-A · comentarios y horarios
La oferta conserva los 180 NRC de los tres PDF del Departamento. Las conexiones son afinidades, no una secuencia. El horario se guarda exclusivamente en localStorage (solo NRC); no existe tabla ni API de horarios.

## Infraestructura compartida autorizada (14 diciembre 2026)
- Proyecto Supabase existente InvestigacionFilosofica; no se crea un proyecto nuevo ni se cambia el plan. Los proyectos y las cuotas se comparten; el aislamiento se establece mediante tablas, esquema y permisos, no mediante infraestructura física independiente.
- Migración aplicada `horarios_filosofia_2027a_comments_isolated`. El SQL exacto está en `supabase/brujula/01_comments_reviewed_setup.sql`; no volver a aplicarlo en este proyecto.
- Objetos exclusivos: `brujula_private.course_keys` (109 claves, sin permisos públicos ni políticas de lectura) y `public.brujula_comments_2027a`. Se conservan sin cambios los objetos y funciones de analítica anteriores del proyecto. Existen RPC preexistentes para analítica anónima; compartir un proyecto no otorga aislamiento de cuotas.
- Pruebas SQL transaccionales con rol anon: envío pendiente, invisibilidad hasta aprobación, rechazo de autoaprobación, UPDATE, DELETE, identificador inexistente y aceptación falsa; visibilidad al aprobar. Prueba de límite por nombre también exitosa. Rollback: cero comentarios persistentes de prueba. Advisor de seguridad: INFO intencional RLS sin política para el catálogo privado; ningún WARN/ERROR devuelto. No es una auditoría general de todo el proyecto.
- Configuración de navegador: clave publicable (no secreta, no service_role), URL compartida; el build de Pages activa `VITE_BRUJULA_COMMENTS_LIVE`, con variables de GitHub Actions opcionales para sustituir URL y clave. Build de PR sin conexión por defecto. La lectura HTTPS queda por validar; prueba de solo lectura añadida al deploy, sin escrituras reales. Los futuros ciclos podrán reutilizar el proyecto con un catálogo y tabla por ciclo, sin mezclar opiniones.
- Moderación: comentarios pendientes no son públicos, únicamente aprobados. Sin cuentas, nombre o seudónimo no verificado; no se solicita correo ni código de alumno. Límites de abuso por nombre, minuto global y cola; no equivalen a CAPTCHA o protección antibots completa. Las reglas se muestran al redactar. No es chat de publicación instantánea.

## Moderación desde SQL Editor (administrador)
```sql
select id,course_id,display_name,body,recommendation,created_at
from public.brujula_comments_2027a where status='pending' order by created_at;
-- Revisar cada comentario; reemplazar únicamente el UUID revisado.
update public.brujula_comments_2027a set status='approved'
where id='<UUID revisado>' and status='pending';
-- Alternativamente, rechazar con status='rejected'.
```

## Independencia
Nombre visible Horarios FILOSOFIA 2027-A, título de pestaña y favicon propios, sin enlace a Inicio ni campanita en la ruta. Entrada pública independiente `brujula.html`: no monta App ni notificaciones, no registra el service worker ni carga metadatos de la página personal. El hash antiguo sigue siendo compatible. La ruta conserva el alojamiento GitHub Pages existente; separar dominio/repositorio es otra operación. No es una página oficial ni registra/reserva materias.
