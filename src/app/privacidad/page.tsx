import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/blocks";
import { WA, waLink } from "@/lib/data";
import { PRIVACY, privacyReady } from "@/lib/privacy";

export const metadata: Metadata = { alternates: { canonical: "/privacidad" }, title: "Aviso de privacidad", description: "Cómo BieneqMty recaba, usa y protege tus datos personales." };

const phone = `${WA.slice(3, 5)} ${WA.slice(5, 9)} ${WA.slice(9)}`;
const fecha = new Date(PRIVACY.updated + "T12:00:00").toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });

export default function Privacidad() {
  if (!privacyReady()) notFound();
  const wa = <a href={waLink("Hola BieneqMty, quiero hacer una solicitud sobre mis datos personales.")} target="_blank" rel="noopener noreferrer">WhatsApp {phone}</a>;
  return (
    <>
      <PageHero crumb="Aviso de privacidad" title={<>Aviso de <span className="lime">privacidad.</span></>}
        lead="Cómo recabamos, usamos y protegemos tus datos personales en bieneqmty.com, y cómo puedes ejercer tus derechos." />
      <section className="sec paper">
        <div className="wrap">
          <div className="prose legal-doc">
            <p>Última actualización: {fecha}.</p>

            <h2>1. Quién es responsable de tus datos</h2>
            <p><b>{PRIVACY.responsable}</b>{PRIVACY.responsable === "BieneqMty" ? ", que opera el sitio bieneqmty.com," : ", que opera la marca BieneqMty y el sitio bieneqmty.com,"}{PRIVACY.domicilio.trim() ? ` con domicilio en ${PRIVACY.domicilio},` : ""} es responsable del tratamiento de tus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares y su normativa aplicable.</p>
            <p>Para cualquier tema relacionado con tus datos, escríbenos por {wa}.</p>

            <h2>2. Qué datos recabamos</h2>
            <ul>
              <li><b>Guías gratuitas:</b> nombre, número de WhatsApp y correo electrónico, además de la guía que descargaste y de dónde llegaste al sitio (por ejemplo, una campaña o una red social).</li>
              <li><b>Compras en línea (cursos y guías):</b> el pago lo procesa Mercado Pago. Nosotros recibimos tu correo electrónico, el número de pago, lo que compraste y el monto. <b>No recibimos ni guardamos los datos de tu tarjeta.</b></li>
              <li><b>Aula en línea:</b> para darte acceso guardamos en tu navegador una cookie firmada con los cursos y guías que compraste y tu correo. Tu avance en las lecciones se guarda solo en tu dispositivo.</li>
              <li><b>Citas, clínicas y pedidos de la tienda:</b> los datos que tú nos compartes por WhatsApp, como tu nombre, tu ubicación y la información de tu caballo. Los formularios de citas y del carrito solo preparan el mensaje en tu dispositivo; el sitio no los guarda.</li>
              <li><b>Navegación:</b> datos estadísticos sobre cómo se usa el sitio (páginas visitadas, tipo de dispositivo, origen de la visita), por medio de las herramientas descritas en la sección 7.</li>
            </ul>
            <p>No recabamos datos personales sensibles.</p>

            <h2>3. Para qué usamos tus datos</h2>
            <p><b>Finalidades necesarias</b>, para darte lo que pediste:</p>
            <ul>
              <li>Entregarte las guías gratuitas que descargas.</li>
              <li>Procesar tus compras y darte acceso a los cursos y guías que pagaste, incluido reponerte el acceso si lo pierdes.</li>
              <li>Agendar y atender citas, videollamadas, clínicas y pedidos de la tienda.</li>
              <li>Responder tus dudas y darte seguimiento sobre lo que contrataste.</li>
            </ul>
            <p><b>Finalidades adicionales</b>, que no son necesarias para lo anterior:</p>
            <ul>
              <li>Enviarte por WhatsApp y correo novedades, contenido educativo, invitaciones a clínicas y promociones de BieneqMty.</li>
              <li>Medir y mejorar el sitio y nuestras campañas.</li>
            </ul>
            <p>Si no quieres que usemos tus datos para las finalidades adicionales, avísanos por {wa} en cualquier momento. Tu negativa no afecta lo que compraste ni el servicio que pediste.</p>

            <h2>4. Con quién compartimos tus datos</h2>
            <p>No vendemos tus datos. Para operar el sitio nos apoyamos en proveedores que los tratan solo por cuenta nuestra y para los fines de este aviso:</p>
            <ul>
              <li><b>Mercado Pago:</b> procesamiento de pagos.</li>
              <li><b>Vercel:</b> hospedaje del sitio y estadísticas de visitas.</li>
              <li><b>Google:</b> hoja de cálculo donde guardamos los registros de guías gratuitas y de ventas, y Google Analytics cuando está activo.</li>
              <li><b>Meta:</b> WhatsApp, para comunicarnos contigo, y Meta Pixel cuando está activo.</li>
            </ul>
            <p>Algunos de estos proveedores pueden almacenar información fuera de México. Fuera de estos casos, solo compartiremos tus datos cuando una ley o una autoridad competente lo requiera.</p>

            <h2>5. Tus derechos (ARCO) y cómo revocar tu consentimiento</h2>
            <p>Tienes derecho a <b>acceder</b> a tus datos, <b>rectificarlos</b> si son incorrectos, <b>cancelarlos</b> cuando ya no sean necesarios y <b>oponerte</b> a su uso para fines específicos. También puedes revocar tu consentimiento.</p>
            <p>Para hacerlo, envíanos por {wa} una solicitud con:</p>
            <ul>
              <li>Tu nombre y el medio para responderte.</li>
              <li>Una copia de una identificación oficial (o, si actúas en nombre de alguien, el documento que acredite tu representación).</li>
              <li>La descripción clara de lo que solicitas y de los datos a los que se refiere.</li>
            </ul>
            <p>Te responderemos en un plazo máximo de 20 días hábiles y, si tu solicitud procede, la haremos efectiva dentro de los 15 días hábiles siguientes.</p>

            <h2>6. Cómo dejar de recibir mensajes</h2>
            <p>Puedes pedirnos en cualquier momento por {wa} que dejemos de enviarte novedades y promociones. También puedes inscribirte en el Registro Público para Evitar Publicidad (REPEP) de la Procuraduría Federal del Consumidor.</p>

            <h2>7. Cookies y tecnologías similares</h2>
            <ul>
              <li><b>Acceso al aula:</b> una cookie que recuerda los cursos y guías que compraste en este dispositivo.</li>
              <li><b>Guías gratuitas:</b> una cookie y un registro en tu navegador para no pedirte tus datos cada vez que descargas.</li>
              <li><b>Funciones del sitio:</b> tu carrito y tu avance en las lecciones se guardan en tu navegador.</li>
              <li><b>Estadísticas y publicidad:</b> Vercel Analytics y, cuando están activos, Google Analytics y Meta Pixel, que nos ayudan a saber cómo se usa el sitio y a medir nuestras campañas.</li>
            </ul>
            <p>Puedes borrar o bloquear las cookies desde la configuración de tu navegador. Si lo haces, es posible que tengas que volver a entrar al aula con tu enlace personal.</p>

            <h2>8. Menores de edad</h2>
            <p>El sitio está dirigido a personas mayores de edad. Si eres menor, usa el sitio con el permiso y la supervisión de tu madre, padre o tutor.</p>

            <h2>9. Cambios a este aviso</h2>
            <p>Podemos actualizar este aviso por cambios en la ley, en nuestros servicios o en los proveedores que usamos. Publicaremos cualquier cambio en esta página, con su fecha de actualización.</p>

            <h2>10. Autoridad</h2>
            <p>Si consideras que tu derecho a la protección de tus datos personales ha sido vulnerado, puedes acudir a la autoridad competente en la materia.</p>
          </div>
        </div>
      </section>
    </>
  );
}
