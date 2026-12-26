const paths = {
  home: 'M3.5 9 10 3.5 16.5 9v7a1 1 0 0 1-1 1h-3.7v-4.6H8.2V17H4.5a1 1 0 0 1-1-1z',
  cards:
    'M8.3 3h5.9A1.8 1.8 0 0 1 16 4.800v8.900a1.8 1.8 0 0 1-1.8 1.800H8.300a1.8 1.8 0 0 1-1.8-1.800V4.800A1.8 1.8 0 0 1 8.3 3zM4 6v9.200a2 2 0 0 0 2 2h6.5',
  book: 'M4 4.600A1.6 1.6 0 0 1 5.6 3H16v11.500H5.600A1.6 1.6 0 0 0 4 16.100zM4 16a1.5 1.5 0 0 0 1.6 1.400H16v-3',
  tag: 'M3.5 3.500h6l7 7-6 6-7-7zM7 7h.01',
  chart: 'M4 16.500V10M10 16.500v-13M16 16.500V7',
  user: 'M13.2 7a3.2 3.2 0 1 1-6.4 0 3.2 3.2 0 0 1 6.4 0zM3.8 17c.7-3.3 3.2-4.8 6.2-4.800s5.5 1.5 6.2 4.8',
  plus: 'M10 4v12M4 10h12',
  search: 'M14 9A5 5 0 1 1 4 9a5 5 0 0 1 10 0zM13 13l3.5 3.5',
  sound:
    'M3.5 8v4h2.700l3.8 3V5L6.2 8zM13 7.500a3.5 3.5 0 0 1 0 5M15 5.200a6.5 6.5 0 0 1 0 9.6',
  filter: 'M3.5 6h13M6 10h8M8.5 14h3',
  sliders: 'M3 6.500h7M15 6.500h2M3 13.500h2M10 13.500h7M15 6.500a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM10 13.500a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',
  close: 'M5 5l10 10M15 5 5 15',
  back: 'M12 4.5 6.5 10l5.5 5.5',
  next: 'M8 4.5 13.5 10 8 15.5',
  trash: 'M4 5.500h12M8 5.500v-2h4v2M5.5 5.500l.7 11h7.600l.7-11',
  chevron: 'm6.5 8.500 3.5 3.5 3.5-3.5',
  check: 'm4.500 10.500 3.5 3.5 7.500-8',
  more: 'M5 10h.01M10 10h.01M15 10h.01',
}

export type IconName = keyof typeof paths

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <path d={paths[name]} strokeWidth={name === 'more' ? 2.4 : undefined} />
    </svg>
  )
}
