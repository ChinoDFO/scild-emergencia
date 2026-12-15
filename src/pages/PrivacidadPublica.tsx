import ContenidoLegal from "../components/ContenidoLegal";
import { PRIVACIDAD, VERSION_TERMINOS } from "../data/legal";

// Version publica (sin login) del aviso de privacidad, solo para la URL que
// se declara en Play Console / tiendas de apps. La version dentro de la app
// (Legal.tsx, detras de login) sigue siendo la que el usuario acepta.
export default function PrivacidadPublica() {
  return (
    <div className="min-h-svh px-4 py-8" style={{ background: "var(--fondo)" }}>
      <div className="mx-auto max-w-xl">
        <h1 className="titulo-pantalla text-2xl leading-tight">Aviso de privacidad</h1>
        <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wide" style={{ color: "var(--texto)" }}>
          Vigente desde el {VERSION_TERMINOS}
        </p>
        <div className="tarjeta mt-4 p-4">
          <ContenidoLegal secciones={PRIVACIDAD} />
        </div>
      </div>
    </div>
  );
}
