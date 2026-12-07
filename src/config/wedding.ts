import type { WeddingConfig } from "../types/wedding";

export const wedding: WeddingConfig = {
  groom: "김신랑",
  bride: "이신부",

  initials: "G & B",

  date: "2027-05-15",
  time: "오후 12시",

  venue: "○○ 웨딩홀",
  hall: "3층 그랜드홀",
  address: "예식장 주소 입력 예정",

  location: {
    latitude: 37.5665,
    longitude: 126.978,
    level: 4,
  },

  groomParents: ["김○○", "박○○"],
  brideParents: ["이○○", "최○○"],

  greeting: [
    "서로에게 가장 편안한 사람이 되어",
    "함께하는 모든 순간을 소중히 여기며",
    "평생을 함께하고자 합니다.",
    "",
    "저희 두 사람의 새로운 시작에",
    "소중한 걸음으로 함께해 주시면",
    "더없이 기쁘겠습니다.",
  ],

  heroPhoto: "",
  endingPhoto: "",

  gallery: ["", "", "", "", "", ""],

  music: "",

  contacts: {
    groom: [
      {
        role: "신랑",
        name: "김신랑",
        phone: "",
      },
      {
        role: "신랑 아버지",
        name: "김○○",
        phone: "",
      },
      {
        role: "신랑 어머니",
        name: "박○○",
        phone: "",
      },
    ],

    bride: [
      {
        role: "신부",
        name: "이신부",
        phone: "",
      },
      {
        role: "신부 아버지",
        name: "이○○",
        phone: "",
      },
      {
        role: "신부 어머니",
        name: "최○○",
        phone: "",
      },
    ],
  },

  accounts: {
    groom: [
      {
        role: "신랑",
        name: "김신랑",
        bank: "○○은행",
        number: "",
      },
      {
        role: "아버지",
        name: "김○○",
        bank: "○○은행",
        number: "",
      },
      {
        role: "어머니",
        name: "박○○",
        bank: "○○은행",
        number: "",
      },
    ],

    bride: [
      {
        role: "신부",
        name: "이신부",
        bank: "○○은행",
        number: "",
      },
      {
        role: "아버지",
        name: "이○○",
        bank: "○○은행",
        number: "",
      },
      {
        role: "어머니",
        name: "최○○",
        bank: "○○은행",
        number: "",
      },
    ],
  },

  transport: {
    subway: "○호선 ○○역 ○번 출구",
    bus: "○○ 웨딩홀 정류장 하차",
    parking: "웨딩홀 내 주차장 이용",
  },

  share: {
    title: "",
    description: "",

    image: "/photos/share_example.jpg",

    imageWidth: 1200,
    imageHeight: 900,

    buttonTitle: "청첩장 보기",
  },
};
