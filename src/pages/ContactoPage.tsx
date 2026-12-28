import { useState } from 'react';
import Layout from '../components/Layout';
import DoctoraliaWidget from '../components/DoctoraliaWidget';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const INFO_ITEMS = [
  { icon: MapPin, label: 'Dirección',           value: 'Torre Medical, Calle 7 #39-107\nConsultorio 609, Medellín' },
  { icon: Clock,  label: 'Horario',             value: 'Mar y Jue: 14:00 – 18:30\nMié y Vie: 07:30 – 18:30\nSáb: 07:30 – 13:00' },
  { icon: Phone,  label: 'Teléfono / WhatsApp', value: '+57 324 408 1281' },
  { icon: Mail,   label: 'Correo',              value: 'agendasortopedia\nguillermorodmd@gmail.com' },
] as const;

export default function ContactoPage() {
  const [form, setForm] = useState({ nombre: '', telefono: '', email: '', motivo: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hola, me comunico desde el sitio web del Dr. Guillermo Rodríguez. Mi nombre es ${form.nombre}${form.motivo ? ', motivo de consulta: ' + form.motivo : ''}. Mi teléfono de contacto es ${form.telefono}. Quedo atento a su respuesta.`
    );
    window.open(`https://wa.me/573244081281?text=${msg}`, '_blank');
    setSent(true);
  };

  return (
    <Layout
      title="Contacto | Ortopedista Medellín – Agenda tu Cita"
      description="Agenda tu cita de ortopedia en Medellín. Torre Medical, Consultorio 609. WhatsApp +57 324 408 1281. Respuesta inmediata."
    >
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#0f2340] via-[#1a365d] to-[#2a4a7f] py-14 sm:py-20 px-4 sm:px-6 overflow-hidden">
        <div className="absolute -top-16 -right-20 w-[500px] h-[500px] rounded-full bg-[rgba(37,211,102,0.07)] pointer-events-none animate-rotate-glow" />
        <div className="max-w-[1200px] mx-auto relative z-10 text-center">
          <p className="inline-flex items-center gap-2 bg-[rgba(37,211,102,0.15)] border border-[rgba(37,211,102,0.3)] text-[#6ee7b7] px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-5 opacity-0 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Medellín, Antioquia · Colombia
          </p>
          <h1 className="font-extrabold text-white text-2xl sm:text-3xl md:text-4xl mb-4 opacity-0 animate-cascade" style={{ animationDelay: '0.2s' }}>
            Agenda tu Cita con el Dr. Guillermo Rodríguez
          </h1>
          <p className="text-white/80 text-sm sm:text-base max-w-xl mx-auto opacity-0 animate-cascade" style={{ animationDelay: '0.3s' }}>
            Ortopedia con Calidad Humana · Torre Medical · Consultorio 609
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-6 opacity-0 animate-spring" style={{ animationDelay: '0.5s' }}>
            <a
              href="https://wa.me/573244081281?text=Hola%2C%20gracias%20por%20escribirnos%20desde%20nuestro%20sitio%20web.%20El%20Dr.%20Guillermo%20Rodr%C3%ADguez%20y%20su%20equipo%20est%C3%A1n%20para%20ayudarte%2C%20%C2%BFen%20qu%C3%A9%20podemos%20colaborarte%20hoy%3F"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 bg-[#1a8d4a] text-white no-underline px-6 py-3 rounded-full text-sm font-extrabold tracking-wide uppercase transition-all duration-300 shadow-[0_4px_24px_rgba(37,211,102,0.4)] hover:bg-[#15803d] hover:-translate-y-0.5 hover:scale-105"
            >
              AGENDAR POR WHATSAPP
            </a>
            <a
              href="https://www.linkedin.com/in/guillermorodriguezortopedista"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0A66C2] text-white no-underline px-6 py-3 rounded-full text-sm font-extrabold tracking-wide uppercase transition-all duration-300 shadow-[0_4px_24px_rgba(10,102,194,0.3)] hover:bg-[#004182] hover:-translate-y-0.5 hover:scale-105"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              LINKEDIN
            </a>
          </div>
        </div>
      </section>

      {/* Info + Mapa */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-white" id="ubicacion">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-5">

          {/* Tarjetas de información */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INFO_ITEMS.map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-[#f0fdf4] border border-[rgba(37,211,102,0.2)] rounded-2xl p-4 flex items-start gap-3">
                <div className="w-9 h-9 bg-[rgba(37,211,102,0.15)] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon size={16} className="text-[#15803d]" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-0.5">{label}</p>
                  <p className="text-sm font-semibold text-gray-800 whitespace-pre-line leading-relaxed">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Mapa contenido */}
          <div className="relative w-full rounded-2xl overflow-hidden border border-gray-200 shadow-md h-[280px] sm:h-[360px] md:h-[420px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.433895715107!2d-75.57230398524658!3d6.206357129595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e4428f693dcefff%3A0xaf14d3a4e8017e38!2sTorre%20Medical!5e0!3m2!1ses-419!2sco!4v1718700000000!5m2!1ses-419!2sco"
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Dr. Guillermo Rodríguez – Torre Medical Medellín"
            />
            <a
              href="https://maps.google.com/maps?q=Torre+Medical+Calle+7+39-107+Medellin"
              target="_blank"
              rel="noopener"
              className="absolute bottom-4 left-4 flex items-center gap-3 bg-white rounded-xl shadow-lg px-4 py-2.5 no-underline hover:shadow-xl transition-shadow"
            >
              <div className="w-7 h-7 bg-[#1a365d] rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin size={14} className="text-white" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#15803d] leading-none mb-0.5">Ver en Google Maps</p>
                <p className="text-xs font-semibold text-gray-700">Calle 7 #39-107, Cons. 609 · Medellín</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Formulario */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 bg-gray-50 border-t border-gray-100">
        <div className="max-w-[720px] mx-auto">

          <div className="text-center mb-8">
            <span className="inline-block text-[11px] font-bold tracking-widest uppercase text-[#15803d] mb-3">Formulario de Contacto</span>
            <h2 className="font-extrabold text-[#1a365d] text-2xl sm:text-3xl mb-2">Escríbenos y te contactamos</h2>
            <p className="text-sm text-gray-500">Completa el formulario y se abrirá WhatsApp con tu mensaje listo para enviar.</p>
          </div>

          {sent ? (
            <div className="bg-[#f0fdf4] border border-[rgba(37,211,102,0.3)] rounded-2xl p-8 text-center">
              <div className="w-14 h-14 bg-[#1a8d4a] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M4 12l6 6 10-10" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="font-bold text-[#1a365d] text-lg mb-2">¡Mensaje enviado!</h3>
              <p className="text-gray-600 text-sm">Hemos abierto WhatsApp con tu mensaje. El Dr. Rodríguez responderá pronto.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-1.5 block">Nombre completo *</label>
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    value={form.nombre}
                    onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
                    placeholder="Tu nombre"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-1.5 block">Teléfono *</label>
                  <input
                    type="tel"
                    required
                    autoComplete="tel"
                    value={form.telefono}
                    onChange={e => setForm(f => ({ ...f, telefono: e.target.value }))}
                    placeholder="+57 300 000 0000"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-1.5 block">Correo electrónico</label>
                <input
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="tucorreo@email.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-1.5 block">Motivo de consulta</label>
                <textarea
                  rows={4}
                  value={form.motivo}
                  onChange={e => setForm(f => ({ ...f, motivo: e.target.value }))}
                  placeholder="Describe brevemente tu síntoma o motivo de consulta..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 bg-[#1a8d4a] text-white py-4 rounded-full font-extrabold uppercase tracking-wide text-sm transition-all duration-300 shadow-[0_4px_24px_rgba(37,211,102,0.35)] hover:bg-[#15803d] hover:-translate-y-0.5 hover:scale-[1.02]"
              >
                ENVIAR POR WHATSAPP
              </button>
            </form>
          )}
        </div>
      </section>

      <DoctoraliaWidget />
    </Layout>
  );
}



