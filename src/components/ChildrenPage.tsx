import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ChildrenGallery } from './ChildrenGallery';

export function ChildrenPage() {
  const { lang, isRtl, navigateTo } = useApp();
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  return (
    <div className="bg-surface">
      <section className="border-b border-line bg-surface-subtle/50 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-xs font-bold text-brand transition-colors hover:bg-brand-soft"
          >
            <BackArrow className="h-4 w-4" aria-hidden="true" />
            <span>{lang === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}</span>
          </button>

          <div className="mt-6 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              {lang === 'ar' ? 'رعاية هادئة وآمنة' : 'Calm & Gentle Care'}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-5xl">
              {lang === 'ar' ? 'جميع صور الأطفال' : 'All Children Photos'}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              {lang === 'ar'
                ? 'مجموعة لحظات رعاية أطفال الهادئة داخل عيادة د. محمد ثروت عمارة.'
                : 'A collection of calm pediatric care moments at Dr. Mohamed Tharwat Dental Care.'}
            </p>
          </div>
        </div>
      </section>

      <ChildrenGallery standalone />
    </div>
  );
}
