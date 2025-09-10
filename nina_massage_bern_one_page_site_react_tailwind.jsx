// Nina Massage Bern — Single-file React site (updated multilingual)
// Tech: React + TailwindCSS

import { useState } from "react";
import { Check, MapPin, Phone, Mail, Clock, Star, Heart, Instagram } from "lucide-react";

export default function NinaMassageBern() {
  const [lang, setLang] = useState("en");

  const shared = {
    phone: "+41 77 484 32 20",
    email: "hello@ninamassage.ch",
    waLink: "https://wa.me/41774843220?text=Hi%20Nina,%20I%27d%20like%20to%20book%20a%20massage",
    insta: "https://www.instagram.com/eu_ninna.vburen/",
    address: "Länggassstrasse 72, 3012 Bern",
    hours: "Mon–Fri 08:00–20:00 · Sat 09:00–14:00"
  };

  const copy = {
    en: {
      nav: { services: "Services", pricing: "Pricing", about: "About", faq: "FAQ", contact: "Contact" },
      hero: {
        eyebrow: "Sports & Lymphatic Massage in Bern",
        title: "Nina — Brazilian sports massage therapist",
        subtitle:
          "Ex-pro-team therapist from Brazil, specialised in legs and lower back. Tailored recovery for athletes, weekend warriors, and anyone in pain.",
        ctaBook: "Book a session",
        ctaWhatsApp: "WhatsApp"
      },
      trust: [
        "Ex-Brazilian professional football teams",
        "Legs & lower-back specialist",
        "Manual lymphatic drainage",
        "Deep tissue & myofascial",
        "Taping & mobility drills"
      ],
      services: {
        title: "Services",
        items: [
          {
            name: "Sports Massage",
            desc:
              "Performance-oriented bodywork to reduce soreness, improve mobility and speed up recovery. Ideal pre/post-match, strength training phases, or desk-related stiffness.",
            bullets: ["Deep tissue + trigger points", "Myofascial release", "Glute/hamstring/quads focus", "Lower-back decompression", "Taping (on request)"]
          },
          {
            name: "Manual Lymphatic Drainage",
            desc:
              "Gentle, rhythmic technique that supports fluid balance and reduces swelling — useful after injury, surgery, or heavy training blocks.",
            bullets: ["Post-injury swelling care", "Recovery between matches", "Helps with water retention", "Pairs well with mobility"]
          },
          {
            name: "Lower-Back Reset",
            desc:
              "Targeted protocol for the lumbar area combining soft-tissue work, breathing and mobility drills for lasting relief.",
            bullets: ["Pain assessment", "Soft-tissue + mobilisation", "At-home micro-routine (5–7 min)"]
          }
        ]
      },
      pricing: {
        title: "Pricing",
        note:
          "Affordable recovery in Bern. Supplementary insurances may reimburse part of the cost (check your policy).",
        tiers: [
          { minutes: 45, price: 65, best: false },
          { minutes: 60, price: 80, best: true }
        ],
        packsTitle: "Packages",
        packs: [
          { name: "5-Session Pack (45 min)", price: 310, save: "Save CHF 15" },
          { name: "5-Session Pack (60 min)", price: 380, save: "Save CHF 20" }
        ],
        smallprint:
          "Prices in CHF. Tailored for Bern — accessible rates for sports and lymphatic massage."
      },
      about: {
        title: "About Nina",
        body:
          "I’m Nina, a Brazilian sports massage therapist with years on professional football (futebol) teams in Brazil. I bring pro-club standards to Bern — clear assessment, targeted techniques, and simple at-home routines so you feel better, faster.",
        badges: ["Portuguese / English / basic German", "Women-friendly space", "Athlete-tested methods"]
      },
      location: {
        title: "Studio & Hours",
        addressLabel: "Address",
        address: shared.address,
        hoursLabel: "Hours",
        hours: shared.hours,
        note: "Home/club visits available on request."
      },
      faq: {
        title: "FAQ",
        items: [
          { q: "What should I wear?", a: "Comfortable sportswear or normal clothing; towels and draping are provided." },
          { q: "Is it painful?", a: "Sports massage can be intense but always within your comfort zone; we adapt pressure to your goal." },
          { q: "Insurance coverage?", a: "Many supplementary plans cover part of massage costs. Ask your insurer about your policy." },
          { q: "Languages?", a: "Portuguese, English, and basic German." }
        ]
      },
      contact: {
        title: "Book or contact",
        sub: "Fastest way: WhatsApp message with your preferred time.",
        buttons: { call: "Call", email: "Email", wa: "WhatsApp" },
        placeholders: {
          phone: shared.phone,
          email: shared.email,
          wa: shared.waLink,
          instagram: shared.insta
        }
      },
      footer: {
        legal: "© "+new Date().getFullYear()+" Nina Massage Bern. All rights reserved.",
        meta: ["Impressum", "Privacy"]
      }
    },
    de: {
      nav: { services: "Leistungen", pricing: "Preise", about: "Über mich", faq: "FAQ", contact: "Kontakt" },
      hero: {
        eyebrow: "Sport- & Lymphdrainage in Bern",
        title: "Nina — Brasilianische Sport-Massagetherapeutin",
        subtitle:
          "Ehem. Therapeutin brasilianischer Profi-Teams. Spezialisiert auf Beine & unteren Rücken. Individuelle Regeneration für Athlet:innen und Alltagsheld:innen.",
        ctaBook: "Termin buchen",
        ctaWhatsApp: "WhatsApp"
      },
      trust: [
        "Brasilianische Profi-Fussballteams",
        "Bein- & Lenden-Spezialistin",
        "Manuelle Lymphdrainage",
        "Tiefengewebe & Faszien",
        "Taping & Mobility"
      ],
      services: {
        title: "Leistungen",
        items: [
          {
            name: "Sportmassage",
            desc:
              "Leistungsorientierte Behandlung zur Reduktion von Muskelkater, zur Mobilitätsverbesserung und schnelleren Erholung.",
            bullets: ["Tiefengewebe + Triggerpunkte", "Faszienarbeit", "Fokus Beine/Gluteus/Rücken", "Taping auf Wunsch"]
          },
          {
            name: "Manuelle Lymphdrainage",
            desc:
              "Sanfte, rhythmische Technik zur Unterstützung des Flüssigkeitshaushalts und zur Schwellungsreduktion.",
            bullets: ["Nach Verletzung/OP", "Zwischen Trainingsphasen", "Wasserhaushalt", "Kombiniert mit Mobility"]
          },
          {
            name: "Lower-Back Reset",
            desc:
              "Gezieltes Lendenwirbel-Protokoll mit Weichteiltechniken, Atmung und Mobility.",
            bullets: ["Anamnese", "Mobilisation", "Kurz-Routine für zuhause"]
          }
        ]
      },
      pricing: {
        title: "Preise",
        note:
          "Faire Erholung in Bern. Zusatzversicherungen erstatten oft einen Anteil (bitte Police prüfen).",
        tiers: [
          { minutes: 45, price: 65, best: false },
          { minutes: 60, price: 80, best: true }
        ],
        packsTitle: "Pakete",
        packs: [
          { name: "5er-Abo (45 Min)", price: 310, save: "CHF 15 sparen" },
          { name: "5er-Abo (60 Min)", price: 380, save: "CHF 20 sparen" }
        ],
        smallprint:
          "Preise in CHF. Angepasst für Bern — zugängliche Tarife für Sport- und Lymphdrainage-Massage."
      },
      about: {
        title: "Über Nina",
        body:
          "Ich bin Nina, brasilianische Sport-Massagetherapeutin mit Erfahrung in Profi-Fussballteams. Ich bringe Club-Standards nach Bern — klare Anamnese, gezielte Techniken und einfache Home-Routinen.",
        badges: ["Portugiesisch / Englisch / einfaches Deutsch", "Frauenfreundlicher Raum", "Im Leistungssport erprobt"]
      },
      location: {
        title: "Studio & Zeiten",
        addressLabel: "Adresse",
        address: shared.address,
        hoursLabel: "Zeiten",
        hours: shared.hours,
        note: "Haus/Club-Besuche auf Anfrage."
      },
      faq: {
        title: "FAQ",
        items: [
          { q: "Was soll ich anziehen?", a: "Bequeme Kleidung; Tücher & Abdeckung sind vorhanden." },
          { q: "Tut das weh?", a: "Sportmassage kann intensiv sein, bleibt aber in Ihrer Komfortzone." },
          { q: "Versicherung?", a: "Viele Zusatzversicherungen übernehmen einen Anteil." },
          { q: "Sprachen?", a: "Portugiesisch, Englisch, einfaches Deutsch." }
        ]
      },
      contact: {
        title: "Buchen & Kontakt",
        sub: "Am schnellsten per WhatsApp mit Wunschtermin.",
        buttons: { call: "Anrufen", email: "E‑Mail", wa: "WhatsApp" },
        placeholders: {
          phone: shared.phone,
          email: shared.email,
          wa: shared.waLink,
          instagram: shared.insta
        }
      },
      footer: {
        legal: "© "+new Date().getFullYear()+" Nina Massage Bern. Alle Rechte vorbehalten.",
        meta: ["Impressum", "Datenschutz"]
      }
    },
    pt: {
      nav: { services: "Serviços", pricing: "Preços", about: "Sobre", faq: "Dúvidas", contact: "Contato" },
      hero: {
        eyebrow: "Massagem Desportiva & Drenagem Linfática em Berna",
        title: "Nina — terapeuta brasileira de massagem esportiva",
        subtitle:
          "Ex-times profissionais no Brasil. Especialista em pernas e lombar. Recuperação sob medida para atletas e para quem sente dor.",
        ctaBook: "Agendar sessão",
        ctaWhatsApp: "WhatsApp"
      },
      trust: [
        "Times profissionais do Brasil",
        "Especialista em pernas & lombar",
        "Drenagem linfática manual",
        "Tecido profundo & fáscia",
        "Taping & mobilidade"
      ],
      services: {
        title: "Serviços",
        items: [
          {
            name: "Massagem Esportiva",
            desc:
              "Técnicas para reduzir dor muscular, melhorar mobilidade e acelerar a recuperação.",
            bullets: ["Tecido profundo + pontos gatilho", "Liberação miofascial", "Foco em pernas & glúteos", "Lombar"]
          },
          {
            name: "Drenagem Linfática Manual",
            desc:
              "Técnica suave que ajuda no equilíbrio de líquidos e na redução de inchaço — útil após lesões ou treinos pesados.",
            bullets: ["Pós-lesão/cirurgia", "Entre jogos/treinos", "Retenção de líquidos", "Combina com mobilidade"]
          },
          {
            name: "Reset Lombar",
            desc:
              "Protocolo direcionado para a lombar com tecidos moles, respiração e mobilidade.",
            bullets: ["Avaliação", "Mobilização", "Rotina curta para casa"]
          }
        ]
      },
      pricing: {
        title: "Preços",
        note:
          "Recuperação acessível em Berna. Planos suplementares podem reembolsar parte (verifique sua apólice).",
        tiers: [
          { minutes: 45, price: 65, best: false },
          { minutes: 60, price: 80, best: true }
        ],
        packsTitle: "Pacotes",
        packs: [
          { name: "Pacote 5 sessões (45 min)", price: 310, save: "Economize CHF 15" },
          { name: "Pacote 5 sessões (60 min)", price: 380, save: "Economize CHF 20" }
        ],
        smallprint:
          "Preços em CHF. Tarifas acessíveis para massagem esportiva e drenagem linfática."
      },
      about: {
        title: "Sobre a Nina",
        body:
          "Sou a Nina, terapeuta brasileira de massagem esportiva com anos em times profissionais no Brasil. Trago o padrão dos clubes para Berna — avaliação clara, técnicas precisas e rotinas simples em casa.",
        badges: ["Português / Inglês / Alemão básico", "Espaço acolhedor para mulheres", "Métodos validados no esporte"]
      },
      location: {
        title: "Estúdio & Horários",
        addressLabel: "Endereço",
        address: shared.address,
        hoursLabel: "Horários",
        hours: shared.hours,
        note: "Atendimento em domicílio/clubes sob consulta."
      },
      faq: {
        title: "Dúvidas Frequentes",
        items: [
          { q: "O que vestir?", a: "Roupas confortáveis; toalhas e cobertura incluídas." },
          { q: "Dói?", a: "Pode ser intenso, mas sempre no seu limite confortável." },
          { q: "Seguro saúde?", a: "Planos suplementares costumam reembolsar parte." },
          { q: "Idiomas?", a: "Português, Inglês e alemão básico." }
        ]
      },
      contact: {
        title: "Agendar ou falar",
        sub: "O mais rápido é enviar um WhatsApp com horário preferido.",
        buttons: { call: "Ligar", email: "E‑mail", wa: "WhatsApp" },
        placeholders: {
          phone: shared.phone,
          email: shared.email,
          wa: shared.waLink,
          instagram: shared.insta
        }
      },
      footer: {
        legal: "© "+new Date().getFullYear()+" Nina Massage Bern. Todos os direitos reservados.",
        meta: ["Impressum", "Privacidade"]
      }
    }
  }[lang];

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Heart className="h-5 w-5" />
            <span className="font-semibold">Nina Massage Bern</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:opacity-70">{copy.nav.services}</a>
            <a href="#pricing" className="hover:opacity-70">{copy.nav.pricing}</a>
            <a href="#about" className="hover:opacity-70">{copy.nav.about}</a>
            <a href="#faq" className="hover:opacity-70">{copy.nav.faq}</a>
            <a href="#contact" className="hover:opacity-70">{copy.nav.contact}</a>
          </nav>
          <div className="flex items-center gap-2">
            <select aria-label="Language" className="text-sm border rounded-md px-2 py-1 bg-white" value={lang} onChange={(e) => setLang(e.target.value)}>
              <option value="en">EN</option>
              <option value="de">DE</option>
              <option value="pt">PT</option>
            </select>
            <a href="#contact" className="hidden md:inline-block rounded-xl bg-neutral-900 text-white text-sm px-3 py-2 hover:opacity-90">{copy.hero.ctaBook}</a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase tracking-widest text-xs text-neutral-500">{copy.hero.eyebrow}</p>
            <h1 className="mt-2 text-3xl md:text-5xl font-semibold leading-tight">{copy.hero.title}</h1>
            <p className="mt-4 text-neutral-700 md:text-lg">{copy.hero.subtitle}</p>
            <div className="mt-6 flex gap-3">
              <a href="#contact" className="rounded-2xl bg-neutral-900 text-white px-5 py-3 text-sm md:text-base hover:opacity-90">{copy.hero.ctaBook}</a>
              <a href={copy.contact.placeholders.wa} target="_blank" className="rounded-2xl border px-5 py-3 text-sm md:text-base hover:bg-white">{copy.hero.ctaWhatsApp}</a>
            </div>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-neutral-700">
              {copy.trust.map((t, i) => (
                <li key={i} className="flex items-center gap-2"><Check className="h-4 w-4" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-3xl shadow-sm p-6 md:p-8 ring-1 ring-black/5">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-neutral-200 to-neutral-100 flex items-center justify-center text-center p-6">
              <div>
                <p className="text-sm uppercase tracking-wider text-neutral-600">Legs • Lower Back • Lymphatic</p>
                <h3 className="mt-2 text-2xl font-semibold">Pro-level recovery in Bern</h3>
                <p className="mt-2 text-neutral-600">Targeted techniques from Brazilian elite football adapted to your needs.</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 divide-x text-center text-sm">
              <div className="py-2"><p className="font-semibold">45–60</p><p className="text-neutral-600">min</p></div>
              <div className="py-2"><p className="font-semibold">CHF 65–80</p><p className="text-neutral-600">per session</p></div>
              <div className="py-2"><p className="font-semibold">Near Bern Zentrum</p><p className="text-neutral-600">Home/club visits on request</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">{copy.services.title}</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {copy.services.items.map((s) => (
              <article key={s.name} className="rounded-3xl border bg-white p-6 hover:shadow-sm transition">
                <h3 className="text-xl font-semibold">{s.name}</h3>
                <p className="mt-2 text-neutral-700">{s.desc}</p>
                <ul className="mt-4 space-y-1 text-sm text-neutral-700">
                  {s.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2 items-start"><Check className="h-4 w-4 mt-0.5" />{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-16 md:py-24 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">{copy.pricing.title}</h2>
          <p className="mt-2 text-neutral-700 max-w-3xl">{copy.pricing.note}</p>

          <div className="mt-8 grid md:grid-cols-4 gap-6">
            {copy.pricing.tiers.map((t) => (
              <div key={t.minutes} className={`rounded-3xl border p-6 bg-white ${t.best ? "ring-2 ring-neutral-900" : ""}`}>
                {t.best && <div className="mb-2 inline-block text-xs bg-neutral-900 text-white px-2 py-1 rounded-full">Popular</div>}
                <p className="text-sm text-neutral-600">{t.minutes} min</p>
                <p className="mt-1 text-2xl font-semibold">CHF {t.price}</p>
                <p className="mt-3 text-sm text-neutral-700">Legs, lower back, sports or lymphatic — tailored to your session goals.</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {copy.pricing.packs.map((p) => (
              <div key={p.name} className="rounded-3xl border p-6 bg-white">
                <p className="text-sm text-neutral-600">{copy.pricing.packsTitle}</p>
                <h3 className="text-xl font-semibold mt-1">{p.name}</h3>
                <p className="mt-2 text-2xl font-semibold">CHF {p.price}</p>
                <p className="mt-1 text-sm text-neutral-700">{p.save}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs whitespace-pre-line text-neutral-500">{copy.pricing.smallprint}</p>
        </div>
      </section>

      <section id="about" className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">{copy.about.title}</h2>
            <p className="mt-3 text-neutral-700">{copy.about.body}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {copy.about.badges.map((b) => (
                <span key={b} className="text-xs px-3 py-1 rounded-full bg-neutral-100 border">{b}</span>
              ))}
            </div>
            <ul className="mt-6 space-y-2 text-sm text-neutral-700">
              <li className="flex gap-2"><Star className="h-4 w-4 mt-0.5" /> 5‑star care philosophy: listen → assess → treat → teach.</li>
              <li className="flex gap-2"><Star className="h-4 w-4 mt-0.5" /> Evidence‑informed and athlete‑tested protocols.</li>
            </ul>
          </div>
          <div className="rounded-3xl border bg-neutral-50 p-6">
            <h3 className="font-semibold">{copy.location.title}</h3>
            <div className="mt-3 space-y-3 text-sm">
              <p className="flex gap-2 items-start"><MapPin className="h-4 w-4 mt-0.5" /> <span><strong>{copy.location.addressLabel}:</strong> {copy.location.address}</span></p>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2760.352!2d7.4375!3d46.9543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478e39c6a1234567%3A0x123456789abcdef!2sL%C3%A4nggassstrasse%2072%2C%203012%20Bern!5e0!3m2!1sen!2sch!4v00000000000"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <p className="flex gap-2 items-start"><Clock className="h-4 w-4 mt-0.5" /> <span><strong>{copy.location.hoursLabel}:</strong> {copy.location.hours}</span></p>
              <p className="text-neutral-600 text-xs">Home/club visits available on request.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-16 md:py-24 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">{copy.faq.title}</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {copy.faq.items.map((f) => (
              <div key={f.q} className="rounded-3xl border bg-white p-6">
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-2 text-neutral-700">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">{copy.contact.title}</h2>
            <p className="mt-2 text-neutral-700">{copy.contact.sub}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${copy.contact.placeholders.phone}`} className="inline-flex items-center gap-2 rounded-2xl border px-4 py-2 hover:bg-neutral-50"><Phone className="h-4 w-4" /> {copy.contact.buttons.call}</a>
              <a href={`mailto:${copy.contact.placeholders.email}`} className="inline-flex items-center gap-2 rounded-2xl border px-4 py-2 hover:bg-neutral-50"><Mail className="h-4 w-4" /> {copy.contact.buttons.email}</a>
              <a href={copy.contact.placeholders.wa} target="_blank" className="inline-flex items-center gap-2 rounded-2xl bg-neutral-900 text-white px-4 py-2 hover:opacity-90"><Phone className="h-4 w-4" /> {copy.contact.buttons.wa}</a>
              <a href={copy.contact.placeholders.instagram} target="_blank" className="inline-flex items-center gap-2 rounded-2xl border px-4 py-2 hover:bg-neutral-50"><Instagram className="h-4 w-4" /> Instagram</a>
            </div>
            <p className="mt-4 text-xs text-neutral-500">By booking you agree to the 24‑hour cancellation policy.\n\nMedical emergencies & pregnancy: please inform prior to your session.</p>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="rounded-3xl border bg-neutral-50 p-6 grid gap-4">
            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <label className="text-sm">Name</label>
                <input className="mt-1 w-full border rounded-xl px-3 py-2" placeholder="Your name" />
              </div>
              <div>
                <label className="text-sm">Email</label>
                <input type="email" className="mt-1 w-full border rounded-xl px-3 py-2" placeholder="you@email.com" />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <label className="text-sm">Phone</label>
                <input className="mt-1 w-full border rounded-xl px-3 py-2" placeholder="+41…" />
              </div>
              <div>
                <label className="text-sm">Preferred time</label>
                <input className="mt-1 w-full border rounded-xl px-3 py-2" placeholder="e.g., Tue 18:00" />
              </div>
            </div>
            <div>
              <label className="text-sm">Message</label>
              <textarea className="mt-1 w-full border rounded-xl px-3 py-2 min-h-[120px]" placeholder="Tell me about your goal (pain, performance, lymphatic, etc.)" />
            </div>
            <button className="rounded-2xl bg-neutral-900 text-white px-5 py-3 w-full md:w-auto">Send request</button>
            <p className="text-xs text-neutral-500">This demo form does not send emails — link it to your provider (e.g., Formspree, Airtable Forms, or your booking tool).</p>
          </form>
        </div>
      </section>

      <footer className="border-t bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 py-10 text-sm flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-6 justify-between">
          <p>© {new Date().getFullYear()} Nina Massage Bern. All rights reserved.</p>
          <div className="flex gap-4 text-neutral-600">
            <a className="hover:opacity-70" href="#">Impressum</a>
            <a className="hover:opacity-70" href="#">Privacy</a>
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HealthAndBeautyBusiness",
              name: "Nina Massage Bern",
              description: "Sports & lymphatic massage — legs and lower back specialist. Ex‑Brazilian pro football teams.",
              address: { "@type": "PostalAddress", streetAddress: "Länggassstrasse 72", addressLocality: "Bern", postalCode: "3012", addressCountry: "CH" },
              telephone: shared.phone,
              email: shared.email,
              url: "https://ninamassage.ch",
              openingHours: ["Mo-Fr 08:00-20:00", "Sa 09:00-14:00"],
              priceRange: "CHF 65-80",
              sameAs: [shared.insta]
            })
          }}
        />
      </footer>
    </main>
  );
}
