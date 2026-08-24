/**
 * 페이지 상단 소개 영역. 화면 구성 요소를 App/데이터와 분리하기 위한 별도 컴포넌트.
 */
export default function Header() {
  return (
    <header className="border-b border-stone-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-5xl px-5 py-10 text-center sm:py-14">
        <p className="text-sm font-semibold tracking-wide text-brand-500">SHANGHAI FOOD GUIDE</p>
        <h1 className="mt-2 text-3xl font-extrabold text-stone-900 sm:text-4xl">
          상하이 맛집 <span className="text-brand-500">BEST 10</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-stone-500 sm:text-base">
          현지에서 검증된 상하이 맛집 10곳. 영업시간과 꿀팁은 버튼을 눌러 확인하고,
          지도 아이콘으로 위치를 새 창에서 바로 확인해 보세요.
        </p>
      </div>
    </header>
  )
}
