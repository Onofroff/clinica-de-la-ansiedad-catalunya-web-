import { buildMetadata } from '@/lib/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // La consulta presencial está en Canet de Mar: el título ya no dice
  // "Psicoanalista Barcelona" (Barcelona aparece como zona atendida online).
  if (locale === 'ca') {
    return buildMetadata({
      title: "Teràpia en línia per a l'ansietat amb psicoanalista, per videotrucada",
      description: "Teràpia en línia per a l'ansietat i el pànic des de Barcelona, Girona, Lleida, Tarragona o qualsevol ciutat. Psicoanalista amb 30 anys d'experiència. En català i castellà.",
      path: '/terapia-online',
      keywords: [
        'teràpia en línia ansietat', 'teràpia online ansietat', 'psicoanalista en línia',
        'psicoterapeuta en línia Catalunya', 'teràpia online Barcelona', 'teràpia online Girona',
        'teràpia online Lleida', 'teràpia online Tarragona', 'teràpia online Maresme',
        'teràpia en català', 'crisis de pànic', 'depressió'
      ],
      lang: locale,
      catalan: true,
    });
  }
  return buildMetadata({
    title: 'Terapia online para la ansiedad · Entrevista gratuita 15 min',
    description: 'Terapia online para la ansiedad y el pánico, estés donde estés. Psicoanalista con más de 30 años de consulta, en castellano y catalán. Empieza con 15 minutos gratis.',
    path: '/terapia-online',
    keywords: [
      'terapia online ansiedad', 'terapia de ansiedad online', 'psicoanalista online',
      'terapia ansiedad videollamada', 'ansiedad generalizada', 'crisis de pánico',
      'depresión online', 'psicoanalista online España', 'terapia online Catalunya',
      'terapia online Barcelona', 'terapia online Girona', 'terapia online Lleida',
      'terapia online Tarragona', 'terapia online Maresme'
    ],
    lang: locale,
    catalan: true,
  });
}

export default function TerapiaOnlineLayout({ children }: { children: React.ReactNode }) {
  return children;
}
