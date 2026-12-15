import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Facebook, MapPin, Phone } from "lucide-react";
import {
  COMPANY,
  MAPS_DIRECTIONS_URL,
  NAV_LINKS,
  openWhatsApp,
  trackPhoneCall,
  whatsappLink,
  trackLead,
} from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const SERVICE_OPTIONS = [
  "Portão (social, deslizante ou basculante)",
  "Grade de segurança ou janela",
  "Escada ou corrimão",
  "Sacada ou guarda-corpo",
  "Estrutura metálica ou mezanino",
  "Porta de aço",
  "Outro serviço",
];

const fieldCls =
  "w-full rounded-md border border-white/10 bg-steel-950/70 px-4 py-3.5 text-base text-white placeholder:text-steel-600 transition-colors focus:border-lime focus:outline-none focus:ring-2 focus:ring-lime/25";

export function QuoteForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      "Olá, vim pelo site e gostaria de solicitar um orçamento.",
      `Nome: ${name.trim()}`,
      phone.trim() ? `Telefone: ${phone.trim()}` : "",
      `Serviço: ${service}`,
      message.trim() ? `Detalhes: ${message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    trackLead("whatsapp", "formulario");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section id="orcamento" className="relative overflow-hidden bg-steel-950 py-24 sm:py-32">
      <div className="spark-glow pointer-events-none absolute -left-32 top-0 size-[520px] opacity-60" />
      <div className="container relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <span className="eyebrow">
            <span className="h-px w-8 bg-lime" />
            Faça um orçamento
          </span>
          <h2 className="section-title mt-4 text-white">
            Conte sua ideia.
            <br />
            <span className="text-lime">A gente fabrica.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-steel-400">
            Preencha o formulário e o pedido abre direto no nosso WhatsApp já
            preenchido. Rápido, simples e sem compromisso.
          </p>

          <div className="mt-10 space-y-3">
            <a
              href={`tel:${COMPANY.phonePrimaryE164}`}
              onClick={() => trackPhoneCall("formulario")}
              className="flex items-center gap-4 rounded-xl border border-white/10 bg-steel-850 p-4 transition-colors hover:border-lime/50"
            >
              <Phone className="size-6 text-lime" />
              <div>
                <p className="text-sm text-steel-400">Ligue agora</p>
                <p className="font-display text-2xl font-bold text-white">
                  {COMPANY.phonePrimaryDisplay}
                </p>
              </div>
            </a>
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl border border-white/10 bg-steel-850 p-4 transition-colors hover:border-lime/50"
            >
              <MapPin className="size-6 text-lime" />
              <div>
                <p className="text-sm text-steel-400">Visite nossa serralheria</p>
                <p className="font-display text-xl font-bold text-white">
                  {COMPANY.district}, {COMPANY.city}
                </p>
              </div>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={onSubmit}
            className="clip-notch-tr rounded-xl border border-white/10 bg-steel-850 p-6 sm:p-10"
          >
            {sent ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 className="size-16 text-lime" />
                <h3 className="mt-5 font-display text-3xl font-bold uppercase text-white">
                  Pedido enviado!
                </h3>
                <p className="mt-2 max-w-md text-steel-400">
                  Abrimos o WhatsApp com sua mensagem pronta. Se a janela não abriu,{" "}
                  <button
                    type="button"
                    className="font-semibold text-lime underline"
                    onClick={() =>
                      window.open(
                        whatsappLink(`Olá, vim pelo site e gostaria de um orçamento. Nome: ${name}`),
                        "_blank"
                      )
                    }
                  >
                    clique aqui
                  </button>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-8 font-display text-lg font-semibold uppercase tracking-wide text-lime"
                >
                  Enviar outro pedido
                </button>
              </div>
            ) : (
              <div className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="grid gap-2">
                    <span className="font-display text-sm font-semibold uppercase tracking-widest text-steel-200">
                      Seu nome *
                    </span>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nome completo"
                      className={fieldCls}
                      autoComplete="name"
                    />
                  </label>
                  <label className="grid gap-2">
                    <span className="font-display text-sm font-semibold uppercase tracking-widest text-steel-200">
                      Telefone
                    </span>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(51) 9 9999-9999"
                      className={fieldCls}
                      inputMode="tel"
                      autoComplete="tel"
                    />
                  </label>
                </div>
                <label className="grid gap-2">
                  <span className="font-display text-sm font-semibold uppercase tracking-widest text-steel-200">
                    O que você precisa? *
                  </span>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className={fieldCls}
                  >
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s} className="bg-steel-900">
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-2">
                  <span className="font-display text-sm font-semibold uppercase tracking-widest text-steel-200">
                    Detalhes (medidas, bairro, prazo...)
                  </span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ex.: portão deslizante de 4 metros, bairro Petrópolis"
                    className={`${fieldCls} resize-none`}
                  />
                </label>
                <button
                  type="submit"
                  className="group mt-2 inline-flex items-center justify-center gap-3 rounded-md bg-lime px-7 py-4 font-display text-xl font-bold uppercase tracking-wide text-steel-950 transition-all hover:bg-lime-bright active:scale-[0.98]"
                >
                  <WhatsAppIcon className="size-6" />
                  Enviar pelo WhatsApp
                </button>
                <p className="text-center text-sm text-steel-600">
                  Seus dados são usados apenas para responder ao seu orçamento.
                </p>
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-steel-900">
      <div className="hazard h-1 w-full opacity-80" />
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <span className="inline-block rounded-md bg-white px-2.5 py-2">
            <img
              src="/images/logo.webp"
              alt="Hard Metal Serralheria"
              width={980}
              height={290}
              loading="lazy"
              className="h-10 w-auto"
            />
          </span>
          <p className="mt-5 max-w-md text-steel-400">
            Serralheria em Porto Alegre há mais de 26 anos. Portões, grades, janelas,
            escadas, guarda-corpos, portas de aço, estruturas metálicas e mezaninos sob
            medida.
          </p>
          <a
            href={COMPANY.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-steel-200 transition-colors hover:text-lime"
          >
            <Facebook className="size-5" /> Facebook
          </a>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold uppercase tracking-widest text-white">
            Navegação
          </h3>
          <ul className="mt-4 space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-steel-400 transition-colors hover:text-lime">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold uppercase tracking-widest text-white">
            Contato
          </h3>
          <ul className="mt-4 space-y-3 text-steel-400">
            <li>
              <a
                href={`tel:${COMPANY.phonePrimaryE164}`}
                onClick={() => trackPhoneCall("footer")}
                className="hover:text-lime"
              >
                WhatsApp: {COMPANY.phonePrimaryDisplay}
              </a>
            </li>
            <li>
              <a href={`tel:${COMPANY.phoneFixedE164}`} className="hover:text-lime">
                Fixo: {COMPANY.phoneFixedDisplay}
              </a>
            </li>
            <li>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-lime"
              >
                {COMPANY.street}
                <br />
                {COMPANY.district} · {COMPANY.city} - {COMPANY.state}
                <br />
                CEP {COMPANY.cep}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-sm text-steel-600 sm:flex-row">
          <p>© {new Date().getFullYear()} Hard Metal Serralheria · Porto Alegre - RS</p>
          <p>Portões · Grades · Escadas · Sacadas · Estruturas metálicas</p>
        </div>
        <p className="container pb-5 text-center text-xs text-steel-600">
          Imagem da porta corta-fogo: <a href="https://commons.wikimedia.org/wiki/File:Durasteel_fire_door.jpg" target="_blank" rel="noopener noreferrer" className="underline hover:text-steel-400">Achim Hering / Wikimedia Commons</a> · CC BY 3.0
        </p>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------------- */
/* Floating contact actions                                          */
/* ---------------------------------------------------------------- */

export function FloatingActions() {
  return (
    <>
      {/* Desktop floating WhatsApp (copiado do site renatorochadigital.com) */}
      <a
        className="whatsapp-float hidden lg:flex"
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackLead("whatsapp", "botao-flutuante")}
        aria-label="Fale com um especialista pelo WhatsApp"
      >
        <span aria-hidden="true" className="whatsapp-soft-ring" />
        <img alt="WhatsApp" src="/images/logo-whatsapp.png" width={24} height={24} />
        <span className="whatsapp-tooltip">Pedir orçamento no WhatsApp</span>
      </a>

      {/* Mobile sticky action bar; the separate pulsing button is desktop-only. */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-px border-t border-white/10 bg-steel-950/95 backdrop-blur-xl lg:hidden">
        <a
          href={`tel:${COMPANY.phonePrimaryE164}`}
          onClick={() => trackPhoneCall("barra-mobile")}
          className="flex flex-col items-center gap-1 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white"
        >
          <Phone className="size-5 text-lime" />
          Ligar
        </a>
        <button
          type="button"
          onClick={() => openWhatsApp(undefined, "barra-mobile")}
          className="flex flex-col items-center gap-1 bg-[#25D366] py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white"
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </button>
        <a
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white"
        >
          <MapPin className="size-5 text-lime" />
          Como chegar
        </a>
      </div>
    </>
  );
}
