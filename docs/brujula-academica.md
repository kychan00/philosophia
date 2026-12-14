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

## Revisión Carbon táctil · 14 diciembre 2026
- Tarjetas con dos accesos explícitos: Grupos y Opiniones (teal). Iconografía SVG local de inspiración Carbon, sin dependencia adicional; horario púrpura, acciones de búsqueda azules, recomendaciones verdes/grises/rojas.
- Lista por defecto también en escritorio; modo compacto hasta 1194 CSS px o puntero grueso; mapa opcional en todos los dispositivos. Tarjetas en una o varias columnas según espacio, inspector modal en compacto.
- Buscador y botón Filtros con contador; accesos rápidos horizontales para pares de días y viernes/19h, chips removibles. Los pares exigen ambos días (65 grupos L/Mi, 80 Ma/J; los tres restantes de los PDF entre semana se localizan por día individual). Búsqueda por términos combinables. Panel de filtros con borrador y aplicar, intervalo completo, turno por inicio, área, docente, créditos, selección/compatibilidad local y opiniones/orden si existe recuento. Los criterios se aplican conjuntamente al mismo NRC; un grupo de la misma clave se considera sustitución al evaluar empalmes. Se conserva selección local y claves de persistencia.
- Recuentos de opiniones aprobadas mediante lectura paginada y acotada de course_id/recommendation (sin cuerpos), bajo RLS existente, hasta 5000 filas; si el límite se alcanza o falla la consulta, no se muestran ceros falsos ni se habilitan filtros comunitarios. No se añaden permisos, tablas ni escrituras; no se envía el horario. Resumen de hasta 100 mensajes recientes si no existe recuento completo.
- QA: pruebas unitarias de filtros y recuentos, smoke Chromium móvil/tablet/escritorio con apertura directa de opiniones y filtros, sin escrituras a Supabase. No se afirma resultado hasta CI.

## Corrección de identidad por grupo (NRC)
- Las 180 tarjetas de lista y los nodos de mapa representan NRC individuales; los 109 títulos se conservan como clasificación curricular. Búsqueda por nombre muestra todos los grupos y docentes, búsqueda por docente/NRC y todos los filtros actúan sobre el grupo. Ficha y opiniones muestran el docente y horario del NRC seleccionado.
- Liberalismo: 55176 Gustavo López Palomino, viernes 07:00–09:50; 55177 Aldo Carbajal Rodríguez, lunes/miércoles 11:30–12:55. No se comparten opiniones, contadores ni recomendaciones.
- Migración aditiva aplicada `horarios_2027a_group_comments_by_nrc` (SQL en `supabase/brujula/03_group_comments_by_nrc.sql`). Nuevos objetos: `brujula_private.group_keys_2027a` (180 NRC oficiales) y `public.brujula_group_comments_2027a`. Conserva RLS y permisos de columna, moderación previa y límites. Los nuevos recuentos consultan nrc/recommendation. No se modifican ni eliminan objetos anteriores; al comprobar la tabla antigua estaba vacía. No se reasignan ni duplican opiniones de materia. Si llegan opiniones desde clientes antiguos antes del cambio de versión, quedan en la tabla anterior para revisión manual, sin atribuirlas automáticamente a ningún grupo.
- Prueba transaccional SQL exitosa: dos comentarios de Liberalismo con recomendaciones distintas, invisibilidad pendiente, lectura separada tras aprobar, rechazo de NRC inexistente, autoaprobación, actualización, eliminación y falta de consentimiento. Rollback: 0 comentarios de prueba en ambas tablas. Advisor: dos INFO por catálogos privados sin políticas, ningún WARN/ERROR. El nuevo endpoint HTTPS se valida durante deploy.
- Moderación vigente tras publicar esta revisión: consultar pendientes de `public.brujula_group_comments_2027a` con nrc, id, nombre, texto y recomendación; aprobar/rechazar por UUID revisado en esa tabla. Los ejemplos SQL del apartado anterior son históricos para el feed antiguo.
- No cambia la persistencia local ni la regla de un grupo por clave curricular en el horario. Se amplía QA unitario y browser smoke con Liberalismo en ocho tamaños. CI pendiente.

## Preguntas y respuestas por grupo · 14 diciembre 2026
- Tercera pestaña y acceso directo en cada tarjeta: Preguntas (cyan), independiente de Opiniones (teal) y Grupo. Interfaz táctil, formulario de pregunta y respuestas expandibles por hilo, nombre o seudónimo, sin cuenta, paginación de 20, actualización manual, estados de carga/error y moderación previa para ambas publicaciones.
- Migración aditiva aplicada `horarios_2027a_questions_answers_by_nrc`, SQL `supabase/brujula/04_questions_answers_by_nrc.sql`. Tablas `public.brujula_questions_2027a` y `public.brujula_answers_2027a`; FK compuesto impide respuestas cruzadas por NRC. RLS permite leer aprobadas y responder solo a preguntas visibles; ocultar la pregunta oculta sus respuestas. Sin UPDATE/DELETE ni autoaprobación para visitantes. Límites compartidos Q&A 20/min, 5/alias/10 min y 500 pendientes; no equivalen a CAPTCHA. No se modifican opiniones ni horarios.
- QA SQL con rollback: inserción anónima, invisibilidad previa, aprobación, NRC inválido, respuesta a pregunta pendiente, otro NRC, consentimiento, edición/borrado y ocultación de respuestas al rechazar padre. 0 preguntas, 0 respuestas, 5 opiniones intactas. Advisor solo dos INFO de catálogos privados anteriores. CI y prueba HTTPS de producción pendientes.
- Moderar en Table Editor: `brujula_questions_2027a` o `brujula_answers_2027a`, revisar contenido y cambiar status de pending a approved o rejected. Aprobar primero la pregunta. No editar texto ni atribución. Mantener opiniones en `brujula_group_comments_2027a`. No se crea proyecto de pago.
