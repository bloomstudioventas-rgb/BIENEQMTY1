import Link from "next/link";
import Image from "next/image";
import { waLink } from "@/lib/data";
import { Wa } from "./icons";
import { privacyReady } from "@/lib/privacy";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Image src="/logo.png" alt="BieneqMty" width={420} height={160} />
            <p>Podología equina, sistema barefoot y formación profesional desde Monterrey, Nuevo León.</p>
            <a className="btn btn-ink" style={{ marginTop: 8 }} href={waLink()} target="_blank" rel="noopener noreferrer"><Wa /> Escríbenos</a>
          </div>
          <div><h2 className="fh">Servicios</h2><ul><li><Link href="/citas">Citas y videollamadas</Link></li><li><Link href="/clinicas">Clínicas presenciales</Link></li><li><Link href="/tienda">Tienda</Link></li><li><Link href="/casos">Casos reales</Link></li><li><Link href="/test">¿Qué necesita mi caballo?</Link></li></ul></div>
          <div><h2 className="fh">Aprender</h2><ul><li><Link href="/academia">Bieneq Academy</Link></li><li><Link href="/aula">Mi aula</Link></li><li><Link href="/ebooks">Ebooks y guías</Link></li><li><Link href="/blog">Blog</Link></li><li><Link href="/#casco">El casco</Link></li></ul></div>
          <div><h2 className="fh">BieneqMty</h2><ul><li><Link href="/nosotros">Quiénes somos</Link></li><li><a href="https://instagram.com/bieneqmty" target="_blank" rel="noopener noreferrer">Instagram</a></li><li><a href="https://www.youtube.com/@BieneqMty" target="_blank" rel="noopener noreferrer">YouTube</a></li><li><a href="https://www.facebook.com/bieneqmtyy" target="_blank" rel="noopener noreferrer">Facebook</a></li></ul></div>
        </div>
        <div className="word" aria-hidden="true">Bieneq<span>mty</span></div>
        <div className="legal"><span>© {new Date().getFullYear()} BieneqMty. Todos los derechos reservados.</span><span>{privacyReady() && <><Link href="/privacidad">Aviso de privacidad</Link> · </>}Monterrey, N.L., México</span></div>
      </div>
    </footer>
  );
}
