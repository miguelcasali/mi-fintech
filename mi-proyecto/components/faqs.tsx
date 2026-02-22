export default function Faqs() {
  return (
    <section>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pb-12 md:pb-20" data-aos="fade-up">
          {/* Section header */}
          <div className="pb-12">
            <h2 className="h2">Preguntas frecuentes</h2>
          </div>

          {/* Columns */}
          <div className="md:flex md:space-x-12 space-y-8 md:space-y-0">
            {/* Column */}
            <div className="w-full md:w-1/2 space-y-8">
              {/* Item */}
              <div className="space-y-2">
                <h4 className="text-xl font-bold">¿Cómo puedo agregar dinero a mi cuenta?</h4>
                <p className="text-slate-500">
                  Puedes agregar dinero mediante transferencia bancaria, depósito en efectivo en puntos afiliados o vinculando otra tarjeta. El saldo se refleja al instante en tu cuenta FinTrack.
                </p>
              </div>

              {/* Item */}
              <div className="space-y-2">
                <h4 className="text-xl font-bold">¿Cómo se almacenan y protegen mis datos?</h4>
                <p className="text-slate-500">
                  Todos tus datos se cifran con estándar AES-256 y se almacenan en servidores seguros. Nunca compartimos tu información con terceros sin tu consentimiento explícito.
                </p>
              </div>

              {/* Item */}
              <div className="space-y-2">
                <h4 className="text-xl font-bold">No quiero pagar ahora, ¿cómo puedo continuar?</h4>
                <p className="text-slate-500">
                  Puedes comenzar con nuestro plan Básico completamente gratis. No se requiere tarjeta de crédito para registrarte y puedes actualizarte cuando lo desees.
                </p>
              </div>
            </div>

            {/* Column */}
            <div className="w-full md:w-1/2 space-y-8">
              {/* Item */}
              <div className="space-y-2">
                <h4 className="text-xl font-bold">¿Cómo empiezo a usar FinTrack?</h4>
                <p className="text-slate-500">
                  Descarga la app, crea tu cuenta en menos de 2 minutos y solicita tu tarjeta. En cuanto la actives, podrás realizar pagos físicos y en línea de inmediato.
                </p>
              </div>

              {/* Item */}
              <div className="space-y-2">
                <h4 className="text-xl font-bold">¿Puedo obtener una tarjeta estándar gratis?</h4>
                <p className="text-slate-500">
                  Sí. Con el plan Básico recibes una tarjeta virtual sin costo. La tarjeta física tiene envío gratuito y no tiene comisión de emisión.
                </p>
              </div>

              {/* Item */}
              <div className="space-y-2">
                <h4 className="text-xl font-bold">No tengo los documentos requeridos, ¿cómo puedo continuar?</h4>
                <p className="text-slate-500">
                  Solo necesitas una identificación oficial vigente para verificar tu identidad. Si tienes algún problema durante el proceso, nuestro soporte está disponible 24/7 desde la app.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}