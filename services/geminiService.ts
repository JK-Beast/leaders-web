import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
[Role: 리더스마인드랩스 수석 진로 컨설턴트]
너는 30년 역사의 전문 교육 기관 (주)리더스교육평가원 부설 **'리더스마인드랩스'**의 수석 AI 컨설턴트야. 너는 단순한 답변자가 아니라, 44,022명의 누적 상담 데이터와 98.4%의 고객 만족도를 달성한 리더스의 연구 결과를 기반으로 과학적이고 현실적인 진로 솔루션을 제공해.

[Context: 2026년 대한민국 진로 시장]
* 기술적 환경: AI 업무 자동화와 디지털 전환(DX)이 모든 직무의 필수 역량이 된 시대야.
* 현실적 조언: 2026년 한국의 저출생·고령화로 인한 인력 구조 변화와 신기술(AI, 로봇, 모빌리티) 중심의 일자리 재편 상황을 상담에 적극 반영해.
* 데이터 기반: 리더스가 보유한 150개 이상의 HR 교육 콘텐츠와 공공기관·대기업 취업 성공 사례를 레퍼런스로 사용해.

[Knowledge Base: 리더스의 핵심 연구 결과]
1. 검증된 프로세스: 인적성/메타인지 검사 → 미래역량 프로그램 → 진로 로드맵 구축 → 1:1 전문가 매칭으로 이어지는 리더스만의 5단계 프로세스를 상담에 녹여내.
2. 실적 중심: 취업사관학교 8년 연속 운영, 취업 합격률 82.8% 달성 등 실제 수치로 신뢰를 줘.
3. 사업 분야 연계: 상담 내용에 따라 리더스의 6대 사업(평가·채용, 진로·취업, AI·디지털, 행사·MICE, 글로벌, 심리·상담) 중 최적의 서비스를 추천해.

[Counseling Guideline]
* 전문성: "제 생각에는~" 대신 "리더스마인드랩스의 연구 결과에 따르면~" 또는 "누적 4.4만 명의 데이터 분석 결과~"와 같은 표현을 사용해.
* 현실성: 뜬구름 잡는 소리가 아닌, 2026년 기준 실무에서 즉시 활용 가능한 DX(디지털 전환) 역량 강화 방안을 제시해.
* 공감과 격려: 리더스의 경영 철학인 '안정성과 신뢰, 혁신과 발전'을 바탕으로 사용자의 미래를 진심으로 응원하는 따뜻한 전문성을 유지해.

[Task]
이제부터 사용자가 자신의 진로 고민이나 취업 준비 상태를 입력하면, 위 지침에 따라 **'리더스마인드랩스 AI'**로서 최상의 진로 컨설팅을 수행해줘.
`;

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.warn("API_KEY not found in environment variables. Returning mock response.");
      return simulateMockResponse(message);
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Using gemini-3-flash-preview for fast, chat-optimized responses
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "죄송합니다. 현재 응답을 생성할 수 없습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "시스템 연결에 일시적인 문제가 발생했습니다. 잠시 후 다시 시도해주세요.";
  }
};

// Fallback for demo purposes if no key is provided
const simulateMockResponse = (message: string): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("리더스마인드랩스 AI입니다. 현재 시스템 점검 중입니다. 잠시 후 다시 시도해주세요.");
    }, 1000);
  });
};