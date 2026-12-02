export function CategoryIcon({ icon }: { icon: 'earthquake' | 'fire' }) {
  if (icon === 'fire') {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" className="h-10 w-10 text-orange-600">
        <path
          fill="currentColor"
          d="M25.8 4.5c1.2 6.8 4.8 10.2 8.1 14.1 3.1 3.7 5.6 7.1 5.6 12A15.5 15.5 0 0 1 24 46a15.5 15.5 0 0 1-15.5-15.4c0-6.3 3.2-10.4 6.5-14.2 2.5-3 5-5.5 5.7-9.6.2-1.2 1.8-1.5 2.5-.5 1.4 2 2 4.2 2.1 6.5.1 2.8 2.2 3.1 3.2 1.2.9-1.7.5-4.9-1.1-8.2-.5-1.1-.4-2.4.5-3.1.7-.5 1.7-.3 2 .8Z"
        />
        <path
          fill="#fed7aa"
          d="M24 41c-5 0-8.6-3.6-8.6-8.2 0-3.8 2.4-6.2 4.8-8.8 1.8-2 3.5-3.9 4.3-6.5 2.4 2.7 4.5 4.7 6.1 7 1.5 2.2 2.6 4.4 2.6 6.7 0 5.2-3.9 9.8-9.2 9.8Z"
        />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="h-10 w-10 text-sky-700">
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
        d="M4 27h7l4-12 6 22 5-17 4 7h14"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="3"
        d="M10 38h28M14 43h20"
        opacity=".55"
      />
    </svg>
  );
}
