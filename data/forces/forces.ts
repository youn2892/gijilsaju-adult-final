/**
 * 화면에 나오는 힘 글 — 모두 이 파일에서만 고칩니다.
 * 정의문은 기질등대 그래프 확정본의 "다섯 가지 힘" 문구 그대로이며, 낱말 하나도 바꾸지 않습니다.
 *
 * 결과 연결: 60갑자 → 기질 구분(내부) → 아래 다섯 가지 힘 이름.
 *   (블로그와 같은 연결: 바람형=주도성, 돌봄형=표현력, 숨은리더형=완성력, 리드형=수행력, 햇살형=사고력)
 */
import type { TemperamentKey } from "@/data/temperament/gapja-temperament-map";

export type ForceKey = "initiative" | "expression" | "completion" | "performance" | "thinking";

export interface Force {
  /** 주소·공유에 쓰는 영문 키 */
  key: ForceKey;
  /** 화면에 나오는 이름 */
  name: string;
  /** 정의문 (확정본 그대로) */
  definition: string;
  /** 설명 (2026-12-23 확정안 그대로) */
  oneLiner: string;
  /** 키워드 칩 (2026-12-23 확정안 그대로) */
  keywords: string[];
  /** 힘 이름 글자와 강조 글자에만 쓰는 색 (기질등대 그래프 차트 파일의 값) */
  color: string;
  /** 자세히 알아보기 — 해당 힘 블로그 글 */
  blogUrl: string;
}

/** 첫 화면 점·표시 순서 */
export const FORCE_ORDER: ForceKey[] = ["initiative", "expression", "completion", "performance", "thinking"];

export const FORCES: Record<ForceKey, Force> = {
  initiative: {
    key: "initiative",
    name: "주도성",
    definition: "사람들과 대등하게 협력하는 힘, 또는 경쟁이 필요한 순간에 힘껏 밀고 나가는 힘",
    oneLiner:
      "스스로 서려는 힘이 바탕이라, 주관과 독립심이 뚜렷하고 성취욕도 강한 편입니다. 그래서 혼자만의 시간이 필요하기도 합니다.",
    keywords: ["성취욕", "독립심", "뚜렷한 주관", "착한사람콤플렉스", "혼자만의 시간"],
    color: "#9A6228",
    blogUrl: "https://blog.naver.com/gold9416/224330098923",
  },
  expression: {
    key: "expression",
    name: "표현력",
    definition: "생각과 마음을 안정되게 표현하는 힘, 또는 틀에 얽매이지 않고 독창적으로 표현하는 힘",
    oneLiner:
      "마음을 밖으로 내보내는 힘이 바탕이라, 호기심이 많아 보이고 배려심도 깊은 편입니다. 다만 어른스럽게 참기만 하면 자기돌봄 부족으로 이어지기 쉽습니다.",
    keywords: ["배려심", "잘 참음", "어른스러움", "자기돌봄 부족", "호기심"],
    color: "#66793C",
    blogUrl: "https://blog.naver.com/gold9416/224330064889",
  },
  completion: {
    key: "completion",
    name: "완성력",
    definition: "세운 계획에 따라 차곡차곡 쌓아 결과를 만드는 힘, 또는 상황이 바뀌는 순간 기회를 알아채 결과로 잇는 힘",
    oneLiner:
      "결과를 만들어 내는 힘이 바탕이라, 자기 기준과 목표 의식이 분명한 편입니다. 그래서 겉은 조용해 보여도 끝내 결과로 맺어 내는 숨은 힘이 드러나곤 합니다.",
    keywords: ["자기 기준", "목표 의식", "결과로 맺기", "실속", "숨은 힘"],
    color: "#B9574B",
    blogUrl: "https://blog.naver.com/gold9416/224330054593",
  },
  performance: {
    key: "performance",
    name: "수행력",
    definition: "규칙과 원칙을 지키며 맡은 역할을 끝까지 해내는 힘, 또는 변수와 위기 앞에서 버티며 돌파해 내는 힘",
    oneLiner:
      "자신을 다잡는 힘이 바탕이라, 힘들어도 강한 척 버티는 편입니다. 하지만 속은 여리고, 확신 부족을 느낄 때는 결정을 앞두고 망설이기 쉽습니다.",
    keywords: ["강한 척", "여린 내면", "확신 부족", "망설임"],
    color: "#8C5580",
    blogUrl: "https://blog.naver.com/gold9416/224327451044",
  },
  thinking: {
    key: "thinking",
    name: "사고력",
    definition: "다양한 정보와 의견을 귀 기울여 수용하는 힘, 또는 직관적으로 핵심을 알아채고 짚어 내는 힘",
    oneLiner:
      "주변의 말과 반응을 받아들이는 힘이 바탕이라, 칭찬받고 싶은 마음, 즉 인정욕구가 큰 편입니다. 그래서 반응이 적으면 감정기복이 생기기 쉽고, 인정받으면 주변까지 밝히는 해피바이러스가 되곤 합니다.",
    keywords: ["인정욕구", "칭찬받고 싶은 마음", "감정기복", "해피바이러스"],
    color: "#3F6E8C",
    blogUrl: "https://blog.naver.com/gold9416/224329788857",
  },
};

/** 계산 결과(내부 구분) → 화면에 보이는 힘 */
export const FORCE_OF_TEMPERAMENT: Record<TemperamentKey, ForceKey> = {
  wind: "initiative",
  care: "expression",
  hiddenLeader: "completion",
  lead: "performance",
  sun: "thinking",
};

export function getForce(key: string): Force | null {
  return (FORCES as Record<string, Force>)[key] ?? null;
}

/** 기질등대 그래프 소개 블로그 글 */
export const GRAPH_INTRO_URL = "https://blog.naver.com/gold9416/224326356069";

/** 기질등대 그래프(나의 결) 판매 페이지 — 만 16세부터 구매할 수 있습니다 */
export const GRAPH_STORE_URL = "https://naver.me/IFEv7WD7";
