interface MapLinkButtonProps {
  url: string
  restaurantName: string
}

/**
 * 고덕지도(아마프) 링크 전용 버튼.
 * 클릭 시 현재 창을 이동시키지 않고 새 탭으로 연다.
 */
export default function MapLinkButton({ url, restaurantName }: MapLinkButtonProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${restaurantName} 고덕지도에서 보기 (새 창으로 열림)`}
      className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-2 text-sm font-medium text-brand-600 transition-colors hover:bg-brand-100 active:scale-[0.97]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-4 w-4 shrink-0"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.4" />
      </svg>
      고덕지도
    </a>
  )
}
