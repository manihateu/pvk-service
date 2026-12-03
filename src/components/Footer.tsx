import { contacts } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-parchment pt-16 pb-10 text-[12px] text-ink-muted">
      <div className="container-apple">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="text-[15px] font-semibold tracking-[-0.02em] text-ink">ПВК-Сервис</div>
            <p className="mt-3 max-w-[240px] leading-[1.6] text-ink-faint">
              Инженерное комьюнити, проверенное временем. Проектирование, монтаж и обслуживание инженерных систем.
            </p>
          </div>
          <div>
            <div className="font-semibold text-ink">Навигация</div>
            <ul className="mt-3 space-y-2.5">
              {[
                ["Услуги", "#services"],
                ["Проекты", "#projects"],
                ["Почему мы", "#advantages"],
                ["Контакты", "#contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="transition-colors hover:text-ink">{label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-semibold text-ink">Контакты</div>
            <ul className="mt-3 space-y-2.5">
              <li><a href={contacts.phoneHref} className="hover:text-ink transition-colors">{contacts.phone}</a></li>
              <li><a href={`mailto:${contacts.email}`} className="hover:text-ink transition-colors">{contacts.email}</a></li>
              <li className="text-ink-faint">{contacts.address}</li>
              <li className="text-ink-faint">{contacts.hours}</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-ink">Реквизиты</div>
            <ul className="mt-3 space-y-2.5 text-ink-faint">
              <li>{contacts.company}</li>
              <li>ОГРН: {contacts.ogrn}</li>
              <li>ИНН: {contacts.inn}</li>
            </ul>
          </div>
        </div>

        <div className="hairline-t mt-12 flex flex-col gap-3 pt-6 text-[11px] text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ПВК-Сервис. Все права защищены.</p>
          <div className="flex gap-4">
            <a href="https://pvk-service.com/privacy" className="hover:text-ink transition-colors">Политика конфиденциальности</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
