/**
 * 맛집 한 곳의 데이터 모델.
 * 화면(컴포넌트)과 데이터를 분리하기 위해 타입을 별도 파일로 둔다.
 */
export interface Restaurant {
  /** 목록 내 고유 id */
  id: number
  /** 원본 자료 기준 순위 (1~10) */
  rank: number
  /** 상호명 (한글) */
  name: string
  /** 상호명 (현지 표기, 검색 시 활용) */
  nameLocal: string
  /** 주소 (현지 표기 기준) */
  address: string
  /** 카드에 바로 노출되는 핵심 설명 (원본 제공자료 기준) */
  highlights: string[]
  /** 영업시간 - 라벨 버튼 클릭 시 팝업으로 노출 */
  hours: string
  /** 방문 꿀팁 - 원본 자료에 없는 추가 정보, 팝업으로 노출 */
  tips: string[]
  /** 고덕지도(아마프) 링크 - 새 창으로 열림 */
  mapUrl: string
}
