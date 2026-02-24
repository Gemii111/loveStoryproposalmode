# LoveStory — Proposal Mode

Landing page عاطفية وتفاعلية لطلب الجواز (Proposal) أو دعوة الفرح. العريس يبعتها كـ link للبنت، وتبدأ الرحلة من أول رسالة لحد "Will you marry me?" وزر **Yes** مع Confetti ومرحلة احتفال.

---

## التشغيل

```bash
npm install
npm run dev
```

افتح [http://localhost:3000](http://localhost:3000).

- **الصفحة الرئيسية**: روابط الديمو
- **Demo علي ونور**: [http://localhost:3000/ali-nour](http://localhost:3000/ali-nour)
- **Demo عام**: [http://localhost:3000/demo](http://localhost:3000/demo)
- **لينك سري (مثال)**: أي مسار يعمل، مثلاً `/sara` أو `/omar-laila` — يتم تخصيص الاسم تلقائياً من الـ slug. للـ Secret Unlock استخدم: `?unlock=true` عند تفعيل `unlockRequired` في بيانات الـ Story.
- **Admin (مخفي)**: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## رحلة المستخدم — Proposal Mode

1. **شاشة سوداء** → موسيقى (إن وُجدت) + نص: "I want to tell you a story…" + Scroll ↓
2. **أول رسالة** — محادثة بأسلوب Messenger/WhatsApp مع توقيت ظهور
3. **Moments** — صور وذكريات مع أنيميشن ناعم
4. **القسم الأخير** — "اسمها... Will you marry me?" + أزرار **Yes** / Think again 😄
5. **بعد Yes** — Confetti، أيقونة خاتم، ثم فيديو المفاجأة (إن وُجد)

---

## الستاك

- **Next.js** (App Router), **TypeScript**, **Tailwind CSS**
- **Framer Motion** للأنيميشن
- **canvas-confetti** عند الضغط على Yes
- **Audio**: مكون `AudioPlayer` جاهز لربط `musicUrl` في الـ Story (HTML5 أو Howler لاحقاً)

---

## التخصيص والـ AI (لاحقاً)

- الـ AI يساعد العريس في كتابة الـ Story (نصوص، ترتيب السكاشن، اقتراح موسيقى).
- الـ Admin يتوسع: وقت فتح الصفحة، تغيير نص السؤال، رفع فيديو، Analytics (فتح الصفحة / ضغط Yes).

---

## Viral Loop

في آخر كل صفحة Proposal/دعوة:

> Made with **LoveStory** — *Create yours*

كل فيديو Proposal ينشر على السوشيال = لينك للموقع = فرصة عميل جديد.

---

## هيكل المشروع (مختصر)

- `src/app/` — الصفحات (الرئيسية، `[slug]` للـ Proposal، `admin`)
- `src/components/proposal/` — Hero، FirstMessage، Moments، Final، Celebration، AudioPlayer
- `src/data/stories.ts` — بيانات الديمو (علي ونور + demo) ووظيفة `getStoryBySlug(slug)`
- `src/types/proposal.ts` — أنواع TypeScript للـ Story والـ Chat والـ Moments
