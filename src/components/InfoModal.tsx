import { useEffect } from 'react'

interface InfoModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  icon: React.ReactNode
  accent: 'amber' | 'brand'
  children: React.ReactNode
}

/**
 * 영업시간 / 꿀팁 정보를 보여주는 공용 레이어 팝업.
 * ESC 키, 배경 클릭, 닫기 버튼으로 닫을 수 있다.
 */
export default function InfoModal({ isOpen, onClose, title, icon, accent, children }: InfoModalProps) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const accentClasses = accent === 'amber' ? 'bg-amber-100 text-amber-600' : 'bg-brand-100 text-brand-600'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-end justify-center bg-stone-900/40 p-0 backdrop-blur-[2px] animate-fade-in sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md animate-pop-in rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${accentClasses}`}>
              {icon}
            </span>
            <h3 className="text-lg font-bold text-stone-800">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="-m-1 rounded-full p-1 text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-600"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="text-[15px] leading-relaxed text-stone-600">{children}</div>
      </div>
    </div>
  )
}
