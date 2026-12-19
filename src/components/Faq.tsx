import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FAQS } from '../data/clinicData';

export function Faq() {
  const { lang } = useApp();
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const copy = {
    badge: {
      ar: 'الأسئلة الشائعة',
      en: 'FAQ',
    },
    title: {
      ar: 'إجابات واضحة لأكثر الأسئلة شيوعًا',
      en: 'Clear Answers to Common Questions',
    },
    subtitle: {
      ar: 'كل ما تحتاج معرفته قبل زيارتك لعيادة د. محمد ثروت عمارة حول العلاج، التعقيم، والمواعيد.',
      en: 'Everything you need to know before your visit—from pain-free care and sterilization to booking hours.',
    },
  };

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 sm:py-24 bg-surface"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-soft border border-brand/20 text-brand text-xs font-semibold mb-4">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.badge[lang]}</span>
          </div>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-4xl font-bold text-ink tracking-tight"
          >
            {copy.title[lang]}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ink-secondary">
            {copy.subtitle[lang]}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className={`surface-card rounded-2xl overflow-hidden transition-colors duration-200 ease-out ${
                  isOpen ? 'border-brand/40' : ''
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-start font-semibold text-ink hover:text-brand transition-colors duration-150 ease-out cursor-pointer"
                  >
                    <span className="text-base sm:text-lg leading-snug">
                      {item.question[lang]}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-150 ease-out ${
                        isOpen
                          ? 'bg-brand text-white'
                          : 'bg-surface-subtle text-ink-secondary'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ease-out ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 text-ink-secondary text-sm sm:text-base leading-relaxed border-t border-line/60">
                      {item.answer[lang]}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
