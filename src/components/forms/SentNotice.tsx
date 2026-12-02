import type { Locale} from'@/lib/i18n';

/** Shown after the WhatsApp hand-off. States plainly that the visitor sends the message from WhatsApp. */
export function SentNotice({ link, locale, expectation, onReset, tone = 'light' }: { link: string; locale: Locale,expectation: string; onReset: () => void; tone?: 'light' | 'dark' }) {
  const T = (ar: string, en: string, fr: string) => (locale === 'ar' ? ar : locale === 'fr' ? fr : en);
  return (
    <div role="status" className={`border-s-2 border-mada-gold py-2 ps-5 ${tone === 'dark' ? 'text-white' : ''}`}>
      <p className="text-lg font-semibold">{T('تم تجهيز رسالتك في واتساب', 'Your WhatsApp message is ready', 'Votre message WhatsApp est prêt')}</p>
      <p className={`mt-2 text-sm ${tone === 'dark' ? 'text-slate-light' : 'text-slate'}`}>
        {T(
          'اضغط «إرسال» داخل واتساب لإتمام الطلب. لم يتم حفظ بياناتك على هذا الموقع.',
          'Press “Send” inside WhatsApp to complete your request. Your details were not stored on this website.',
          'Appuyez sur « Envoyer » dans WhatsApp pour finaliser votre demande. Vos informations ne sont pas enregistrées sur ce site.',
        )}
      </p>
      <p className="mt-2 text-sm text-cyan-deep">{expectation}</p>
      <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
        <a href={link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
          {T('لم يُفتح واتساب؟ افتحه من هنا', 'WhatsApp didn’t open? Open it here', 'WhatsApp ne s’est pas ouvert ? Ouvrez-le ici')}
        </a>
        <button type="button" onClick={onReset} className="opacity-70 hover:opacity-100">
          {T('تعديل الطلب', 'Edit request', 'Modifier la demande')}
        </button>
      </div>
    </div>
  );
}
