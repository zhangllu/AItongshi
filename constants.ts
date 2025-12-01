import { Difficulty, GameItemConfig, ItemType } from './types';

// Central database of items
export const ITEMS_DB: GameItemConfig[] = [
  // --- LEVEL 1: Basics (Physical Objects) ---
  { 
    id: 'l1_fan', 
    text: '电风扇', 
    type: ItemType.NON_AI, 
    description: '按下开关就会转动的电器', 
    reason: '它没有大脑，只是机械地通电转动，不会思考。' 
  },
  { 
    id: 'l1_robot_cleaner', 
    text: '早期扫地机', 
    type: ItemType.NON_AI, 
    description: '只会乱撞并转向的扫地机', 
    reason: '它只是撞到墙就随机转弯，没有规划路线的能力。' 
  },
  { 
    id: 'l1_smart_speaker', 
    text: '智能音箱', 
    type: ItemType.AI, 
    description: '能听懂你说话并回答问题', 
    reason: '它使用语音识别技术，能理解你的语言指令。' 
  },
  { 
    id: 'l1_calculator', 
    text: '计算器', 
    type: ItemType.NON_AI, 
    description: '输入数字能快速算出结果', 
    reason: '它只是按照固定的数学公式计算，不能解决除此之外的问题。' 
  },
  { 
    id: 'l1_face_id', 
    text: '人脸解锁', 
    type: ItemType.AI, 
    description: '看一眼手机就能解开屏幕', 
    reason: '它能分析你的面部特征，并在戴眼镜或化妆时依然认出你。' 
  },

  // --- LEVEL 2: Automation vs AI (Tricky) ---
  { 
    id: 'l2_auto_door', 
    text: '商场自动门', 
    type: ItemType.NON_AI, 
    description: '有人走近就会自动打开', 
    reason: '它只是靠红外线感应到物体阻挡，并不知道那个是人还是狗。' 
  },
  { 
    id: 'l2_washing', 
    text: '全自动洗衣机', 
    type: ItemType.NON_AI, 
    description: '设定好程序自动洗衣服', 
    reason: '它严格按照设定的时间旋转和加水，无法根据衣服脏的程度自己调整。' 
  },
  { 
    id: 'l2_chess', 
    text: 'AlphaGo (围棋)', 
    type: ItemType.AI, 
    description: '打败人类冠军的围棋程序', 
    reason: '它通过学习数百万局棋谱，自己学会了思考战术，甚至创造新招式。' 
  },
  { 
    id: 'l2_translate', 
    text: '翻译软件', 
    type: ItemType.AI, 
    description: '把中文翻译成流畅的英文', 
    reason: '它理解语言的语法和语境，而不仅仅是查字典替换单词。' 
  },
  { 
    id: 'l2_traffic_light', 
    text: '定时红绿灯', 
    type: ItemType.NON_AI, 
    description: '按固定时间切换颜色的灯', 
    reason: '它只是简单的倒计时，不会看车流量来调整时间。' 
  },

  // --- LEVEL 3: Advanced/Software ---
  { 
    id: 'l3_recommend', 
    text: '视频推荐', 
    type: ItemType.AI, 
    description: 'App猜到你喜欢看什么视频', 
    reason: '它通过分析你过去的观看记录，预测你的喜好（推荐算法）。' 
  },
  { 
    id: 'l3_npc', 
    text: '老游戏里的敌人', 
    type: ItemType.NON_AI, 
    description: '只会来回走动的游戏怪物', 
    reason: '它的行动路线是写死的代码，你多玩几次就能完全预判。' 
  },
  { 
    id: 'l3_chatgpt', 
    text: 'ChatGPT', 
    type: ItemType.AI, 
    description: '能写文章、写代码的助手', 
    reason: '它阅读了海量的文字，学会了像人类一样组织语言和逻辑。' 
  },
  { 
    id: 'l3_excel', 
    text: 'Excel 自动求和', 
    type: ItemType.NON_AI, 
    description: '表格软件自动算出总数', 
    reason: '这是预设的功能，只要数据不变，结果永远一样，没有“学习”过程。' 
  },
  { 
    id: 'l3_painting', 
    text: 'AI 绘画工具', 
    type: ItemType.AI, 
    description: '输入文字生成一张画', 
    reason: '它理解了图像的构成，能“创造”出世界上原本不存在的图片。' 
  }
];

export const LEVELS: Difficulty[] = [
  {
    level: 1,
    name: "初级研究员",
    description: "区分生活中的智能与非智能",
    itemsToPass: 5,
    allowedMistakes: 2,
    itemPoolIds: ['l1_fan', 'l1_robot_cleaner', 'l1_smart_speaker', 'l1_calculator', 'l1_face_id']
  },
  {
    level: 2,
    name: "高级工程师",
    description: "区分‘自动化’与‘人工智能’",
    itemsToPass: 5,
    allowedMistakes: 2,
    itemPoolIds: ['l2_auto_door', 'l2_washing', 'l2_chess', 'l2_translate', 'l2_traffic_light']
  },
  {
    level: 3,
    name: "首席科学家",
    description: "理解背后的算法逻辑",
    itemsToPass: 5,
    allowedMistakes: 1,
    itemPoolIds: ['l3_recommend', 'l3_npc', 'l3_chatgpt', 'l3_excel', 'l3_painting']
  }
];

export const COLORS = {
  AI_PRIMARY: '#8B5CF6', // Violet
  AI_SECONDARY: '#A78BFA',
  NON_AI_PRIMARY: '#64748B', // Slate
  NON_AI_SECONDARY: '#94A3B8',
  SUCCESS: '#10B981', // Emerald
  ERROR: '#EF4444', // Red
};
