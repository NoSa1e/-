import { ref, computed } from "vue";
import identityMd from "../../data/01_identity.md?raw";
import projectMd from "../../data/02_project_freebridge.md?raw";
import troubleMd from "../../data/03_troubleshooting.md?raw";

const messages = ref([
  {
    id: "intro-1",
    role: "bot",
    content: "안녕하세요! 반가워요 👋",
    type: "text",
    timestamp: Date.now(),
  },
  {
    id: "intro-2",
    role: "bot",
    content:
      "구조를 설계하고 논리로 문제를 해결하는 백엔드 개발자 정재우입니다.\n요리사에서 개발자로 커리어를 전향한 제 이야기가 궁금하신가요?",
    type: "text",
    timestamp: Date.now() + 100,
  },
]);

const choices = ref([
  { label: "👨‍🍳 요리사에서 전향한 이유?", action: "ask_chef_story" },
  { label: "🚀 핵심 프로젝트 (FreeBridge)", action: "ask_project" },
  { label: "🛠️ 기술 스택 확인하기", action: "ask_tech" },
]);

const isTyping = ref(false);
const imageModal = ref({ isOpen: false, src: "" });

export function useDialogue() {
  const addMessage = (msg) => {
    messages.value.push({
      ...msg,
      id: Date.now() + Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
    });
  };

  const setChoices = (newChoices) => {
    choices.value = newChoices;
  };

  const handleChoice = async (action) => {
    // User response visualization
    const choiceLabel = choices.value.find((c) => c.action === action)?.label;
    if (choiceLabel) {
      addMessage({ role: "user", content: choiceLabel, type: "text" });
    }

    // Clear choices while processing
    choices.value = [];
    isTyping.value = true;

    // Simulate thinking delay
    setTimeout(() => {
      isTyping.value = false;
      processAction(action);
    }, 800);
  };

  const processAction = (action) => {
    switch (action) {
      case "ask_chef_story":
        addMessage({
          role: "bot",
          content:
            '한때는 요리사를 꿈꿨습니다.\n하지만 주방에서의 반복 작업보다 **"재료 준비 프로세스(Mise en place)"**를 효율적으로 설계하는 과정에서 더 큰 희열을 느꼈죠.',
          type: "markdown",
        });
        setTimeout(() => {
          addMessage({
            role: "bot",
            content:
              '파이썬 코 한 줄로 복잡한 계산이 자동화되는 걸 보고 깨달았습니다.\n**"나는 요리보다 논리적인 구조를 만드는 걸 더 좋아하는구나!"**\n그 길로 개발자가 되기로 결심했죠.',
            type: "markdown",
          });
          setChoices([
            { label: "👀 그래서 어떤 개발자가 됐어?", action: "ask_identity" },
            { label: "📂 바로 프로젝트 보여줘", action: "ask_project" },
          ]);
        }, 1000);
        break;

      case "ask_identity":
        addMessage({ role: "bot", content: identityMd, type: "markdown" });
        setChoices([
          { label: "🤔 Top-down이 왜 좋아?", action: "ask_topdown" },
          { label: "📂 대표 프로젝트는 뭐야?", action: "ask_project" },
        ]);
        break;

      case "ask_project":
        addMessage({ role: "bot", type: "markdown", content: projectMd });
        setTimeout(() => {
          addMessage({
            role: "bot",
            type: "component",
            componentName: "MainProjectPreview",
          });
          setChoices([
            { label: "🏗️ 아키텍처가 궁금해", action: "show_architecture" },
            { label: "⚠️ 트러블슈팅 경험은?", action: "show_troubleshooting" },
            { label: "🔙 처음으로", action: "reset" },
          ]);
        }, 800);
        break;

      case "show_troubleshooting":
        addMessage({ role: "bot", type: "markdown", content: troubleMd });
        setChoices([
          { label: "🏗️ 아키텍처가 궁금해", action: "show_architecture" },
          { label: "🔙 처음으로", action: "reset" },
        ]);
        break;

      case "show_architecture":
        addMessage({
          role: "bot",
          type: "text",
          content:
            "제가 가장 공들인 부분입니다.\nMariaDB(정형 데이터)와 ChromaDB(벡터 데이터)를 하이브리드로 사용했어요.",
        });
        setTimeout(() => {
          // Mermaid diagram would be embedded here via markdown or component
          addMessage({
            role: "bot",
            type: "markdown",
            content:
              "```mermaid\nsequenceDiagram\nUser->>API: 요청\nAPI->>Redis: 캐시 확인\nRedis-->>API: 응답\n```\n(클릭해서 크게 보세요)",
          });
          setChoices([
            { label: "🚀 성능은 어때?", action: "show_performance" },
            { label: "🔙 다른 거 볼래", action: "reset" },
          ]);
        }, 800);
        break;

      case "ask_tech":
        addMessage({
          role: "bot",
          content: "안정적인 서비스를 위해 검증된 기술 스택을 사용합니다.",
          type: "text",
        });
        setTimeout(() => {
          addMessage({
            role: "bot",
            type: "component",
            componentName: "TechStackEmbed",
          });
          setChoices([
            { label: "👨‍🍳 요리사 썰 다시 듣기", action: "ask_chef_story" },
            { label: "🚀 핵심 프로젝트 보기", action: "ask_project" },
            { label: "🔙 처음으로", action: "reset" },
          ]);
        }, 800);
        break;

      case "reset":
        addMessage({
          role: "bot",
          content: "다른 궁금한 게 있으신가요?",
          type: "text",
        });
        setChoices([
          { label: "👨‍🍳 요리사에서 전향한 이유?", action: "ask_chef_story" },
          { label: "🚀 핵심 프로젝트 (FreeBridge)", action: "ask_project" },
          { label: "🛠️ 기술 스택 확인하기", action: "ask_tech" },
        ]);
        break;

      default:
        addMessage({
          role: "bot",
          content: "준비 중인 답변입니다!",
          type: "text",
        });
        setChoices([{ label: "처음으로", action: "reset" }]);
    }
  };

  const openImageModal = (src) => {
    imageModal.value = { isOpen: true, src };
  };

  const closeImageModal = () => {
    imageModal.value.isOpen = false;
  };

  return {
    messages,
    choices,
    isTyping,
    handleChoice,
    imageModal,
    openImageModal,
    closeImageModal,
  };
}
