# CLAUDE.md

## نبذة عن المشروع
هذا المتجر موجَّه للبيع في **دول أفريقيا**، وطريقة الدفع فيه **الدفع عند الاستلام (COD)** فقط.

## القواعد الإلزامية

### 1. Mobile First
- يعتمد المتجر هيكل **Mobile First**: نصمّم أولاً لشاشة الموبايل، ثم نتوسع إلى الشاشات الأكبر.
- في صفحة المنتج تأتي **الصورة والعنوان في البداية** (أعلى الصفحة)، قبل أي محتوى آخر.
- يأتي بعدهما السعر وزر الطلب ونموذج الدفع عند الاستلام، ثم باقي المحتوى (الوصف، بلوكات صفحة الهبوط، العروض).
- ممنوع أي تمرير أفقي في الصفحة على الموبايل.

### 2. المعاينة عبر Playwright MCP قبل اعتماد أي تصميم
- **يُمنع اعتماد أي تصميم أو تعديل واجهة دون معاينته أولاً عبر Playwright MCP.**
- المعاينة تكون بمقاس موبايل أولاً (مثلاً 390×844)، ثم بمقاس أكبر للتأكد.
- يجب التقاط لقطة شاشة والتحقق من أن الصورة والعنوان ظاهران في البداية وأن النموذج وزر الطلب يعملان.
- لا تُعتبر المهمة منتهية قبل إتمام هذه المعاينة وذكر نتيجتها.

## ملاحظات تقنية
- الخادم: Node.js (`server.js`) والواجهة في `public/`. البيانات تُحفظ في `data/` (قرص دائم على Render).
- الأسعار بعملة كل دولة، ومنتجات وتصنيفات كل دولة مستقلة.
- الدول الفرنكوفونية تعرض النسخة الفرنسية من المنتج (حقول `*Fr`)، والدول الناطقة بالإنجليزية لا تتغير.
## Model Routing & Token Saving Rules
- Use Opus only for complex architecture planning, deep debugging, or multi-file refactors.
- Use Sonnet for normal coding, UI edits, and checkout/country page updates.
- Use Haiku (or sub-agents with haiku) for simple searches, file lookups, translations, text edits, and git commands.
- Be concise: show only diffs/changed lines before editing, no long explanations.
- Never re-read unchanged files or scan the full project unless asked.