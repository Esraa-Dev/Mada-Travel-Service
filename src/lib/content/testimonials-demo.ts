import type { Locale } from '@/lib/i18n';
import type { TravelerTestimonial } from '@/components/home/TravelerTestimonials';

export const TESTIMONIALS_ARE_SAMPLES = true;

export const sampleTestimonials: Record<Locale, TravelerTestimonial[]> = {
  ar: [
    { id: 'sample-1', author: 'نموذج ١', trip: 'ماليزيا', quote: 'هنا يظهر رأي العميل عن رحلته في ماليزيا: الاستقبال في المطار، والسائق الذي يتحدث العربية، وترتيب الجولات يوماً بيوم.' },
    { id: 'sample-2', author: 'نموذج ٢', trip: 'بوكيت، تايلاند', quote: 'هنا يظهر رأي عميل عن إقامة الفيلا بمسبح خاص، وسرعة الرد على واتساب قبل الحجز وأثناء الرحلة.' },
    { id: 'sample-3', author: 'نموذج ٣', trip: 'لنكاوي', quote: 'هنا يظهر رأي عائلة عن الرحلة الداخلية إلى لنكاوي، وجولة المانغروف، والمساعدة في إيجاد مطاعم حلال قريبة.' },
    { id: 'sample-4', author: 'نموذج ٤', trip: 'بالي', quote: 'هنا يظهر رأي عميل عن البرنامج المخصص الذي جهّزه فريق مدى خلال 24 ساعة حسب ميزانيته ومواعيده.' },
    { id: 'sample-5', author: 'نموذج ٥', trip: 'بوكيت وبانكوك', quote: 'هنا يظهر رأي عميل عن التنقل بين المدينتين، والسيارة الخاصة في أيام الجولات، والدعم المتواصل بالعربية.' },
  ],
  en: [
    { id: 'sample-1', author: 'Sample 1', trip: 'Malaysia', quote: 'A customer’s review of their Malaysia trip will appear here: the airport welcome, the Arabic-speaking driver and the day-by-day tours.' },
    { id: 'sample-2', author: 'Sample 2', trip: 'Phuket, Thailand', quote: 'A customer’s review of their private-pool villa stay and our WhatsApp replies before and during the trip will appear here.' },
    { id: 'sample-3', author: 'Sample 3', trip: 'Langkawi', quote: 'A family’s review of the domestic flight to Langkawi, the mangrove tour and our help finding halal restaurants will appear here.' },
    { id: 'sample-4', author: 'Sample 4', trip: 'Bali', quote: 'A customer’s review of the custom program our team prepared within 24 hours around their budget and dates will appear here.' },
    { id: 'sample-5', author: 'Sample 5', trip: 'Phuket & Bangkok', quote: 'A customer’s review of travelling between the two cities, the private car on tour days and our Arabic-speaking support will appear here.' },
  ],
  fr: [
    { id: 'sample-1', author: 'Exemple 1', trip: 'Malaisie', quote: 'L’avis d’un client sur son voyage en Malaisie apparaîtra ici : l’accueil à l’aéroport, le chauffeur arabophone et les excursions jour après jour.' },
    { id: 'sample-2', author: 'Exemple 2', trip: 'Phuket, Thaïlande', quote: 'L’avis d’un client sur son séjour en villa avec piscine privée et nos réponses sur WhatsApp avant et pendant le voyage apparaîtra ici.' },
    { id: 'sample-3', author: 'Exemple 3', trip: 'Langkawi', quote: 'L’avis d’une famille sur le vol intérieur vers Langkawi, la sortie dans la mangrove et notre aide pour trouver des restaurants halal apparaîtra ici.' },
    { id: 'sample-4', author: 'Exemple 4', trip: 'Bali', quote: 'L’avis d’un client sur le programme sur mesure préparé par notre équipe en 24 heures selon son budget et ses dates apparaîtra ici.' },
    { id: 'sample-5', author: 'Exemple 5', trip: 'Phuket et Bangkok', quote: 'L’avis d’un client sur le trajet entre les deux villes, la voiture privée les jours d’excursion et notre assistance en arabe apparaîtra ici.' },
  ],
};
