import { useEffect } from "react";

const AboutPage = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <main dir="rtl" className="min-h-screen bg-white text-gray-800 font-[Cairo,sans-serif]">
      {/* ============= HERO SECTION ============= */}
      <section className="relative w-full">
        {/* الحاوية: ارتفاع مرن بـ min-height بدل h-[clamp()] */}
        <div
          className="
            relative w-full
            min-h-[700px] md:min-h-[800px] lg:min-h-[900px]
            flex items-center
            overflow-hidden
          "
        >
          {/* الصورة الخلفية - محركة لأسفل عبر translate-y + scale */}
          <img
            src="/images/about-hero.jpg"
            alt="عيادة الأسنان"
            className="
              absolute inset-0 w-full h-full
              object-cover
              object-center
              translate-y-12
              scale-110
              z-0
            "
          />

          {/* طبقة تعتيم فوق الصورة لتحسين وضوح النص */}
          <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/40 to-black/10 z-10" />

          {/* محتوى الهيرو */}
          <div className="relative z-20 container mx-auto px-6 md:px-12 max-w-6xl py-16">
            <div className="max-w-2xl text-white">
              <span className="inline-block mb-4 px-4 py-1 rounded-full bg-white/15 backdrop-blur-sm text-sm tracking-wide">
                من نحن
              </span>

              <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                رعاية أسنان متكاملة <br />
                بأحدث التقنيات و<span className="text-teal-300">أيدٍ خبيرة</span>
              </h1>

              <p className="text-base md:text-lg text-white/85 leading-relaxed mb-8">
                في عيادتنا نؤمن أن الابتسامة الصحية تبدأ بالثقة. نقدم لك تجربة
                علاجية مريحة وآمنة باستخدام أحدث الأجهزة وأفضل الخامات، مع فريق
                طبي متخصص يهتم بأدق التفاصيل.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="/contact"
                  className="px-7 py-3 rounded-full bg-teal-500 hover:bg-teal-600 transition-colors font-semibold text-white shadow-lg shadow-teal-500/30"
                >
                  احجز موعدك
                </a>
                <a
                  href="/services"
                  className="px-7 py-3 rounded-full border border-white/60 hover:bg-white/10 transition-colors font-semibold text-white"
                >
                  خدماتنا
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============= STATS SECTION ============= */}
      <section className="container mx-auto px-6 md:px-12 max-w-6xl -mt-12 relative z-30">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
          {[
            { num: "+15", label: "سنة خبرة" },
            { num: "+5000", label: "مريض سعيد" },
            { num: "+12", label: "طبيب متخصص" },
            { num: "99%", label: "نسبة رضا" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl md:text-3xl font-extrabold text-teal-600">
                {s.num}
              </div>
              <div className="text-sm text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ============= STORY SECTION ============= */}
      <section className="container mx-auto px-6 md:px-12 max-w-6xl py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <span className="text-teal-600 font-semibold text-sm tracking-wider">
              قصتنا
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-6 leading-snug">
              بدأنا بحلم بسيط: <br />
              ابتسامة صحية للجميع
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              تأسست العيادة منذ أكثر من خمسة عشر عامًا بهدف تقديم رعاية أسنان
              عالية الجودة في بيئة مريحة وآمنة. منذ اليوم الأول، كان شغفنا هو
              مساعدة المرضى على استعادة ثقتهم بابتساماتهم.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              اليوم، نفخر بفريق من نخبة الأطباء والمتخصصين، ونستخدم أحدث
              التقنيات الرقمية في التشخيص والعلاج لنضمن لك تجربة دقيقة وغير
              مؤلمة.
            </p>
            <ul className="space-y-3">
              {[
                "تعقيم كامل وفق المعايير العالمية",
                "أجهزة تشخيص رقمية حديثة",
                "خطط علاجية مخصصة لكل مريض",
                "متابعة ما بعد العلاج",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center text-sm font-bold">
                    ✓
                  </span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <img
              src="/images/about-story.jpg"
              alt="فريق العيادة"
              className="rounded-2xl shadow-xl w-full h-[420px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-teal-600 text-white rounded-2xl p-6 shadow-xl hidden md:block">
              <div className="text-3xl font-extrabold">+15</div>
              <div className="text-sm opacity-90">سنة من الثقة</div>
            </div>
          </div>
        </div>
      </section>

      {/* ============= VALUES SECTION ============= */}
      <section className="bg-gray-50 py-20 md:py-28">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-teal-600 font-semibold text-sm tracking-wider">
              قيمنا
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-4">
              لماذا تختارنا؟
            </h2>
            <p className="text-gray-600">
              نلتزم بتقديم أعلى معايير الجودة والرعاية في كل خطوة من رحلتك
              العلاجية.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "خبرة واسعة",
                desc: "فريق من الأطباء المتخصصين بخبرة تفوق 15 عامًا في جميع تخصصات طب الأسنان.",
                icon: "🦷",
              },
              {
                title: "تقنيات حديثة",
                desc: "أجهزة تصوير رقمي، ليزر، وتقنيات علاجية متطورة تضمن نتائج دقيقة ونتائج أسرع.",
                icon: "⚙️",
              },
              {
                title: "راحة المريض",
                desc: "بيئة هادئة ومريحة، وخطط علاجية مدروسة تناسب حالتك وميزانيتك.",
                icon: "❤️",
              },
              {
                title: "تعقيم صارم",
                desc: "نطبق أعلى معايير التعقيم العالمية للحفاظ على سلامتك في كل زيارة.",
                icon: "🛡️",
              },
              {
                title: "أسعار واضحة",
                desc: "شفافية كاملة في التسعير بدون أي تكاليف خفية، مع خطط تقسيط مرنة.",
                icon: "💳",
              },
              {
                title: "متابعة مستمرة",
                desc: "نتابع حالتك بعد العلاج ونقدم لك الإرشادات اللازمة للحفاظ على النتائج.",
                icon: "📞",
              },
            ].map((v, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============= CTA SECTION ============= */}
      <section className="container mx-auto px-6 md:px-12 max-w-6xl py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-teal-600 to-teal-500 p-10 md:p-16 text-center text-white shadow-2xl">
          <h2 className="text-2xl md:text-4xl font-extrabold mb-4">
            جاهز لابتسامة جديدة؟
          </h2>
          <p className="text-white/90 mb-8 max-w-xl mx-auto">
            احجز استشارتك المجانية اليوم ودع فريقنا يضع لك خطة علاجية تناسب
            احتياجاتك.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 rounded-full bg-white text-teal-600 font-bold hover:bg-gray-100 transition-colors shadow-lg"
          >
            احجز موعد
          </a>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;