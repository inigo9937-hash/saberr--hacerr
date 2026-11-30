/* =====================================================================
   Saber y Hacer · CONFIGURACIÓN
   Este es el ÚNICO archivo que necesitas tocar para activar el foro
   compartido y el formulario de contacto. Puedes editarlo en GitHub
   con el lápiz ✏️ (Edit this file) y "Commit changes".
   ===================================================================== */
window.SYH_CONFIG = {

  /* 1) FORO COMPARTIDO (Supabase)
     Déjalo vacío ("") y la web funciona como antes: cada persona ve solo
     lo que publica en su navegador.
     Rellénalo con los datos de tu proyecto de Supabase (botón "Connect"
     arriba en el panel, o Project Settings → API Keys) y el foro pasa a
     ser COMPARTIDO: todo el mundo ve las mismas publicaciones, con
     registro de cuentas y moderación. */
  SUPABASE_URL: "",   // ej.: "https://abcdxyz.supabase.co"
  SUPABASE_KEY: "",   // la "Publishable key" (empieza por sb_publishable_...)
                      // o la antigua "anon public" (empieza por eyJ...).
                      // Es PÚBLICA: no pasa nada porque se vea.
                      // ¡NUNCA pongas aquí la "secret" ni la "service_role"!

  /* 2) CONTACTO
     Correo donde llegan los mensajes del formulario de Contacto.
     La primera vez que alguien escriba, FormSubmit enviará a este correo
     un email para ACTIVAR el formulario: ábrelo y pulsa "Activate". */
  CONTACT_EMAIL: "weblaguntza@gmail.com",

  /* Opcional: si FormSubmit te da un código secreto (alias) para no mostrar
     tu correo en el código, pégalo aquí. Si no, déjalo vacío. */
  FORMSUBMIT_ALIAS: ""
};
