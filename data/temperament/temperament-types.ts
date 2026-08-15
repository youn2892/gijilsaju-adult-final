import { TemperamentKey } from "./gapja-temperament-map";

export interface TemperamentType {
  key: TemperamentKey;
  name: string;
  oneLiner: string;
  keywords: string[];
  blogUrl: string;
  color: {
    circle: string;
    badgeBg: string;
    badgeText: string;
  };
}

export const TEMPERAMENT_TYPES: Record<TemperamentKey, TemperamentType> = {
  lead: {
    key: "lead",
    name: "리드형",
    oneLiner:
      "겉은 단단해 보여도 속은 여려서, 확신이 설 때까지 방향을 함께 찾아줄 사람이 필요한 성향입니다.",
    keywords: ["강한척", "여린내면", "확신부족", "결정장애"],
    blogUrl: "https://blog.naver.com/gold9416/224327451044",
    color: { circle: "#7F77DD", badgeBg: "#EEEDFE", badgeText: "#3C3489" },
  },
  sun: {
    key: "sun",
    name: "햇살형",
    oneLiner:
      "사람의 따뜻한 반응 속에서 성장 에너지를 얻고, 감정을 솔직하게 표현하며 주변까지 밝게 만드는 성향입니다.",
    keywords: ["인정욕구", "칭찬받고싶은마음", "감정기복", "해피바이러스"],
    blogUrl: "https://blog.naver.com/gold9416/224329788857",
    color: { circle: "#EF9F27", badgeBg: "#FAEEDA", badgeText: "#633806" },
  },
  wind: {
    key: "wind",
    name: "바람형",
    oneLiner:
      "현실적인 목표를 성취해 나가는 동시에, 다른 사람 시선도 신경 쓰며 혼자만의 시간이 필요한 성향입니다.",
    keywords: ["현실적", "성취욕", "착한사람콤플렉스", "혼자만의시간"],
    blogUrl: "https://blog.naver.com/gold9416/224330098923",
    color: { circle: "#378ADD", badgeBg: "#E6F1FB", badgeText: "#0C447C" },
  },
  care: {
    key: "care",
    name: "돌봄형",
    oneLiner:
      "어른스럽게 먼저 챙기고, 힘든 일도 잘 참아내지만, 정작 자신을 돌보는 데는 서툰 성향입니다.",
    keywords: ["어른스러움", "배려심", "잘참음", "자기돌봄 부족"],
    blogUrl: "https://blog.naver.com/gold9416/224330064889",
    color: { circle: "#D85A30", badgeBg: "#FAECE7", badgeText: "#4A1B0C" },
  },
  hiddenLeader: {
    key: "hiddenLeader",
    name: "숨은리더형",
    oneLiner:
      "겉으로는 조용해 보여도, 자기 기준과 책임감을 지키며 신중하게 판단하는 숨은 힘을 가진 성향입니다.",
    keywords: ["자기기준", "책임감", "신중함", "숨은힘"],
    blogUrl: "https://blog.naver.com/gold9416/224330054593",
    color: { circle: "#444441", badgeBg: "#F1EFE8", badgeText: "#2C2C2A" },
  },
};

/** 입력 화면 상단에 순서대로 표시하는 5색 점 */
export const TEMPERAMENT_ORDER: TemperamentKey[] = ["sun", "lead", "wind", "care", "hiddenLeader"];
