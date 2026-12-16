import { aiFeatures, aiExamples } from '@/data/content'

export function AISection() {
  return (
    <section id="ai" className="section-shell ai-section">
      <div className="ai-intro">
        <span className="eyebrow">الذكاء الاصطناعي في سريع</span>
        <h2>اسأل متجرك بالعربي، ويجاوبك من بياناته</h2>
        <p>
          ثلاث أدوات ذكية تعمل داخل البرنامج: محادثة مع بيانات المتجر، وتوقّع لما ستحتاج شراءه، وتنبيه على الأرقام غير المعتادة.
          أسئلة التجربة تعمل مباشرة بعد التثبيت، بلا مفتاح ولا إعداد.
        </p>
        <div className="ai-grid">
          {aiFeatures.map(([title, description, stat]) => (
            <article className="ai-card glass-card" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
              <strong>{stat}</strong>
            </article>
          ))}
        </div>
      </div>

      <div className="ai-chat glass-card" aria-label="أمثلة أسئلة وأجوبة">
        <div className="ai-chat-head">
          <span className="mini-mark" />
          <b>اسأل بياناتك</b>
          <small>أمثلة حقيقية من متجر تجريبي</small>
        </div>
        <div className="ai-messages">
          {aiExamples.map(([question, answer]) => (
            <div className="ai-pair" key={question}>
              <p className="ai-question">{question}</p>
              <p className="ai-answer">{answer}</p>
            </div>
          ))}
        </div>
        <p className="ai-note">
          النموذج يكتب الاستعلام فقط، والحساب يتم على جهاز المتجر بصلاحية قراءة. أرقام المتجر لا تُرسل للخدمة.
        </p>
      </div>
    </section>
  )
}
