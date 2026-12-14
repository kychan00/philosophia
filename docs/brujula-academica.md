# Horarios FILOSOFIA 2027-A · comentarios y horarios
La oferta conserva los 180 NRC de los tres PDF del Departamento. Las conexiones son afinidades, no una secuencia. El horario se guarda exclusivamente en localStorage (solo NRC); no existe tabla ni API de horarios.

## Activación de opiniones (pendiente de proyecto autorizado)
1. Seleccionar un proyecto Supabase dedicado, no reutilizar los proyectos de boda o investigación sin autorización.
2. Revisar y aplicar `supabase/brujula/01_comments_reviewed_setup.sql` como SQL de instalación explícita. Es un archivo de preparación, no una migración aplicada ni un cambio remoto. Si se administra con CLI, generar la migración con la CLI antes de aplicar. No reejecutar a ciegas.
3. Verificar RLS, permisos de columnas, lista de 109 identificadores, inserción pending, lectura de approved exclusivamente y rechazo de UPDATE/DELETE y de columnas privilegiadas con rol anon. Revisar advisors. Pruebas de escritura con datos de prueba aislados y eliminación posterior.
4. Configurar variables GitHub Actions `BRUJULA_SUPABASE_URL` y `BRUJULA_SUPABASE_PUBLISHABLE_KEY` (solo sb_publishable_, nunca secret/service_role). Pages requiere nuevo build. La interfaz muestra estado no habilitado si no hay configuración.
5. Moderar en Supabase Dashboard / SQL Editor con acceso administrador: revisar pendientes antes de aprobar, rechazar o eliminar. Las reglas son visibles solo al redactar; nombres no verificados y opiniones públicas. No se solicitan identificadores ni correo. Rate limit global/alias, cola limitada; no es protección antibots completa, se recomienda CAPTCHA antes de abrir tráfico alto. No hay autenticación de usuarios, ni publicación automática, ni escritura por clientes en estados de moderación. Los usuarios pueden refrescar la conversación.
6. Verificar el endpoint con clave publicable y navegador, sin publicar datos reales de prueba.

## Independencia
Nombre visible Horarios FILOSOFIA 2027-A, título de pestaña y favicon propios, sin enlace a Inicio ni campanita en la ruta. Entrada pública independiente `brujula.html`: no monta App ni notificaciones, no registra el service worker ni carga metadatos de la página personal. El hash antiguo sigue siendo compatible. La ruta conserva el alojamiento GitHub Pages existente; separar dominio/repositorio es otra operación. No es una página oficial ni registra/reserva materias.
