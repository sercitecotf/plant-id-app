export const metadata = {
  title: "Política de Privacidad — Identifica tu Planta",
};

export default function PrivacyPage() {
  return (
    <main className="flex-1 max-w-2xl mx-auto px-4 py-10 text-sm leading-relaxed">
      <h1 className="text-2xl font-bold mb-2">Política de Privacidad</h1>
      <p className="text-gray-500 mb-8">Última actualización: julio de 2026</p>

      <p className="mb-6">
        &quot;Identifica tu Planta&quot; (la &quot;App&quot;) te permite identificar plantas a
        partir de una fotografía y consultar información sobre sus posibles propiedades
        medicinales o tóxicas. Esta página explica qué datos se procesan al usar la App.
      </p>

      <h2 className="text-lg font-semibold mt-6 mb-2">Qué datos se procesan</h2>
      <ul className="list-disc list-inside space-y-2 mb-6">
        <li>
          <strong>Fotografías que tomas o subes:</strong> se envían al servicio de
          identificación de plantas <strong>Pl@ntNet</strong> (my.plantnet.org) para
          obtener la especie más probable. No las almacenamos en nuestros propios
          servidores más allá del tiempo necesario para procesar la solicitud.
        </li>
        <li>
          <strong>Nombre científico identificado:</strong> cuando la especie no está en
          nuestra base de datos curada, enviamos el nombre científico (y, si existen,
          nombres comunes) a la API de <strong>Anthropic (Claude)</strong> para generar una
          descripción orientativa. No se envían fotografías a este servicio, solo texto.
        </li>
      </ul>
      <p className="mb-6">
        No creamos cuentas de usuario, no pedimos datos personales (nombre, email,
        ubicación) para usar la App, y no usamos cookies de seguimiento ni analítica de
        terceros con fines publicitarios.
      </p>

      <h2 className="text-lg font-semibold mt-6 mb-2">Servicios de terceros</h2>
      <p className="mb-6">
        Al usar la App, tus fotografías y consultas pasan por infraestructura de
        terceros necesaria para su funcionamiento: Pl@ntNet (identificación de
        especies), Anthropic (generación de descripciones) y Vercel (alojamiento de la
        aplicación, que puede registrar logs técnicos estándar de servidor, como
        direcciones IP, con fines de seguridad y depuración). Cada uno de estos
        servicios tiene su propia política de privacidad independiente.
      </p>

      <h2 className="text-lg font-semibold mt-6 mb-2">Aviso de uso</h2>
      <p className="mb-6">
        La información sobre propiedades medicinales o tóxicas mostrada en la App es
        orientativa y no sustituye la identificación de un experto botánico ni
        asesoramiento médico o farmacéutico profesional. No consumas ni manipules
        ninguna planta basándote únicamente en esta App.
      </p>

      <h2 className="text-lg font-semibold mt-6 mb-2">Menores de edad</h2>
      <p className="mb-6">
        La App no está dirigida específicamente a menores de 13 años y no solicita
        deliberadamente datos personales de menores.
      </p>

      <h2 className="text-lg font-semibold mt-6 mb-2">Cambios a esta política</h2>
      <p className="mb-6">
        Esta política puede actualizarse si cambian los servicios utilizados por la
        App. La fecha de última actualización se indica al inicio de esta página.
      </p>

      <h2 className="text-lg font-semibold mt-6 mb-2">Contacto</h2>
      <p>
        Para cualquier consulta sobre esta política, puedes escribir a{" "}
        <a href="mailto:juanramon@sanisidrodeabona.com" className="underline">
          juanramon@sanisidrodeabona.com
        </a>
        .
      </p>
    </main>
  );
}
