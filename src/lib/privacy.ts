/**
 * Datos del aviso de privacidad. La página /privacidad y sus enlaces (pie de página y formulario
 * de guías gratis) se publican cuando `responsable` tiene valor. `domicilio` es opcional: si está vacío no se muestra.
 */
export const PRIVACY = {
  /** Nombre completo de la persona o razón social de la empresa responsable de los datos. */
  responsable: "José Manuel Luna",
  /** Domicilio del responsable: calle, número, colonia, C.P., municipio y estado. */
  domicilio: "",
  /** Fecha de la última actualización (AAAA-MM-DD). */
  updated: "2026-12-08",
};
export const privacyReady = () => !!PRIVACY.responsable.trim();
