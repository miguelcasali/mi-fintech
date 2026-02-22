import Link from 'next/link'
import Image from 'next/image'
import Illustration from '@/public/images/footer-illustration.svg'

export default function Footer() {
  return (
    <footer className="relative">
      {/* Bg */}
      <div className="absolute inset-0 bg-slate-800 -z-10" aria-hidden="true" />

      {/* Illustration */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none -z-10" aria-hidden="true">
        <Image className="max-w-none" src={Illustration} alt="Footer illustration" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Blocks */}
        <div className="grid sm:grid-cols-12 lg:grid-cols-10 gap-8 py-8 border-t border-slate-700">
          {/* 1st block */}
          <div className="sm:col-span-12 lg:col-span-2 lg:max-w-xs">
            {/* Logo */}
            <Link className="block" href="/" aria-label="FinTrack">
              <svg width="30" height="30" xmlns="http://www.w3.org/2000/svg">
                <g fillRule="nonzero" fill="none">
                  <g className="fill-violet-500" transform="translate(3 3)">
                    <circle cx="5" cy="5" r="5" />
                    <circle cx="19" cy="5" r="5" />
                    <circle cx="5" cy="19" r="5" />
                    <circle cx="19" cy="19" r="5" />
                  </g>
                  <g className="fill-violet-300">
                    <circle cx="15" cy="5" r="5" />
                    <circle cx="25" cy="15" r="5" />
                    <circle cx="15" cy="25" r="5" />
                    <circle cx="5" cy="15" r="5" />
                  </g>
                </g>
              </svg>
            </Link>
          </div>

          {/* 2nd block */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h6 className="text-sm text-slate-100 font-bold mb-3">Esenciales</h6>
            <ul className="text-sm font-[450] space-y-2">
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Pagos
                </a>
              </li>
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Presupuesto y analíticas
                </a>
              </li>
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Banca abierta
                </a>
              </li>
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Bolsillos
                </a>
              </li>
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Suscripciones
                </a>
              </li>
            </ul>
          </div>

          {/* 3rd block */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h6 className="text-sm text-slate-100 font-bold mb-3">Empresa</h6>
            <ul className="text-sm font-[450] space-y-2">
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Sobre nosotros
                </a>
              </li>
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Diversidad e inclusión
                </a>
              </li>
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Sostenibilidad
                </a>
              </li>
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Código de conducta
                </a>
              </li>
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Estados financieros
                </a>
              </li>
            </ul>
          </div>

          {/* 4th block */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h6 className="text-sm text-slate-100 font-bold mb-3">Estilo de vida</h6>
            <ul className="text-sm font-[450] space-y-2">
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Productos internacionales
                </a>
              </li>
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Cambio de divisas
                </a>
              </li>
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Sala VIP y retraso inteligente
                </a>
              </li>
            </ul>
          </div>

          {/* 5th block */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h6 className="text-sm text-slate-100 font-bold mb-3">Comunidad</h6>
            <ul className="text-sm font-[450] space-y-2">
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Escríbenos un correo
                </a>
              </li>
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Facebook
                </a>
              </li>
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Twitter
                </a>
              </li>
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  Instagram
                </a>
              </li>
              <li>
                <a className="text-slate-400 hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom area */}
        <div className="pb-4 md:pb-8">
          <div className="text-xs text-slate-500">
            Si deseas saber más sobre la entidad que te presta servicios, haz clic{' '}
            <a className="font-medium underline hover:text-violet-500 transition duration-150 ease-in-out" href="#0">
              aquí
            </a>{' '}
            Si tienes alguna otra pregunta, contáctanos a través del chat de la aplicación. FinTrack es una plataforma financiera registrada en México.
            FinTrack opera bajo las regulaciones de la Comisión Nacional Bancaria y de Valores. FinTrack ofrece servicios de crédito, pagos, cuenta
            corriente y depósitos a la vista.
          </div>
        </div>
      </div>
    </footer>
  )
}
