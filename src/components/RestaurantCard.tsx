import { useState } from 'react'
import type { Restaurant } from '../types/restaurant'
import InfoModal from './InfoModal'
import MapLinkButton from './MapLinkButton'

interface RestaurantCardProps {
  restaurant: Restaurant
}

const ClockIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </svg>
)

const BulbIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.5.4.8 1 .8 1.6v.5h5.4v-.5c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3Z" />
  </svg>
)

/**
 * 맛집 한 곳을 보여주는 카드.
 * 영업시간 / 꿀팁은 라벨 버튼 → 팝업으로, 지도는 별도 아이콘 버튼(새 창)으로 분리한다.
 */
export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const [openModal, setOpenModal] = useState<'hours' | 'tips' | null>(null)

  return (
    <article className="group flex flex-col gap-4 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-card transition-shadow hover:shadow-cardHover sm:p-6">
      <header className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">
          {restaurant.rank}
        </span>
        <div className="min-w-0">
          <h2 className="truncate text-lg font-bold text-stone-900 sm:text-xl">{restaurant.name}</h2>
          <p className="truncate text-sm text-stone-400">{restaurant.nameLocal}</p>
        </div>
      </header>

      <p className="text-sm leading-relaxed text-stone-500">{restaurant.address}</p>

      <ul className="flex flex-col gap-1.5 border-t border-stone-100 pt-4 text-[15px] leading-relaxed text-stone-700">
        {restaurant.highlights.map((line) => (
          <li key={line} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-400" aria-hidden="true" />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4">
        <button
          type="button"
          onClick={() => setOpenModal('hours')}
          className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3.5 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-200 active:scale-[0.97]"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3.5 2" />
          </svg>
          영업시간
        </button>

        <button
          type="button"
          onClick={() => setOpenModal('tips')}
          className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-2 text-sm font-medium text-amber-700 transition-colors hover:bg-amber-100 active:scale-[0.97]"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.5.4.8 1 .8 1.6v.5h5.4v-.5c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3Z" />
          </svg>
          꿀팁
        </button>

        <div className="ml-auto">
          <MapLinkButton url={restaurant.mapUrl} restaurantName={restaurant.name} />
        </div>
      </div>

      <InfoModal
        isOpen={openModal === 'hours'}
        onClose={() => setOpenModal(null)}
        title={`${restaurant.name} 영업시간`}
        icon={ClockIcon}
        accent="brand"
      >
        <p className="whitespace-pre-line">{restaurant.hours}</p>
      </InfoModal>

      <InfoModal
        isOpen={openModal === 'tips'}
        onClose={() => setOpenModal(null)}
        title={`${restaurant.name} 꿀팁`}
        icon={BulbIcon}
        accent="amber"
      >
        <ul className="flex flex-col gap-2.5">
          {restaurant.tips.map((tip) => (
            <li key={tip} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-400" aria-hidden="true" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </InfoModal>
    </article>
  )
}
