/**
 * Datos del aviso de privacidad. La página /privacidad y sus enlaces (pie de página y formulario
 * de guías gratis) se publican solos cuando `responsable` y `domicilio` tienen valor.
 */
export const PRIVACY = {
  /** Nombre completo de la persona o razón social de la empresa responsable de los datos. */
  responsable: "",
  /** Domicilio del responsable: calle, número, colonia, C.P., municipio y estado. */
  domicilio: "",
  /** Fecha de la última actualización (AAAA-MM-DD). */
  updated: "2026-12-08",
};
export const privacyReady = () => !!PRIVACY.responsable.trim() && !!PRIVACY.domicilio.trim();
