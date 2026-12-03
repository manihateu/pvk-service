"use client";

import { contacts } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="bg-canvas py-24 sm:py-32">
      <div className="container-apple">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <p className="text-[12px] font-medium tracking-[0.08em] text-accent uppercase">Контакты</p>
            <h2 className="section-title mt-4 text-balance text-ink">
              Получите бесплатную консультацию.
            </h2>
            <p className="section-lead mt-5 max-w-[520px] text-ink-muted">
              Свяжемся с вами в течение 10 минут для уточнения деталей по вашему объекту.
            </p>

            <div className="mt-12 space-y-0">
              {[
                { label: "Телефон", value: contacts.phone, href: contacts.phoneHref },
                { label: "Email", value: contacts.email, href: `mailto:${contacts.email}` },
                { label: "Адрес", value: contacts.address },
                { label: "Режим работы", value: contacts.hours },
              ].map((item, i) => (
                <div key={item.label} className={`flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-8 ${i !== 0 ? "hairline-t" : ""}`}>
                  <span className="w-32 shrink-0 text-[12px] tracking-[0.04em] text-ink-faint uppercase">{item.label}</span>
                  {item.href ? (
                    <a href={item.href} className="text-[17px] text-ink transition-colors hover:text-accent">
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-[17px] text-ink">{item.value}</span>
                  )}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              className="rounded-[28px] bg-parchment p-7 sm:p-10"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="space-y-5">
                <Field label="Имя" name="name" placeholder="Ваше имя" autoComplete="name" />
                <Field label="Телефон" name="phone" placeholder="+7 (___) ___-__-__" autoComplete="tel" inputMode="tel" />
                <div>
                  <label htmlFor="message" className="mb-2 block text-[12px] tracking-[0.04em] text-ink-faint uppercase">
                    Сообщение
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Опишите задачу"
                    className="w-full resize-none rounded-[14px] border border-transparent bg-white px-4 py-3.5 text-[16px] text-ink outline-none transition placeholder:text-ink-faint/70 focus:border-accent/40 focus:ring-4 focus:ring-accent/10"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-7 w-full rounded-full bg-accent px-7 py-3.5 text-[17px] font-medium text-white transition-all hover:bg-accent-hover active:scale-[0.985]"
              >
                Отправить заявку
              </button>
              <p className="mt-4 text-center text-[12px] leading-[1.5] text-ink-faint">
                Нажимая кнопку, вы даете согласие на обработку персональных данных.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const id = props.id ?? props.name;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[12px] tracking-[0.04em] text-ink-faint uppercase">
        {label}
      </label>
      <input
        id={id}
        {...props}
        className="w-full rounded-[14px] border border-transparent bg-white px-4 py-3.5 text-[16px] text-ink outline-none transition placeholder:text-ink-faint/70 focus:border-accent/40 focus:ring-4 focus:ring-accent/10"
      />
    </div>
  );
}
