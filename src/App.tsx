import { useEffect, useState } from 'react'
import Header from './components/Header'
import RestaurantCard from './components/RestaurantCard'
import { fetchRestaurants } from './data/restaurants'
import type { Restaurant } from './types/restaurant'

export default function App() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function loadRestaurants() {
      try {
        const data = await fetchRestaurants()
        if (isMounted) setRestaurants(data)
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    loadRestaurants()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="min-h-full">
      <Header />

      <main className="mx-auto max-w-5xl px-5 py-8 sm:py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="맛집 목록 불러오는 중">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-64 animate-pulse rounded-2xl bg-stone-200/60" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-stone-200/70 px-5 py-8 text-center text-xs text-stone-400">
        영업시간 · 매장 정보는 방문 시점에 따라 달라질 수 있으니 방문 전 최신 정보를 확인해 주세요.
      </footer>
    </div>
  )
}
