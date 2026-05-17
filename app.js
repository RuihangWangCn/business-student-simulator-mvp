const CORE_KEYS = [
  "network",
  "knowledge",
  "money",
  "gpaRank",
  "energy",
  "mindset",
  "familySupport",
  "industryAwareness",
  "resumeQuality",
  "risk"
];

const ROUTE_IDS = [
  "finance",
  "bank",
  "consulting",
  "internet",
  "graduate",
  "public_sector",
  "family",
  "abroad"
];

const STORAGE_KEY = "businessStudentSimulatorSave:v2";
const GALLERY_KEY = "businessStudentSimulatorGallery:v2";

const CONFIG = (() => {
  const baseVars = {
    network: 18,
    knowledge: 22,
    money: 6000,
    gpaRank: 55,
    energy: 72,
    mindset: 64,
    familySupport: 50,
    industryAwareness: 14,
    resumeQuality: 12,
    risk: 12
  };

  const identities = [
    {
      id: "balanced_family",
      name: "普通城市家庭",
      description: "家里能支持学费和基本试错，但每一笔额外开销都需要解释。",
      effects: { money: 8000, familySupport: 8, mindset: 4, risk: -2 },
      chips: ["金钱 +8000", "家庭支持 +8", "心态 +4", "风险 -2"]
    },
    {
      id: "resource_family",
      name: "资源型家庭",
      description: "你比同学更早听过行业黑话，也更早知道人情和安排有成本。",
      effects: { money: 45000, network: 18, familySupport: 18, mindset: -6, risk: 6 },
      routes: { finance: 4, bank: 4, family: 8 },
      chips: ["金钱 +45000", "人脉 +18", "家庭支持 +18", "心态 -6", "风险 +6"]
    },
    {
      id: "first_gen",
      name: "小镇做题家",
      description: "你擅长考试和自我管理，但信息差、现金流和社交成本都更真实。",
      effects: { knowledge: 8, gpaRank: 6, money: -2500, familySupport: -6, industryAwareness: -4, energy: -4 },
      routes: { graduate: 5 },
      chips: ["知识 +8", "绩点 +6", "金钱 -2500", "家庭支持 -6", "认知 -4"]
    },
    {
      id: "high_pressure",
      name: "高期待家庭",
      description: "家里支持你，也持续追问结果。你拥有托底，同时拥有更多比较。",
      effects: { gpaRank: 6, money: 3000, familySupport: 7, mindset: -8, risk: 4 },
      routes: { graduate: 3, bank: 3 },
      chips: ["绩点 +6", "金钱 +3000", "家庭支持 +7", "心态 -8", "风险 +4"]
    }
  ];

  const schools = [
    {
      id: "coastal_finance",
      name: "沿海财经强校",
      description: "机会和焦虑都很密集。你离实习窗口很近，也离比较很近。",
      effects: { resumeQuality: 5, industryAwareness: 6, network: 4, money: -1800, energy: -3 },
      routes: { finance: 5, consulting: 3 },
      chips: ["履历 +5", "认知 +6", "人脉 +4", "金钱 -1800", "精力 -3"]
    },
    {
      id: "north_policy",
      name: "华北政策财经院校",
      description: "制度感更强，升学和稳定信息密度高，机会来得慢但更规整。",
      effects: { gpaRank: 4, knowledge: 3, industryAwareness: 3, risk: -4 },
      routes: { graduate: 4, public_sector: 4, bank: 2 },
      chips: ["绩点 +4", "知识 +3", "认知 +3", "风险 -4"]
    },
    {
      id: "trade_school",
      name: "国际商贸型院校",
      description: "交换、案例赛和英文展示常出现在同学简历里，你学会把紧张说成 exposure。",
      effects: { network: 6, industryAwareness: 5, resumeQuality: 3, money: -1600, gpaRank: -2 },
      routes: { consulting: 3, internet: 3, abroad: 3 },
      chips: ["人脉 +6", "认知 +5", "履历 +3", "金钱 -1600", "绩点 -2"]
    },
    {
      id: "southwest_regional",
      name: "区域财经院校",
      description: "生活成本友好，节奏略松。核心机会需要主动抢，不然容易被舒适区包围。",
      effects: { money: 1800, mindset: 4, energy: 4, gpaRank: 2, resumeQuality: -2 },
      routes: { bank: 2, public_sector: 2 },
      chips: ["金钱 +1800", "心态 +4", "精力 +4", "绩点 +2", "履历 -2"]
    },
    {
      id: "central_law_business",
      name: "法商复合院校",
      description: "你更早意识到规则的重要性，也更早明白规则并不总是同样解释。",
      effects: { risk: -5, industryAwareness: 3, knowledge: 3, gpaRank: 2, resumeQuality: -1 },
      routes: { public_sector: 4, consulting: 2 },
      chips: ["风险 -5", "认知 +3", "知识 +3", "绩点 +2", "履历 -1"]
    }
  ];

  const filters = [
    {
      id: "finance_elite",
      name: "金融精英滤镜",
      description: "你以为西装、模型和会议室能组成一条上升曲线。",
      effects: { industryAwareness: -6, mindset: 2, risk: 8 },
      routes: { finance: 6 },
      chips: ["认知 -6", "心态 +2", "风险 +8", "金融倾向 +6"]
    },
    {
      id: "buy_side",
      name: "买方研究滤镜",
      description: "你相信聪明人应该离资产更近，暂时还没见过岗位稀缺这面墙。",
      effects: { knowledge: 4, industryAwareness: -3, risk: 4 },
      routes: { finance: 4 },
      chips: ["知识 +4", "认知 -3", "风险 +4", "金融倾向 +4"]
    },
    {
      id: "bank_stability",
      name: "稳进大银行滤镜",
      description: "亲戚都能听懂，家里也容易解释。你先把稳定理解成了轻松。",
      effects: { mindset: 4, risk: -3, familySupport: 3 },
      routes: { bank: 6 },
      chips: ["心态 +4", "风险 -3", "家庭支持 +3", "银行倾向 +6"]
    },
    {
      id: "consulting_elite",
      name: "咨询精英滤镜",
      description: "你想做结构化表达，后来才知道结构化也可能是凌晨两点改 PPT。",
      effects: { network: 4, resumeQuality: 2, energy: -4 },
      routes: { consulting: 6 },
      chips: ["人脉 +4", "履历 +2", "精力 -4", "咨询倾向 +6"]
    },
    {
      id: "internet_ba",
      name: "大厂商分滤镜",
      description: "你不想只背公式，也不想离开商业叙事，于是盯上了指标和产品。",
      effects: { knowledge: 3, industryAwareness: -2, resumeQuality: 2 },
      routes: { internet: 6 },
      chips: ["知识 +3", "认知 -2", "履历 +2", "商分倾向 +6"]
    },
    {
      id: "graduate_track",
      name: "考研保研滤镜",
      description: "你把不确定性暂时折叠进绩点、排名和考试计划。",
      effects: { gpaRank: 6, knowledge: 3, resumeQuality: -2, energy: -2 },
      routes: { graduate: 6 },
      chips: ["绩点 +6", "知识 +3", "履历 -2", "精力 -2", "升学倾向 +6"]
    },
    {
      id: "survive_first",
      name: "先活下来滤镜",
      description: "你不反对理想，但更希望下一笔支出和下一个学期都能稳住。",
      effects: { money: 1500, mindset: -3, risk: -6, energy: 3 },
      routes: { public_sector: 3, bank: 3 },
      chips: ["金钱 +1500", "心态 -3", "风险 -6", "精力 +3"]
    }
  ];

  const stages = [
    {
      id: "freshman_1",
      order: 2,
      name: "大一上",
      subtitle: "入学滤镜与现实碰撞",
      actionPoints: 3,
      eventSlots: 3,
      description: "你以为商科是离钱最近的专业，结果第一周离你最近的是军训、早八和高数。",
      summary: "大一上结束。你没有变成精英，但开始理解大学的评分规则和信息差。",
      actions: [
        action("attend_class", "认真上课", "建立学业基础，先让大学的评分系统认识你。", { knowledge: 5, gpaRank: 4, energy: -6 }, {}, ["知识 +5", "绩点 +4", "精力 -6"]),
        action("library_study", "图书馆自习", "把图书馆当默认出生点，至少先守住排名。", { knowledge: 4, gpaRank: 5, mindset: -2, energy: -5 }, { graduate: 2 }, ["知识 +4", "绩点 +5", "心态 -2", "精力 -5"]),
        action("club_recruit", "参加社团招新", "从排版、搬水和群消息开始理解组织能力。", { network: 6, industryAwareness: 3, energy: -6 }, { finance: 2, consulting: 2 }, ["人脉 +6", "认知 +3", "精力 -6"]),
        action("career_talk", "听新生职业讲座", "先听懂几个行业名词，哪怕它们现在还像宣传册。", { industryAwareness: 6, network: 2, mindset: -1 }, { finance: 2, bank: 1 }, ["认知 +6", "人脉 +2", "心态 -1"], { statePatch: { firstRealityContactDone: true } }),
        action("group_assignment", "参加课程小组作业", "在第一次小组作业里学习协作，也学习沉默的代价。", { network: 3, knowledge: 3, resumeQuality: 1, energy: -5 }, { consulting: 1 }, ["人脉 +3", "知识 +3", "履历 +1", "精力 -5"]),
        action("part_time_trial", "兼职试水", "现金流好看一点，但绩点和精力不会自动体谅你。", { money: 1200, energy: -10, gpaRank: -2 }, { family: 1 }, ["金钱 +1200", "精力 -10", "绩点 -2"]),
        action("freshman_rest", "休整适应", "减少比较，认真睡觉。你没有变强，但没有被消耗到断电。", { energy: 10, mindset: 5, gpaRank: -2 }, {}, ["精力 +10", "心态 +5", "绩点 -2"])
      ]
    },
    {
      id: "freshman_2",
      order: 3,
      name: "大一下",
      subtitle: "轻实习与职业幻想降温",
      actionPoints: 3,
      eventSlots: 3,
      description: "你开始意识到，简历不是大三才突然需要的东西，而是大一就开始缓慢欠债的东西。",
      summary: "大一下结束。你第一次知道，行业不是想象中的玻璃楼，而是表格、等待和回复。",
      actions: [
        action("secure_gpa", "稳住绩点", "为保研和初筛留门票，哪怕这张票现在还看不见入口。", { gpaRank: 6, knowledge: 3, energy: -7 }, { graduate: 3 }, ["绩点 +6", "知识 +3", "精力 -7"]),
        action("campus_project", "参加校内项目", "用低门槛项目给简历开个头，至少不再是空白页。", { resumeQuality: 4, knowledge: 3, energy: -7 }, { consulting: 1, internet: 1 }, ["履历 +4", "知识 +3", "精力 -7"]),
        action("alumni_interview", "找学长学姐访谈", "问清楚第一份实习到底在做什么，也问清楚幻想少了什么。", { industryAwareness: 8, network: 3, mindset: -2 }, { finance: 1, internet: 1, bank: 1 }, ["认知 +8", "人脉 +3", "心态 -2"], { statePatch: { firstRealityContactDone: true } }),
        action("shadow_intern", "轻实习/影子实习", "工作内容普通，但至少它真实存在。", { resumeQuality: 5, industryAwareness: 7, energy: -10, money: 500 }, { finance: 2, consulting: 1, internet: 1 }, ["履历 +5", "认知 +7", "精力 -10", "金钱 +500"], { statePatch: { firstRealityContactDone: true }, hidden: { internshipCount: 1 }, maxPatch: { bestInternshipTier: 1 } }),
        action("office_english", "学办公软件与英语", "成年人的自我安慰从熟练使用办公软件开始。", { knowledge: 5, resumeQuality: 2, energy: -5 }, { internet: 1, consulting: 1 }, ["知识 +5", "履历 +2", "精力 -5"]),
        action("club_continue", "社团持续参与", "继续留在组织里，获得弱连接，也支付晚上十点的消息成本。", { network: 5, resumeQuality: 2, energy: -6 }, { finance: 1, consulting: 1 }, ["人脉 +5", "履历 +2", "精力 -6"]),
        action("freshman_reflect", "休整与复盘", "把焦虑拆开看一眼，至少知道自己不是单纯懒。", { mindset: 6, energy: 8, industryAwareness: 2 }, {}, ["心态 +6", "精力 +8", "认知 +2"])
      ]
    },
    {
      id: "freshman_summer_review",
      order: 4,
      name: "大一暑假复盘",
      subtitle: "职业规划解锁点",
      actionPoints: 2,
      eventSlots: 2,
      description: "暑假让你第一次有时间回看这一年：你到底是在接近职业，还是只是在接近焦虑。",
      summary: "大一暑假结束。系统不再问你梦想做什么，而是问你愿意为哪种代价付费。",
      actions: [
        action("review_contact", "复盘轻实习/访谈", "把宣传册里的名词还原成任务、门槛和代价。", { industryAwareness: 8, mindset: 3, risk: -3 }, {}, ["认知 +8", "心态 +3", "风险 -3"], { statePatch: { firstRealityContactDone: true, freshmanReviewCompleted: true } }),
        action("build_basics", "补基础技能", "补 Excel、英语和表达，把大二投递的底盘垫起来。", { knowledge: 6, resumeQuality: 3, energy: -6 }, { internet: 1, consulting: 1 }, ["知识 +6", "履历 +3", "精力 -6"]),
        action("summer_job", "暑假兼职", "现金流缓一口气，代价是休息时间更薄。", { money: 3000, energy: -10, mindset: -2 }, { family: 1 }, ["金钱 +3000", "精力 -10", "心态 -2"]),
        action("family_talk", "家庭沟通", "把预算、方向和真实压力说清楚，争取一点托底空间。", { familySupport: 5, mindset: 3, industryAwareness: 2 }, { bank: 1, public_sector: 1 }, ["家庭支持 +5", "心态 +3", "认知 +2"]),
        action("summer_rest", "休整回血", "让自己恢复到可以继续处理选择的状态。", { energy: 15, mindset: 8 }, {}, ["精力 +15", "心态 +8"]),
        action("preview_courses", "预习专业课", "提前处理下一学年的课程压力。", { knowledge: 5, gpaRank: 3, energy: -5 }, { graduate: 1 }, ["知识 +5", "绩点 +3", "精力 -5"])
      ]
    },
    {
      id: "sophomore",
      order: 5,
      name: "大二",
      subtitle: "履历启蒙与路线试探",
      actionPoints: 4,
      eventSlots: 3,
      description: "职业规划解锁后，方向不再是口号，而是行动点分配。",
      summary: "大二结束。你拿到了一些经历，也失去了一些周末。路线还没锁死，但窗口开始变窄。",
      actions: [
        action("sophomore_high_gpa", "保持高绩点", "保研、考研和名企初筛都喜欢这张票。", { gpaRank: 8, knowledge: 4, energy: -10 }, { graduate: 4, bank: 1 }, ["绩点 +8", "知识 +4", "精力 -10"]),
        action("formal_intern_apply", "第一轮正式实习投递", "从匿名机构到普通业务岗，先把相关经历凑出来。", { resumeQuality: 6, industryAwareness: 5, mindset: -5, energy: -8 }, { finance: 3, consulting: 2, internet: 2 }, ["履历 +6", "认知 +5", "心态 -5", "精力 -8"], { hidden: { internshipCount: 1 }, maxPatch: { bestInternshipTier: 2 } }),
        action("case_competition", "商赛组队", "PPT 做到凌晨，最后发现评委更关心故事是否像咨询报告。", { resumeQuality: 7, network: 4, energy: -9 }, { consulting: 3, internet: 2, finance: 1 }, ["履历 +7", "人脉 +4", "精力 -9"], { maxPatch: { competitionLevel: 1 } }),
        action("certificate_prep", "考证准备", "证书不保证就业，但报名费已经扣了。", { knowledge: 6, resumeQuality: 3, money: -800, energy: -7 }, { finance: 2, bank: 1, graduate: 1 }, ["知识 +6", "履历 +3", "金钱 -800", "精力 -7"]),
        action("research_project", "科研/导师项目", "让升学叙事更完整，也让周末更不完整。", { knowledge: 6, resumeQuality: 4, network: 2, energy: -8 }, { graduate: 4 }, ["知识 +6", "履历 +4", "人脉 +2", "精力 -8"], { maxPatch: { researchOutputLevel: 1 } }),
        action("data_basics", "数据分析入门", "学 SQL、指标和业务口径，把商科话术换一个战场。", { knowledge: 8, industryAwareness: 4, resumeQuality: 3, energy: -8 }, { internet: 5 }, ["知识 +8", "认知 +4", "履历 +3", "精力 -8"], { flags: ["data_skill"] }),
        action("route_review", "职业规划复盘", "重新盘点代价，不把收藏经验帖当行动。", { industryAwareness: 7, risk: -4, mindset: 2 }, {}, ["认知 +7", "风险 -4", "心态 +2"], { hidden: { routeCommitment: 10 } }),
        action("sophomore_rest", "休整防崩", "防止大三之前先把人消耗空。", { energy: 12, mindset: 7, resumeQuality: -1 }, {}, ["精力 +12", "心态 +7", "履历 -1"])
      ]
    },
    {
      id: "junior",
      order: 6,
      name: "大三",
      subtitle: "核心分流",
      actionPoints: 4,
      eventSlots: 3,
      description: "大三开始，很多选择不再是兴趣测试，而是路径承诺。",
      summary: "大三结束。路线被锁定，不是因为你完全想清楚了，而是时间表替你做了一部分决定。",
      actions: [
        action("recommendation_prep", "保研材料准备", "用绩点、项目和导师关系争取升学门票。", { gpaRank: 6, resumeQuality: 4, knowledge: 3, energy: -9 }, { graduate: 5 }, ["绩点 +6", "履历 +4", "知识 +3", "精力 -9"], { maxPatch: { researchOutputLevel: 2 } }),
        action("exam_study", "考研正式复习", "把焦虑拆成月份计划，至少今天的表格是完整的。", { knowledge: 10, mindset: -4, energy: -10 }, { graduate: 5 }, ["知识 +10", "心态 -4", "精力 -10"], { hidden: { examStudyAP: 1 } }),
        action("summer_internship_push", "暑期实习冲刺", "核心窗口来了，你把简历和自我说服一起投出去。", { resumeQuality: 8, industryAwareness: 5, mindset: -6, energy: -8 }, { finance: 4, consulting: 3, internet: 3 }, ["履历 +8", "认知 +5", "心态 -6", "精力 -8"], { statePatch: { hasSummerInternship: true }, hidden: { internshipCount: 1 }, maxPatch: { bestInternshipTier: 3 } }),
        action("abroad_materials", "留学材料准备", "用现金和材料换一个缓冲区，也换一组新的不确定。", { knowledge: 4, resumeQuality: 4, money: -5000, mindset: -3 }, { abroad: 5 }, ["知识 +4", "履历 +4", "金钱 -5000", "心态 -3"], { statePatch: { abroadReady: true } }),
        action("public_exam_prep", "考公/体制了解", "规则更清晰，但准备周期并不会更轻松。", { knowledge: 7, industryAwareness: 4, risk: -3, energy: -8, familySupport: 2 }, { public_sector: 5, bank: 2 }, ["知识 +7", "认知 +4", "风险 -3", "精力 -8", "家庭支持 +2"], { statePatch: { publicSectorReady: true } }),
        action("mentor_alumni", "导师/校友沟通", "补信息差，换取更具体的建议和更真实的门槛。", { network: 6, industryAwareness: 4, energy: -5 }, { finance: 1, graduate: 1, consulting: 1 }, ["人脉 +6", "认知 +4", "精力 -5"]),
        action("main_route_review", "主路线复盘", "接受选择的代价，而不是只喜欢选择的结果。", { industryAwareness: 8, risk: -5, mindset: 2 }, {}, ["认知 +8", "风险 -5", "心态 +2"], { hidden: { routeCommitment: 10 } }),
        action("family_arrangement_probe", "了解家里安排", "你不一定接受，但开始把它作为现实选项评估。", { familySupport: 6, money: 3000, mindset: -2, risk: -2 }, { family: 4, bank: 1 }, ["家庭支持 +6", "金钱 +3000", "心态 -2", "风险 -2"])
      ]
    },
    {
      id: "senior",
      order: 7,
      name: "大四",
      subtitle: "秋招、升学与毕业清算",
      actionPoints: 4,
      eventSlots: 3,
      description: "秋招、论文、考试、签约和体面同时挤进日历。很多选择不是二选一，而是全部都要付费。",
      summary: "大四结束。你交出了论文，也交出了一个版本的自己。系统开始结算。",
      actions: [
        action("broad_apply", "秋招海投", "数量换机会，也换来更多拒信和状态消耗。", { resumeQuality: 7, mindset: -10, energy: -8, risk: 3 }, { finance: 2, bank: 2, consulting: 2, internet: 2 }, ["履历 +7", "心态 -10", "精力 -8", "风险 +3"], { hidden: { rejectionStreak: 1 } }),
        action("targeted_apply", "精准投递", "把岗位、能力和行业认知对齐，提高每一次投递的质量。", { resumeQuality: 8, industryAwareness: 4, energy: -6 }, { finance: 2, consulting: 2, internet: 2, bank: 1 }, ["履历 +8", "认知 +4", "精力 -6"], { hidden: { offerCount: 1 } }),
        action("return_offer_push", "暑期转正争取", "把暑期项目讲成可信成果，争取确定性。", { network: 3, resumeQuality: 4, energy: -8, mindset: 3, risk: -4 }, { finance: 2, consulting: 2, internet: 2 }, ["人脉 +3", "履历 +4", "精力 -8", "心态 +3", "风险 -4"], { requires: (run) => run.hasSummerInternship, disabledReason: "需要大三暑期实习", statePatch: { returnOffer: true }, hidden: { offerCount: 1 } }),
        action("exam_sprint", "考研冲刺", "真题、背诵和自我怀疑排队进入日历。", { knowledge: 10, mindset: -5, energy: -10 }, { graduate: 4 }, ["知识 +10", "心态 -5", "精力 -10"], { hidden: { examStudyAP: 1, examCorrectChoices: 1 } }),
        action("recommendation_interview", "推免确认/面试", "最后一轮确认，稳妥和冲刺都要付费。", { mindset: -6, energy: -6, risk: -2 }, { graduate: 3 }, ["心态 -6", "精力 -6", "风险 -2"], { requires: (run) => run.recommendationGatePassed || run.mainRoute === "recommendation", disabledReason: "需要保研资格或升学主线", statePatch: { recommendationConfirmed: true } }),
        action("public_sprint", "考公/体制笔试冲刺", "规则清晰不代表轻松，只是评分方式更明确。", { knowledge: 8, risk: -2, energy: -8, familySupport: 2 }, { public_sector: 4, bank: 1 }, ["知识 +8", "风险 -2", "精力 -8", "家庭支持 +2"], { statePatch: { publicSectorReady: true } }),
        action("abroad_confirm", "留学确认", "录取不是免费缓冲区，现金流会认真提醒你。", { resumeQuality: 3, money: -12000, mindset: 3, risk: -2 }, { abroad: 4 }, ["履历 +3", "金钱 -12000", "心态 +3", "风险 -2"], { requires: (run) => run.abroadReady || run.variables.money >= 60000, disabledReason: "需要留学材料或足够现金", statePatch: { abroadAdmitted: true } }),
        action("thesis_review", "毕业论文与复盘", "把毕业手续处理完，也把四年的选择看清楚。", { industryAwareness: 8, mindset: 6, risk: -6, energy: -6 }, {}, ["认知 +8", "心态 +6", "风险 -6", "精力 -6"], { flags: ["manual_v2_material"] }),
        action("family_arrangement_accept", "接受家里安排", "不是所有确定性都来自公开竞争，有些来自关系和妥协。", { risk: -8, familySupport: 4, money: 6000, mindset: -4 }, { family: 8, bank: 2 }, ["风险 -8", "家庭支持 +4", "金钱 +6000", "心态 -4"], { requires: (run) => run.variables.familySupport >= 75 || run.variables.money >= 50000, disabledReason: "需要较高家庭支持或现金托底", statePatch: { familyArrangementAccepted: true, mainRoute: "family", activeRouteId: "family_arrangement" } })
      ]
    }
  ];

  const events = [
    event("enrollment_myth", "普通事件", "新生入学认知", ["freshman_1"], "家族群说你以后是金融精英，你看着课表上的高数和管理学，暂时选择沉默。", [
      option("相信前景", "早期心态更稳，但认知偏差更大。", { mindset: 4, industryAwareness: -2 }, { finance: 2 }, "你选择先相信这个叙事，至少第一周走路更有底气。"),
      option("保持怀疑", "降低幻想，提高观察质量。", { industryAwareness: 3, mindset: -2 }, {}, "你没有立刻相信宣传册，代价是更早意识到自己还不懂。"),
      option("先适应", "先处理生活和课程。", { energy: 4, mindset: 1 }, {}, "你决定先把大学生活跑起来，未来的词以后再解释。")
    ], { priority: 100 }),
    event("club_recruitment_week", "普通事件", "社团招新周", ["freshman_1"], "学长说加入社团能提升综合能力，翻译过来是晚上十点还在改策划案。", [
      option("加入投资社", "信息密度高，消耗也高。", { network: 5, industryAwareness: 5, energy: -6 }, { finance: 3 }, "你进了投资社，第一次发现热爱可以排进值班表。", { flags: ["investment_club"] }),
      option("加入学生组织", "人脉增长明显，精力下降明显。", { network: 7, resumeQuality: 2, energy: -8 }, { consulting: 2 }, "你获得了组织经历，也获得了更多群消息。", { flags: ["student_org"] }),
      option("不参加", "保留精力和绩点，但信息变少。", { energy: 5, gpaRank: 2, industryAwareness: -3 }, {}, "你跳过招新，至少本周晚上还属于自己。")
    ], { priority: 90 }),
    event("first_career_talk_event", "认知事件", "第一场职业讲座", ["freshman_1"], "台上说金融的本质是资源配置，台下你正在配置晚饭吃什么。", [
      option("听完整场", "获得基本行业认知。", { industryAwareness: 7 }, { finance: 1, bank: 1 }, "你听懂了一部分，也记下了一堆以后要查的词。", { statePatch: { firstRealityContactDone: true } }),
      option("签到走人", "保住精力，但错过现实接触。", { energy: 4, industryAwareness: -1 }, {}, "你保住了晚上，却继续把职业想象留在雾里。"),
      option("追问学长", "更有效的现实接触。", { industryAwareness: 8, network: 3, mindset: -2 }, { finance: 2, consulting: 1 }, "学长把一些漂亮名词拆成了具体任务和筛选门槛。", { statePatch: { firstRealityContactDone: true } })
    ], { priority: 80, condition: (run) => !run.firstRealityContactDone || run.variables.industryAwareness < 45 }),
    event("group_assignment_sink", "普通事件", "小组作业无人接锅", ["freshman_1"], "小组展示明早截止，群里最后一条消息停在“大家都可以改”。你突然理解了管理学。", [
      option("自己补完", "稳住成绩，但消耗明显。", { gpaRank: 6, resumeQuality: 2, energy: -8 }, {}, "你补完了作业，并把协作能力四个字看得更谨慎。"),
      option("平均分配", "推进较慢，但风险更低。", { network: 3, industryAwareness: 3, energy: -3 }, { consulting: 1 }, "你发起分工表，第一次把商科话术用来催作业。"),
      option("随缘提交", "省状态，损绩点。", { energy: 5, gpaRank: -8, risk: 3 }, {}, "你交了一个能打开的文件，和一个不太能解释的成绩。")
    ], { priority: 20 }),
    event("alumni_interview_event", "贵人事件", "学长学姐访谈", ["freshman_2"], "学姐说第一份实习不一定改变人生，但会改变你对“实习”两个字的想象。", [
      option("认真请教", "高质量现实接触。", { industryAwareness: 8, network: 3 }, { finance: 1, internet: 1 }, "你问到了真实工作内容，也问到了简历该怎么解释。", { statePatch: { firstRealityContactDone: true } }),
      option("只问内推", "短期直接，关系受损。", { network: -2, risk: 3, resumeQuality: 2 }, { finance: 1 }, "你把问题问得太急，对方的回复也变得很短。"),
      option("害怕打扰", "保住情绪，但错过样本。", { mindset: 1, industryAwareness: -1 }, {}, "你收藏了聊天框，没有发出去。")
    ], { priority: 100 }),
    event("light_internship_window", "实习事件", "轻实习机会", ["freshman_2"], "你得到一个很基础的实习机会，工作内容普通，但至少它真实存在。", [
      option("接受机会", "获得轻实习接触。", { resumeQuality: 6, industryAwareness: 8, energy: -10, money: 500 }, { finance: 2, consulting: 1, internet: 1 }, "你做了很多基础工作，但终于知道实习不是海报。", { statePatch: { firstRealityContactDone: true }, hidden: { internshipCount: 1 }, maxPatch: { bestInternshipTier: 1 } }),
      option("问清楚再决定", "降低踩坑风险。", { industryAwareness: 5, risk: -2, network: 1 }, {}, "你先问清楚工作内容，发现谨慎也是一种能力。", { statePatch: { firstRealityContactDone: true } }),
      option("拒绝机会", "恢复状态，履历滞后。", { energy: 5, mindset: 2, resumeQuality: -2 }, {}, "你拒绝了这次机会，告诉自己下次准备好再投。")
    ], { priority: 80, condition: (run) => run.variables.resumeQuality >= 15 || run.variables.network >= 28 }),
    event("first_resume", "普通事件", "第一份简历", ["freshman_2"], "你打开简历模板，发现“熟练使用办公软件”是成年人的自我安慰。", [
      option("认真整理", "简历和认知一起提升。", { resumeQuality: 5, industryAwareness: 2, energy: -5 }, {}, "你把经历写成了能被追问的句子。"),
      option("套模板", "短期可用，风险略增。", { resumeQuality: 2, risk: 2 }, {}, "你套上模板，简历好看了一点，也空泛了一点。"),
      option("暂时不写", "保心态，但欠账。", { mindset: 2, resumeQuality: -2 }, {}, "你关掉模板，简历上的空白继续保持冷静。")
    ], { priority: 70 }),
    event("freshman_final_balance", "关键抉择", "大一下期末", ["freshman_2"], "你一边想实习，一边想绩点，最后发现期末不会因为你焦虑就延期。", [
      option("优先绩点", "守住排名，项目慢一点。", { gpaRank: 8, resumeQuality: -1, energy: -5 }, { graduate: 2 }, "你守住了排名，也暂时放慢了履历。"),
      option("优先项目", "履历上升，绩点承压。", { resumeQuality: 5, gpaRank: -4, energy: -5 }, { consulting: 1, internet: 1 }, "你保住了项目节奏，但成绩单会记得这件事。"),
      option("尽量平衡", "两边都有收益，消耗更高。", { gpaRank: 3, resumeQuality: 2, energy: -8 }, {}, "你两边都做了，状态像同时开了太多标签页。")
    ], { priority: 40 }),
    event("summer_review_event", "关键抉择", "暑假复盘", ["freshman_summer_review"], "你把这一年经历摊开，发现最有价值的不是做了多少事，而是终于知道有些事和想象不一样。", [
      option("认真复盘", "解锁职业规划的核心动作。", { industryAwareness: 8, mindset: 4, risk: -3 }, {}, "你把滤镜拆成门槛、成本和下一步行动。", { statePatch: { firstRealityContactDone: true, freshmanReviewCompleted: true } }),
      option("只看结果", "简历略涨，但没有形成方法。", { resumeQuality: 2, mindset: -2 }, {}, "你只看到了有没有成果，没有看懂为什么。"),
      option("先逃避", "心态短暂恢复，认知倒退。", { mindset: 3, industryAwareness: -2 }, {}, "你把暑假过成了缓冲区，但现实不会因为缓冲而暂停。")
    ], { priority: 100 }),
    event("career_unlock_event", "关键抉择", "职业规划解锁", ["freshman_summer_review"], "系统不再问你梦想做什么，而是问你愿意为哪种代价付费。路径复盘手册 V1 已解锁。", [
      option("偏向金融/咨询", "进攻性更强，压力更高。", { industryAwareness: 3, risk: 2 }, { finance: 4, consulting: 3 }, "你把金融和咨询列入主探索池。", { statePatch: { routeIntent: "finance", activeRouteId: "finance_core" }, hidden: { routeCommitment: 18 } }),
      option("偏向互联网商分", "补数据和业务能力。", { knowledge: 3, industryAwareness: 3 }, { internet: 5 }, "你决定把商科能力迁移到指标和业务分析。", { statePatch: { routeIntent: "internet", activeRouteId: "internet_ba" }, hidden: { routeCommitment: 18 } }),
      option("偏向升学", "绩点门票更重要。", { gpaRank: 3, resumeQuality: -1 }, { graduate: 5 }, "你把缓冲区写进了学习计划。", { statePatch: { routeIntent: "graduate", activeRouteId: "graduate_track" }, hidden: { routeCommitment: 18 } }),
      option("偏向稳定", "风险下降，解释成本降低。", { risk: -3, familySupport: 2 }, { bank: 3, public_sector: 4 }, "你开始把稳定岗位当作现实路线评估。", { statePatch: { routeIntent: "public_sector", activeRouteId: "public_sector" }, hidden: { routeCommitment: 18 } })
    ], { priority: 90, condition: (run) => run.careerPlanningUnlocked }),
    event("summer_family_dialogue", "家庭事件", "家庭暑假对话", ["freshman_summer_review"], "家里问你这学期有什么收获，你发现“我更焦虑了”不适合作为正式汇报。", [
      option("如实沟通", "支持增加，情绪缓和。", { familySupport: 5, mindset: 3 }, {}, "家里没有完全理解，但愿意先支持。"),
      option("包装成果", "短期体面，风险增加。", { familySupport: 2, risk: 3, resumeQuality: 1 }, {}, "你把成果说得更漂亮，也把解释成本留给了以后。", { flags: ["overpackaged_progress"] }),
      option("少说为妙", "少一点争论，少一点支持。", { mindset: 2, familySupport: -2 }, {}, "你结束了对话，问题没有结束。")
    ], { priority: 30 }),
    event("sophomore_route_intent", "关键抉择", "初步路线确认", ["sophomore"], "大二开始，方向不是愿望清单，而是行动点预算。", [
      option("金融/咨询就业", "履历和人脉优先。", { industryAwareness: 3, energy: -2 }, { finance: 4, consulting: 3 }, "你开始按就业窗口倒排。", { statePatch: { routeIntent: "finance", activeRouteId: "finance_core" }, hidden: { routeCommitment: 15 } }),
      option("互联网商分", "数据技能和项目优先。", { knowledge: 3, industryAwareness: 2 }, { internet: 5 }, "你把 SQL 和指标体系写进待办。", { statePatch: { routeIntent: "internet", activeRouteId: "internet_ba" }, hidden: { routeCommitment: 15 } }),
      option("升学路线", "绩点、科研和备考优先。", { gpaRank: 3, knowledge: 2 }, { graduate: 5 }, "你开始把排名当成长期资产管理。", { statePatch: { routeIntent: "graduate", activeRouteId: "graduate_track" }, hidden: { routeCommitment: 15 } }),
      option("继续不确定", "压力少一点，承诺低一点。", { mindset: 2, risk: 2 }, {}, "你还不想锁死，但系统记下了观望成本。", { statePatch: { routeIntent: "undecided", activeRouteId: null }, hidden: { routeCommitment: 5 } })
    ], { priority: 100, condition: (run) => run.careerPlanningUnlocked && run.routeIntent === "undecided" }),
    event("first_internship_pitch", "实习事件", "第一轮实习投递", ["sophomore"], "一家匿名机构开放暑期实习投递，今晚前必须提交材料。机会总喜欢在你最没准备时出现。", [
      option("精准投递", "简历和认知收益稳定。", { resumeQuality: 8, industryAwareness: 4, mindset: -4, energy: -5 }, { finance: 2, consulting: 2, internet: 2 }, "你提交了材料，附件命名终于不是最终版改。", { hidden: { internshipCount: 1 }, maxPatch: { bestInternshipTier: 2 } }),
      option("找人帮改", "消耗人脉，履历收益更高。", { network: -3, resumeQuality: 11, energy: -4 }, { finance: 3, consulting: 2 }, "你找人改了简历，第一次意识到动词比形容词值钱。", { hidden: { internshipCount: 1 }, maxPatch: { bestInternshipTier: 2 } }),
      option("暂缓", "保住状态，但窗口后移。", { energy: 6, mindset: 2, resumeQuality: -2 }, {}, "你关掉页面，告诉自己下次一定早准备。")
    ], { priority: 80, condition: (run) => run.variables.resumeQuality >= 25 || run.variables.network >= 35 }),
    event("competition_conflict", "普通事件", "比赛撞上期中", ["sophomore"], "案例赛复赛和核心课期中撞在同一周。你的日历没有报错，只是安静地把格子涂满。", [
      option("优先比赛", "履历增长，绩点承压。", { resumeQuality: 9, gpaRank: -7, energy: -7 }, { consulting: 3, internet: 2 }, "你赢得了比赛材料页，也失去了一部分考试安全感。", { maxPatch: { competitionLevel: 2 } }),
      option("优先期中", "绩点稳定，履历偏慢。", { gpaRank: 8, resumeQuality: -3, energy: -4 }, { graduate: 3 }, "你守住了成绩，简历上的空白继续保持冷静。"),
      option("两边硬扛", "收益高，风险也高。", { resumeQuality: 7, gpaRank: 5, energy: -14, risk: 7 }, { consulting: 2, graduate: 1 }, "你都做了，但整个人像被压缩成了附件。", { hidden: { hardCarryCount: 1 }, maxPatch: { competitionLevel: 2 } })
    ], { priority: 50 }),
    event("first_valid_resume", "认知事件", "第一段有效履历", ["sophomore"], "你终于有了一段能写进简历的东西，问题是面试官可能真的会问。", [
      option("认真复盘", "经历变成可讲述资产。", { industryAwareness: 6, resumeQuality: 3 }, {}, "你把事情讲清楚了，履历终于不只是名词堆叠。", { flags: ["first_valid_resume"] }),
      option("只堆经历", "履历变厚，风险上升。", { resumeQuality: 3, risk: 2 }, {}, "简历更长了，但解释链条没有变长。"),
      option("请学长改简历", "消耗人脉，质量提升。", { network: -2, resumeQuality: 5, industryAwareness: 2 }, {}, "学长删掉了很多形容词，留下了更能被追问的动词。", { flags: ["first_valid_resume"] })
    ], { priority: 40, condition: (run) => run.variables.resumeQuality >= 35 }),
    event("junior_route_choice", "关键抉择", "大三主线选择", ["junior"], "大三开始，选择不再像兴趣测试，而像路径承诺。", [
      option("就业主线", "冲实习和秋招。", { resumeQuality: 4, industryAwareness: 3, mindset: -2 }, { finance: 3, consulting: 3, internet: 3, bank: 1 }, "你把就业窗口排进主日历。", { statePatch: { mainRoute: "job", activeRouteId: "job_track" }, hidden: { routeCommitment: 25 } }),
      option("升学主线", "保研/考研二选一推进。", { knowledge: 4, gpaRank: 3, resumeQuality: -2 }, { graduate: 6 }, "你把下一段学历作为主路线。", { statePatch: { mainRoute: "exam", activeRouteId: "graduate_track" }, hidden: { routeCommitment: 25, examStudyAP: 1 } }),
      option("体制/银行稳定线", "降低风险，准备规则型筛选。", { knowledge: 3, familySupport: 3, risk: -4 }, { public_sector: 4, bank: 4 }, "你把稳定路线从亲戚建议变成执行计划。", { statePatch: { mainRoute: "public_sector", activeRouteId: "public_sector" }, hidden: { routeCommitment: 25 } }),
      option("留学/家庭兜底", "高成本缓冲，现金和自主感都要结算。", { industryAwareness: 3, money: -3000, familySupport: 3 }, { abroad: 3, family: 3 }, "你把公开竞争之外的路径也放进模型。", { statePatch: { mainRoute: "abroad", activeRouteId: "abroad_track", abroadReady: true }, hidden: { routeCommitment: 20 } })
    ], { priority: 100, condition: (run) => !run.routeLocked }),
    event("recommendation_gate", "关键抉择", "保研资格核算", ["junior"], "排名、材料和导师评价开始变成硬门槛。你发现升学也不是逃离竞争，只是换了规则。", [
      option("找导师补材料", "提高复审质量，消耗人脉。", { resumeQuality: 4, network: -2, mindset: -2 }, { graduate: 3 }, "你补了材料，也更清楚自己的短板。", { statePatch: { recommendationGatePassed: true }, maxPatch: { researchOutputLevel: 2 } }),
      option("转考研预案", "保留升学路线。", { knowledge: 6, mindset: -2, risk: -1 }, { graduate: 4 }, "你把保研边缘风险转成考研计划。", { statePatch: { mainRoute: "exam", activeRouteId: "graduate_track" }, hidden: { examStudyAP: 1 } }),
      option("硬赌保研", "赌门槛，推高风险。", { risk: 5, mindset: -4, gpaRank: 2 }, { graduate: 2 }, "你选择继续赌排名，系统记下了风险。")
    ], { priority: 70, condition: (run) => run.mainRoute === "exam" || run.variables.gpaRank >= 76 || run.routeScores.graduate >= 12 }),
    event("summer_intern_final", "实习事件", "暑期实习终面", ["junior"], "暑期实习终面来了。你需要证明自己不是只会把经历写得好看。", [
      option("准备业务问题", "提高实习质量。", { industryAwareness: 5, resumeQuality: 5, energy: -6 }, { finance: 2, consulting: 2, internet: 2 }, "你把项目和业务问题连起来，回答终于不像背模板。", { statePatch: { hasSummerInternship: true }, hidden: { internshipCount: 1 }, maxPatch: { bestInternshipTier: 4 } }),
      option("找内推复盘", "人脉换成功率。", { network: -3, resumeQuality: 7, mindset: -2 }, { finance: 3, internet: 2 }, "你获得了更具体的反馈，也欠下一个人情。", { statePatch: { hasSummerInternship: true }, hidden: { internshipCount: 1 }, maxPatch: { bestInternshipTier: 4 } }),
      option("临场失误", "保留经验，心态受损。", { industryAwareness: 3, mindset: -6, risk: 3 }, {}, "你没拿到理想结果，但至少知道下一次不能这样准备。")
    ], { priority: 60, condition: (run) => run.variables.resumeQuality >= 45 || run.mainRoute === "job" }),
    event("junior_pressure_warning", "高压事件", "路线压力测试", ["junior"], "你同时看保研、实习、考研和稳定岗位，日历像在提醒你：可能性也会收费。", [
      option("接受代价", "路线更坚定，精力下降。", { industryAwareness: 4, energy: -6, mindset: -2 }, {}, "你砍掉了一些不现实的分支，留下能执行的主线。", { hidden: { routeCommitment: 18 } }),
      option("换路线", "降低错配，但承诺下降。", { industryAwareness: 5, risk: -3, mindset: 1 }, {}, "你承认自己不适合原路线，转向没有那么体面，但更真实。", { hidden: { routeCommitment: -8 } }),
      option("双线硬推", "机会变多，风险也变多。", { resumeQuality: 4, risk: 8, energy: -8 }, {}, "你选择全都要，系统把它记成透支。", { hidden: { hardCarryCount: 1 } })
    ], { priority: 30, condition: (run) => run.variables.energy < 35 || run.routeCommitment < 45 }),
    event("senior_job_market", "黑天鹅事件", "秋招开放与行业收缩", ["senior"], "秋招开放，行业却突然收缩。邮件措辞很礼貌，岗位数量很诚实。", [
      option("调整岗位", "认知提升，风险下降。", { industryAwareness: 6, risk: -3, resumeQuality: 3 }, { bank: 2, public_sector: 1, consulting: 1 }, "你把目标从理想平台改成可执行组合。", { hidden: { offerCount: 1 } }),
      option("硬冲原路线", "保留上限，推高风险。", { resumeQuality: 6, risk: 7, mindset: -5 }, { finance: 3, internet: 2 }, "你继续硬冲，拒信也继续准时。", { hidden: { rejectionStreak: 2 } }),
      option("求稳转向", "稳定性上升，承诺切换。", { familySupport: 3, risk: -5, industryAwareness: 3, mindset: 1 }, { bank: 3, public_sector: 3 }, "你开始接受体面不是只有一种格式。", { statePatch: { mainRoute: "public_sector", activeRouteId: "public_sector" }, hidden: { routeCommitment: -6 } })
    ], { priority: 100 }),
    event("background_check", "风险事件", "背调追问", ["senior"], "签约前，机构要求补充经历证明。你突然发现简历上最漂亮的句子，可能也是最难解释的句子。", [
      option("主动修正", "履历缩水，风险下降。", { resumeQuality: -10, risk: -18, mindset: 3 }, {}, "你主动修正了经历，简历不那么亮了，但至少能被问下去。", { hidden: { fraudFlag: -2 } }),
      option("继续硬撑", "短期保履历，长期风险很高。", { risk: 20, mindset: -10 }, {}, "你选择继续硬撑。系统记下了这个风险点。", { flags: ["background_issue_hard"], hidden: { fraudFlag: 2, hardCarryCount: 1 } }),
      option("撤回申请", "失去机会，保住信用。", { resumeQuality: -6, risk: -10, mindset: -2 }, {}, "你撤回了申请，难受但可解释。", { hidden: { rejectionStreak: 1 } })
    ], { priority: 80, condition: (run) => run.fraudFlag >= 2 || run.variables.risk >= 70 || run.flags.includes("overpackaged_progress") }),
    event("crisis_intervention", "危机事件", "状态预警", ["freshman_1", "freshman_2", "freshman_summer_review", "sophomore", "junior", "senior"], "你的状态已经无法支撑后续安排。系统触发外部支持提醒，本阶段需要先处理恢复问题。", [
      option("接受帮助", "暂停冲刺，换取恢复。", { mindset: 22, energy: 20, risk: -22, resumeQuality: -6 }, {}, "你接受了帮助。进度慢了，但局面重新有了边界。", { hidden: { crisisCount: 1, hardCarryCount: -1 } }),
      option("暂停推进", "大幅降风险，上限降低。", { mindset: 18, energy: 18, risk: -30, resumeQuality: -10, gpaRank: -4 }, {}, "你暂停了阶段推进。简历不喜欢空档，但人需要喘气。", { flags: ["paused_stage"], hidden: { crisisCount: 1 } }),
      option("继续硬撑", "触发更严厉的失败检定。", { mindset: -18, energy: -18, risk: 18 }, {}, "你选择继续硬撑，系统立即重新检查状态。", { hidden: { hardCarryCount: 2 } })
    ], { priority: 1000, repeatable: true, forceWhen: (run) => run.variables.mindset <= 14 || run.variables.energy <= 12 || run.variables.risk >= 88 || run.hardCarryCount >= 3 })
  ];

  const endings = [
    ending("forced_crisis", "危机终止 / 强制中断", "F", 120, "你的状态没有恢复，后续安排全部中断。学校、家人或外部支持系统介入，本局提前结束。", "系统没有继续推进，因为角色已经到达极限。", (run) => run.forcedEnding === "forced_crisis"),
    ending("risk_blowup", "风险爆表", "F", 118, "风险值越过安全线，关键机会撤回，后续路线被迫中断。", "风险不是展示用的红条，而是会在最后结算的账单。", (run) => run.forcedEnding === "risk_blowup" || run.variables.risk >= 100),
    ending("trust_collapse", "简历包装翻车", "C-", 110, "你用履历换来了机会，也用解释不清的履历失去了机会。", "包装不是能力的替代品，只是把风险延后结算。", (run) => run.fraudFlag >= 3 && (run.flags.includes("background_issue_hard") || run.variables.risk >= 75)),
    ending("family_mine", "家里有矿，不装了", "S", 96, "你最终承认，有些路径从一开始就不需要排同一条队。", "这不是公开竞争胜利，而是资源结构胜利。", (run) => run.familyArrangementAccepted && run.variables.familySupport >= 90 && run.variables.money >= 60000),
    ending("finance_ticket", "金融核心入场券", "S", 90, "你拿到了核心金融方向的入场机会。门票是真的，门内的消耗也是真的。", "你拿到了门票，也看到了续费价格。", (run) => routeFit(run, "finance") >= 78 && run.variables.resumeQuality >= 68 && run.variables.knowledge >= 62 && run.variables.industryAwareness >= 58 && run.variables.risk < 70),
    ending("clear_elite", "清醒的优等生", "S", 88, "你保持了成绩、履历和状态的平衡。不是没有焦虑，而是没有把焦虑当燃料烧完。", "这不是爽文，是一次罕见的均衡。", (run) => run.variables.gpaRank >= 76 && run.variables.resumeQuality >= 62 && run.variables.mindset >= 52 && run.variables.energy >= 35 && run.variables.risk < 58),
    ending("graduate_admit", "高质量升学", "A", 84, "你成功把人生推到下一段学历里。恭喜，缓冲区加载完成。", "上岸不是终点，是换一个岸边排队。", (run) => (run.recommendationConfirmed || run.examAdmitted) && run.variables.gpaRank >= 68 && run.variables.knowledge >= 62 && run.variables.risk < 72),
    ending("internet_ba", "互联网商分转向", "A-", 80, "你把商科训练迁移到指标、产品和商业分析里。至少这一次，转向不是逃跑。", "你用表格解释世界，也被表格管理。", (run) => routeFit(run, "internet") >= 68 && run.variables.resumeQuality >= 52 && run.variables.knowledge >= 58 && run.variables.industryAwareness >= 52),
    ending("stable_public", "体制/银行稳定发展", "B+", 76, "你进入了更稳定的筛选系统。它不负责让人兴奋，但负责让下个月可预测。", "现实主义不是放弃理想，而是先把生活系统跑起来。", (run) => (routeFit(run, "public_sector") >= 64 || routeFit(run, "bank") >= 64 || run.publicSectorAdmitted) && run.variables.risk < 66 && run.variables.mindset >= 28),
    ending("audit_consulting", "审计咨询熟练工", "B", 68, "你进入标准化项目制流水线。辛苦、扎实、可迁移，像一份带页码的青春。", "跳板还在，只是你先成了板。", (run) => routeFit(run, "consulting") >= 58 && run.variables.resumeQuality >= 44 && run.variables.energy >= 14),
    ending("exam_failed_job", "考研失败后被动就业", "C", 52, "你押注升学，但分数和岗位时间表没有互相等待，最后只能接住还在开放的选项。", "计划 A 失败时，计划 B 不能只存在于嘴上。", (run) => run.mainRoute === "exam" && !run.examAdmitted && run.variables.resumeQuality >= 28),
    ending("long_confusion", "长期迷茫", "C-", 1, "你没有彻底失败，也没有真正进入任何路径。毕业像一个弹窗，提醒你试用期结束。", "未来还在，只是暂时无法填进表格。", () => true)
  ];

  return { baseVars, identities, schools, filters, stages, events, endings };
})();

let state = createShellState();

function action(id, title, description, effects, routes = {}, chips = [], extra = {}) {
  return { id, title, description, effects, routes, chips, ...extra };
}

function event(id, type, title, stages, description, options, extra = {}) {
  return { id, type, title, stages, description, options, priority: 0, ...extra };
}

function option(label, detail, effects, routes = {}, log = "", extra = {}) {
  return { label, detail, effects, routes, log, ...extra };
}

function ending(id, name, grade, priority, description, summary, match) {
  return { id, name, grade, priority, description, summary, match };
}

function createShellState() {
  return {
    view: "create",
    selected: {
      identity: CONFIG.identities[0].id,
      school: CONFIG.schools[0].id,
      filter: CONFIG.filters[0].id
    },
    hasSavedRun: Boolean(loadRun()),
    gallery: loadGallery(),
    manualModal: null
  };
}

function createRun() {
  const selection = state.selected || {
    identity: CONFIG.identities[0].id,
    school: CONFIG.schools[0].id,
    filter: CONFIG.filters[0].id
  };
  const identity = byId(CONFIG.identities, selection.identity);
  const school = byId(CONFIG.schools, selection.school);
  const filter = byId(CONFIG.filters, selection.filter);
  const run = {
    version: 2,
    view: "main",
    runSeed: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    stageIndex: 0,
    currentStage: CONFIG.stages[0].id,
    termIndex: 0,
    actionsRemaining: CONFIG.stages[0].actionPoints,
    stageActionCount: 0,
    variables: { ...CONFIG.baseVars },
    routeScores: Object.fromEntries(ROUTE_IDS.map((id) => [id, 0])),
    selected: { identity: identity.id, school: school.id, filter: filter.id },
    identityId: identity.id,
    schoolId: school.id,
    fantasyTag: filter.id,
    careerPlanningUnlocked: false,
    firstRealityContactDone: false,
    freshmanReviewCompleted: false,
    mainRoute: "undecided",
    routeIntent: "undecided",
    activeRouteId: null,
    routeCommitment: 0,
    routeLocked: false,
    committedRouteId: null,
    actionHistory: {},
    flags: [],
    eventCooldowns: {},
    crisisCount: 0,
    debtTerms: 0,
    lowMindsetTerms: 0,
    internshipCount: 0,
    bestInternshipTier: 0,
    hasSummerInternship: false,
    researchOutputLevel: 0,
    competitionLevel: 0,
    examStudyAP: 0,
    examCorrectChoices: 0,
    examDistractionAP: 0,
    offerCount: 0,
    rejectionStreak: 0,
    returnOffer: false,
    recommendationGatePassed: false,
    recommendationConfirmed: false,
    examAdmitted: false,
    abroadReady: false,
    abroadAdmitted: false,
    publicSectorReady: false,
    publicSectorAdmitted: false,
    familyArrangementAccepted: false,
    fraudFlag: 0,
    hardCarryCount: 0,
    forcedEnding: null,
    triggeredEvents: [],
    stageEventCounts: {},
    logs: [],
    manual: { v0: true, v1: false, v2: false },
    modalEvent: null,
    pendingStageSummary: null,
    lastDelta: null,
    totalChoices: 0,
    endingId: null
  };
  applyPatchToRun(run, identity.effects, identity.routes, { silent: true });
  applyPatchToRun(run, school.effects, school.routes, { silent: true });
  applyPatchToRun(run, filter.effects, filter.routes, { silent: true });
  run.logs.unshift({
    title: "档案建立",
    text: `${identity.name} / ${school.name} / ${filter.name}`,
    stage: "开局档案"
  });
  normalizeRun(run);
  return run;
}

function byId(list, id) {
  return list.find((item) => item.id === id) || list[0];
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function money(value) {
  const sign = value < 0 ? "-" : "";
  return `${sign}¥${Math.abs(Math.round(value)).toLocaleString("zh-CN")}`;
}

function normalizeRun(run) {
  if (!run.variables) run.variables = { ...CONFIG.baseVars };
  CORE_KEYS.forEach((key) => {
    if (!Number.isFinite(run.variables[key])) run.variables[key] = CONFIG.baseVars[key];
    if (key === "money") {
      run.variables[key] = Math.round(run.variables[key]);
    } else {
      run.variables[key] = clamp(Math.round(run.variables[key]), 0, 100);
    }
  });
  if (!run.routeScores) run.routeScores = {};
  ROUTE_IDS.forEach((id) => {
    run.routeScores[id] = Number.isFinite(run.routeScores[id]) ? Math.round(run.routeScores[id]) : 0;
  });
  if (!Array.isArray(run.flags)) run.flags = [];
  if (!Array.isArray(run.triggeredEvents)) run.triggeredEvents = [];
  if (!Array.isArray(run.logs)) run.logs = [];
  if (!run.stageEventCounts) run.stageEventCounts = {};
  if (!run.actionHistory) run.actionHistory = {};
  if (!run.eventCooldowns) run.eventCooldowns = {};
  if (!run.manual) run.manual = { v0: true, v1: false, v2: false };
  run.manual.v0 = true;
  run.view = ["create", "main", "ending"].includes(run.view) ? run.view : run.endingId ? "ending" : "main";
  run.stageIndex = clamp(Math.round(run.stageIndex || 0), 0, Math.max(CONFIG.stages.length - 1, 0));
  run.currentStage = CONFIG.stages[run.stageIndex]?.id || CONFIG.stages[0].id;
  run.termIndex = clamp(Math.round(run.termIndex ?? run.stageIndex), 0, Math.max(CONFIG.stages.length - 1, 0));
  run.stageActionCount = Math.max(0, Math.round(run.stageActionCount || 0));
  run.actionsRemaining = clamp(
    Math.round(run.actionsRemaining ?? CONFIG.stages[run.stageIndex]?.actionPoints ?? 0),
    0,
    CONFIG.stages[run.stageIndex]?.actionPoints ?? 0
  );
  run.mainRoute = run.mainRoute || "undecided";
  run.routeIntent = run.routeIntent || "undecided";
  run.activeRouteId = run.activeRouteId || null;
  run.committedRouteId = run.committedRouteId || null;
  run.routeLocked = Boolean(run.routeLocked);
  run.careerPlanningUnlocked = Boolean(run.careerPlanningUnlocked);
  run.firstRealityContactDone = Boolean(run.firstRealityContactDone);
  run.freshmanReviewCompleted = Boolean(run.freshmanReviewCompleted);
  run.selected = run.selected || {
    identity: run.identityId || CONFIG.identities[0].id,
    school: run.schoolId || CONFIG.schools[0].id,
    filter: run.fantasyTag || CONFIG.filters[0].id
  };
  run.selected.identity = run.selected.identity || CONFIG.identities[0].id;
  run.selected.school = run.selected.school || CONFIG.schools[0].id;
  run.selected.filter = run.selected.filter || CONFIG.filters[0].id;
  run.identityId = run.identityId || run.selected.identity;
  run.schoolId = run.schoolId || run.selected.school;
  run.fantasyTag = run.fantasyTag || run.selected.filter;
  run.modalEvent = run.modalEvent || null;
  run.pendingStageSummary = run.pendingStageSummary || null;
  run.manualModal = null;
  run.routeCommitment = clamp(Math.round(run.routeCommitment || 0), 0, 100);
  run.crisisCount = clamp(Math.round(run.crisisCount || 0), 0, 10);
  run.debtTerms = clamp(Math.round(run.debtTerms || 0), 0, 20);
  run.lowMindsetTerms = clamp(Math.round(run.lowMindsetTerms || 0), 0, 20);
  run.internshipCount = clamp(Math.round(run.internshipCount || 0), 0, 20);
  run.bestInternshipTier = clamp(Math.round(run.bestInternshipTier || 0), 0, 5);
  run.researchOutputLevel = clamp(Math.round(run.researchOutputLevel || 0), 0, 3);
  run.competitionLevel = clamp(Math.round(run.competitionLevel || 0), 0, 3);
  run.examStudyAP = clamp(Math.round(run.examStudyAP || 0), 0, 20);
  run.examCorrectChoices = clamp(Math.round(run.examCorrectChoices || 0), 0, 20);
  run.examDistractionAP = clamp(Math.round(run.examDistractionAP || 0), 0, 20);
  run.offerCount = clamp(Math.round(run.offerCount || 0), 0, 10);
  run.rejectionStreak = clamp(Math.round(run.rejectionStreak || 0), 0, 20);
  run.fraudFlag = clamp(Math.round(run.fraudFlag || 0), 0, 10);
  run.hardCarryCount = clamp(Math.round(run.hardCarryCount || 0), 0, 8);
  syncManualUnlocks(run);
}

function syncManualUnlocks(run) {
  if (run.firstRealityContactDone && run.freshmanReviewCompleted) {
    run.careerPlanningUnlocked = true;
    run.manual.v1 = true;
  }
  if (run.view === "ending" || run.endingId) {
    run.manual.v2 = true;
  }
}

function saveRun(run) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(run));
}

function loadRun() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== 2) return null;
    normalizeRun(parsed);
    return parsed;
  } catch {
    return null;
  }
}

function clearRun() {
  localStorage.removeItem(STORAGE_KEY);
}

function loadGallery() {
  try {
    const raw = localStorage.getItem(GALLERY_KEY);
    if (!raw) return { endings: [], events: [], tags: [] };
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return { endings: parsed, events: [], tags: [] };
    return {
      endings: Array.isArray(parsed.endings) ? parsed.endings : [],
      events: Array.isArray(parsed.events) ? parsed.events : [],
      tags: Array.isArray(parsed.tags) ? parsed.tags : []
    };
  } catch {
    return { endings: [], events: [], tags: [] };
  }
}

function saveGallery(gallery) {
  localStorage.setItem(GALLERY_KEY, JSON.stringify(gallery));
}

function unlockEnding(endingId) {
  const gallery = loadGallery();
  if (!gallery.endings.includes(endingId)) gallery.endings.push(endingId);
  saveGallery(gallery);
  state.gallery = gallery;
}

function unlockEvent(eventId) {
  const gallery = loadGallery();
  if (!gallery.events.includes(eventId)) gallery.events.push(eventId);
  saveGallery(gallery);
  if (state.gallery) state.gallery = gallery;
}

function applyPatchToRun(run, effects = {}, routes = {}, extra = {}) {
  const before = { ...run.variables };
  Object.entries(effects || {}).forEach(([key, value]) => {
    if (key in run.variables) run.variables[key] += value;
  });
  Object.entries(routes || {}).forEach(([key, value]) => {
    if (key in run.routeScores) run.routeScores[key] += value;
  });
  Object.entries(extra.hidden || {}).forEach(([key, value]) => {
    if (typeof run[key] === "number") run[key] += value;
  });
  Object.entries(extra.maxPatch || {}).forEach(([key, value]) => {
    if (typeof run[key] === "number") run[key] = Math.max(run[key], value);
  });
  Object.entries(extra.statePatch || {}).forEach(([key, value]) => {
    run[key] = value;
  });
  const flags = extra.flags || extra.flagsAdd || [];
  flags.forEach((flag) => {
    if (!run.flags.includes(flag)) run.flags.push(flag);
  });
  if (Array.isArray(extra.flagsRemove)) {
    run.flags = run.flags.filter((flag) => !extra.flagsRemove.includes(flag));
  }
  normalizeRun(run);
  if (!extra.silent) run.lastDelta = diffVariables(before, run.variables);
}

function diffVariables(before, after) {
  return CORE_KEYS.map((key) => ({ key, delta: after[key] - before[key] })).filter((item) => item.delta !== 0);
}

function stage() {
  return CONFIG.stages[state.stageIndex];
}

function startNewRun() {
  state = createRun();
  state.hasSavedRun = true;
  saveRun(state);
  render();
}

function continueRun() {
  const saved = loadRun();
  if (!saved) return;
  state = saved;
  state.manualModal = null;
  render();
}

function resetCurrentRun() {
  clearRun();
  state = createShellState();
  render();
}

function restartFromEnding() {
  const gallery = loadGallery();
  clearRun();
  state = createShellState();
  state.gallery = gallery;
  render();
}

function selectOption(group, id) {
  state.selected[group] = id;
  render();
}

function chooseAction(actionId) {
  const current = stage();
  if (!current || state.actionsRemaining <= 0 || state.modalEvent || state.pendingStageSummary) return;
  const selectedAction = current.actions.find((item) => item.id === actionId);
  if (!selectedAction || !isActionAvailable(selectedAction, state)) return;
  state.totalChoices += 1;
  state.stageActionCount += 1;
  state.actionsRemaining -= 1;
  state.actionHistory[selectedAction.id] = (state.actionHistory[selectedAction.id] || 0) + 1;
  applyPatchToRun(state, selectedAction.effects, selectedAction.routes, {
    hidden: selectedAction.hidden,
    maxPatch: selectedAction.maxPatch,
    statePatch: selectedAction.statePatch,
    flags: selectedAction.flags
  });
  if (state.careerPlanningUnlocked && Object.keys(selectedAction.routes || {}).length) {
    state.routeCommitment = clamp(state.routeCommitment + 2, 0, 100);
  }
  state.logs.unshift({
    title: selectedAction.title,
    text: selectedAction.description,
    stage: current.name
  });
  normalizeRun(state);
  if (checkForcedFailure(state)) {
    finishRun();
    return;
  }
  const nextEvent = chooseEvent(state);
  if (nextEvent) {
    openEvent(nextEvent);
    return;
  }
  if (state.actionsRemaining <= 0) {
    completeStage();
    return;
  }
  saveRun(state);
  render();
}

function chooseEventOption(eventId, optionIndex) {
  const currentEvent = CONFIG.events.find((item) => item.id === eventId);
  const selectedOption = currentEvent?.options[optionIndex];
  if (!currentEvent || !selectedOption) return;
  state.totalChoices += 1;
  applyPatchToRun(state, selectedOption.effects, selectedOption.routes, {
    hidden: selectedOption.hidden,
    maxPatch: selectedOption.maxPatch,
    statePatch: selectedOption.statePatch,
    flags: selectedOption.flags
  });
  state.logs.unshift({
    title: `${currentEvent.title}：${selectedOption.label}`,
    text: selectedOption.log || selectedOption.detail,
    stage: stage()?.name || "阶段"
  });
  state.modalEvent = null;
  normalizeRun(state);
  if (checkForcedFailure(state)) {
    finishRun();
    return;
  }
  if (state.actionsRemaining <= 0) {
    const nextEvent = chooseEvent(state);
    if (nextEvent) {
      openEvent(nextEvent);
      return;
    }
    completeStage();
    return;
  }
  saveRun(state);
  render();
}

function chooseEvent(run) {
  const current = CONFIG.stages[run.stageIndex];
  if (!current) return null;
  const count = run.stageEventCounts[current.id] || 0;
  const forced = CONFIG.events
    .filter((item) => canTriggerEvent(item, run, current) && item.forceWhen?.(run))
    .sort((a, b) => b.priority - a.priority)[0];
  if (forced) return forced;
  if (count >= current.eventSlots) return null;
  const candidates = CONFIG.events
    .filter((item) => canTriggerEvent(item, run, current) && !item.forceWhen)
    .sort((a, b) => b.priority - a.priority);
  if (!candidates.length) return null;
  const topPriority = candidates[0].priority;
  const top = candidates.filter((item) => item.priority === topPriority);
  const index = seededIndex(run, top.length);
  return top[index];
}

function canTriggerEvent(item, run, current) {
  if (!item.stages.includes(current.id)) return false;
  if (!item.repeatable && run.triggeredEvents.includes(item.id)) return false;
  if (item.condition && !item.condition(run)) return false;
  return true;
}

function seededIndex(run, length) {
  if (length <= 1) return 0;
  const text = `${run.runSeed}:${run.stageIndex}:${run.totalChoices}:${run.triggeredEvents.length}`;
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  return hash % length;
}

function openEvent(nextEvent) {
  markEventTriggered(state, nextEvent.id);
  state.modalEvent = nextEvent.id;
  saveRun(state);
  render();
}

function markEventTriggered(run, eventId) {
  const current = CONFIG.stages[run.stageIndex];
  const stageId = current?.id || "unknown";
  if (!run.stageEventCounts) run.stageEventCounts = {};
  if (!run.triggeredEvents.includes(eventId)) run.triggeredEvents.push(eventId);
  run.stageEventCounts[stageId] = (run.stageEventCounts[stageId] || 0) + 1;
  unlockEvent(eventId);
}

function completeStage() {
  const current = stage();
  if (!current || state.pendingStageSummary) return;
  const settlement = applyStageSettlement(state, current);
  if (checkForcedFailure(state)) {
    finishRun();
    return;
  }
  state.pendingStageSummary = {
    title: `${current.name}结算`,
    text: settlement.text || current.summary,
    notes: settlement.notes
  };
  saveRun(state);
  render();
}

function applyStageSettlement(run, current) {
  const before = { ...run.variables };
  const notes = [];
  if (run.variables.money < 0) {
    run.debtTerms += 1;
    run.variables.risk += run.variables.money < -12000 ? 7 : 4;
    run.variables.mindset -= 2;
    notes.push("现金流为负，风险和心态压力上升。");
  } else {
    run.debtTerms = 0;
  }
  if (run.variables.mindset < 25) {
    run.lowMindsetTerms += 1;
    run.variables.energy -= 3;
    notes.push("心态偏低，下一阶段可用精力被压缩。");
  } else {
    run.lowMindsetTerms = 0;
  }
  if (run.variables.energy < 18) {
    run.variables.risk += 4;
    run.variables.mindset -= 2;
    notes.push("精力低位运行，危机事件权重上升。");
  }
  if (current.id === "freshman_summer_review") {
    if (run.firstRealityContactDone && run.freshmanReviewCompleted) {
      run.careerPlanningUnlocked = true;
      run.manual.v1 = true;
      notes.push("路径复盘手册 V1 已解锁。");
    } else if (run.variables.industryAwareness < 30) {
      run.variables.risk += 3;
      notes.push("职业规划延迟解锁，大二路线判断会更模糊。");
    }
  }
  if (current.id === "sophomore" && run.variables.resumeQuality < 25) {
    run.variables.mindset -= 4;
    run.variables.risk += 4;
    notes.push("大二结束仍缺少有效履历，后续补救成本上升。");
  }
  if (current.id === "junior") {
    if (run.mainRoute !== "undecided") {
      run.routeLocked = true;
      run.committedRouteId = run.activeRouteId || run.routeIntent;
      run.routeCommitment = Math.max(run.routeCommitment, 58);
      notes.push("大三分流完成，主路线已锁定。");
    } else {
      run.variables.risk += 5;
      notes.push("大三仍未形成主线，大四补救压力上升。");
    }
    if (run.variables.gpaRank >= 82 && run.researchOutputLevel >= 1 && run.variables.risk < 65) {
      run.recommendationGatePassed = true;
      notes.push("保研硬门槛进入可争取区。");
    }
  }
  normalizeRun(run);
  run.lastDelta = diffVariables(before, run.variables);
  if (notes.length) {
    run.logs.unshift({
      title: "阶段结算",
      text: notes.join(" "),
      stage: current.name
    });
  }
  return { text: current.summary, notes };
}

function goNextStage() {
  state.pendingStageSummary = null;
  state.stageIndex += 1;
  if (state.stageIndex >= CONFIG.stages.length) {
    finishRun();
    return;
  }
  const next = stage();
  state.currentStage = next.id;
  state.termIndex = state.stageIndex;
  state.actionsRemaining = next.actionPoints;
  state.stageActionCount = 0;
  state.modalEvent = null;
  normalizeRun(state);
  if (checkForcedFailure(state)) {
    finishRun();
    return;
  }
  saveRun(state);
  render();
}

function checkForcedFailure(run) {
  if (run.variables.mindset <= 0 || run.variables.energy <= 0) {
    run.forcedEnding = "forced_crisis";
    return true;
  }
  if (run.variables.risk >= 100) {
    run.forcedEnding = "risk_blowup";
    return true;
  }
  if (run.variables.money < -20000 && run.variables.familySupport < 30) {
    run.variables.risk = 100;
    run.forcedEnding = "risk_blowup";
    return true;
  }
  if (run.lowMindsetTerms >= 3 && run.stageIndex >= 3) {
    run.forcedEnding = "forced_crisis";
    return true;
  }
  return false;
}

function finishRun() {
  computeFinalOutcomes(state);
  const finalEnding = getEnding(state);
  state.view = "ending";
  state.endingId = finalEnding.id;
  state.manual.v2 = true;
  state.modalEvent = null;
  state.pendingStageSummary = null;
  state.manualModal = null;
  unlockEnding(finalEnding.id);
  saveRun(state);
  render();
}

function computeFinalOutcomes(run) {
  if (run.mainRoute === "exam") {
    const examScore =
      run.variables.knowledge * 0.42 +
      run.variables.gpaRank * 0.22 +
      run.variables.mindset * 0.14 +
      run.examStudyAP * 6 +
      run.examCorrectChoices * 4 -
      run.examDistractionAP * 6 -
      run.variables.risk * 0.12;
    run.examAdmitted = run.examAdmitted || examScore >= 72;
  }
  if (run.recommendationGatePassed && run.variables.gpaRank >= 78 && run.variables.risk < 70) {
    run.recommendationConfirmed = true;
  }
  if (run.publicSectorReady && run.variables.knowledge >= 62 && run.variables.risk <= 58 && run.variables.mindset >= 35) {
    run.publicSectorAdmitted = true;
  }
  if (run.abroadReady && run.variables.money >= 30000 && run.variables.resumeQuality >= 45) {
    run.abroadAdmitted = true;
  }
  if (run.offerCount <= 0) {
    const bestJobFit = Math.max(routeFit(run, "finance"), routeFit(run, "consulting"), routeFit(run, "internet"), routeFit(run, "bank"));
    if (run.variables.resumeQuality >= 52 && bestJobFit >= 62 && run.variables.risk < 82) run.offerCount = 1;
  }
  normalizeRun(run);
}

function getEnding(run) {
  const ordered = [...CONFIG.endings].sort((a, b) => b.priority - a.priority);
  return ordered.find((item) => item.match(run)) || CONFIG.endings[CONFIG.endings.length - 1];
}

function isActionAvailable(item, run) {
  return !item.requires || item.requires(run);
}

function dominantRoute(run = state) {
  const entries = Object.entries(run.routeScores || {}).sort((a, b) => b[1] - a[1]);
  return entries[0]?.[0] || "finance";
}

function routeFit(run, routeId) {
  const v = run.variables;
  const routeBonus = clamp((run.routeScores?.[routeId] || 0) * 0.7, -10, 18);
  const moneyScore = clamp(v.money / 1000, -20, 100);
  const inverseRisk = 100 - v.risk;
  let score = 0;
  if (routeId === "finance") {
    score = v.resumeQuality * 0.24 + v.knowledge * 0.2 + v.industryAwareness * 0.2 + v.network * 0.16 + v.mindset * 0.1 + inverseRisk * 0.1;
  } else if (routeId === "bank") {
    score = v.gpaRank * 0.22 + v.familySupport * 0.18 + v.mindset * 0.16 + v.knowledge * 0.18 + inverseRisk * 0.18 + v.resumeQuality * 0.08;
  } else if (routeId === "consulting") {
    score = v.resumeQuality * 0.24 + v.knowledge * 0.18 + v.energy * 0.16 + v.mindset * 0.14 + v.industryAwareness * 0.14 + v.network * 0.1 + inverseRisk * 0.04;
  } else if (routeId === "internet") {
    score = v.knowledge * 0.25 + v.industryAwareness * 0.22 + v.resumeQuality * 0.2 + v.energy * 0.1 + v.mindset * 0.1 + inverseRisk * 0.08 + (run.flags.includes("data_skill") ? 8 : 0);
  } else if (routeId === "graduate") {
    score = v.gpaRank * 0.32 + v.knowledge * 0.28 + v.mindset * 0.14 + inverseRisk * 0.12 + run.researchOutputLevel * 5 + run.competitionLevel * 2;
  } else if (routeId === "public_sector") {
    score = v.knowledge * 0.24 + v.mindset * 0.22 + v.familySupport * 0.18 + inverseRisk * 0.22 + v.gpaRank * 0.1;
  } else if (routeId === "family") {
    score = v.familySupport * 0.5 + moneyScore * 0.2 + v.mindset * 0.1 + v.network * 0.1 + inverseRisk * 0.1;
  } else if (routeId === "abroad") {
    score = moneyScore * 0.35 + v.knowledge * 0.18 + v.resumeQuality * 0.18 + v.gpaRank * 0.12 + v.mindset * 0.08 + v.industryAwareness * 0.09;
  }
  if (v.risk > 80 || v.energy < 15) score -= 12;
  return clamp(Math.round(score + routeBonus), 0, 100);
}

function routeStatus(score, run = state) {
  if (run.variables.risk > 80 || run.variables.energy < 15) return "错配高危";
  if (score >= 80) return "强适配";
  if (score >= 60) return "标准适配";
  if (score >= 40) return "可试探";
  return "缺口明显";
}

function routeGap(routeId, run = state) {
  const v = run.variables;
  const gaps = [];
  const need = (condition, label) => {
    if (!condition) gaps.push(label);
  };
  if (routeId === "finance") {
    need(v.resumeQuality >= 65, "履历");
    need(v.knowledge >= 60, "知识");
    need(v.industryAwareness >= 58, "认知");
    need(v.network >= 42, "人脉");
  } else if (routeId === "internet") {
    need(v.knowledge >= 55, "数据/知识");
    need(v.industryAwareness >= 50, "业务认知");
    need(v.resumeQuality >= 45, "项目履历");
  } else if (routeId === "graduate") {
    need(v.gpaRank >= 72, "绩点");
    need(v.knowledge >= 60, "知识");
    need(run.researchOutputLevel >= 1 || run.examStudyAP >= 2, "科研/备考");
  } else if (routeId === "public_sector") {
    need(v.knowledge >= 58, "笔试知识");
    need(v.mindset >= 40, "心态");
    need(v.risk <= 55, "风险控制");
  } else if (routeId === "bank") {
    need(v.gpaRank >= 60, "绩点");
    need(v.familySupport >= 40, "家庭解释");
    need(v.risk <= 60, "低风险");
  } else if (routeId === "consulting") {
    need(v.resumeQuality >= 45, "项目履历");
    need(v.energy >= 35, "精力");
    need(v.knowledge >= 50, "知识");
  } else if (routeId === "abroad") {
    need(v.money >= 30000, "现金");
    need(v.resumeQuality >= 45, "材料");
    need(v.knowledge >= 45, "语言/知识");
  } else if (routeId === "family") {
    need(v.familySupport >= 75, "家庭支持");
    need(v.mindset >= 30, "自主感");
  }
  return gaps.length ? gaps.slice(0, 3).join("、") : "核心门槛已齐";
}

function render() {
  const app = document.getElementById("app");
  if (!app) return;
  if (state.view === "create") {
    app.innerHTML = renderCreate();
  } else if (state.view === "ending") {
    app.innerHTML = renderEnding();
  } else {
    app.innerHTML = renderMain();
  }
  bindEvents(app);
}

function icon(name) {
  const icons = {
    school: `<svg viewBox="0 0 24 24"><path d="M3 8.7 12 4l9 4.7-9 4.7L3 8.7Zm3.2 2.1v4.1L12 18l5.8-3.1v-4.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    restore: `<svg viewBox="0 0 24 24"><path d="M4 4v6h6M20 20v-6h-6M7.5 16.5A7 7 0 1 0 6 10" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    casino: `<svg viewBox="0 0 24 24"><path d="M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm1.5 4.5h.01m7 0h.01M8.5 15.5h.01m7 0h.01M12 12h.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    menu_book: `<svg viewBox="0 0 24 24"><path d="M5 5.5h8.5a2.5 2.5 0 0 1 2.5 2.5v10.5H7.5A2.5 2.5 0 0 0 5 21V5.5Zm14 0h-3v13h3a1 1 0 0 1 1 1V6.5a1 1 0 0 0-1-1Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    route: `<svg viewBox="0 0 24 24"><path d="M6 18h2.5a2.5 2.5 0 0 0 0-5H7a3 3 0 1 1 0-6h11m-2-2 2 2-2 2m-8 8-2 2 2 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    history_edu: `<svg viewBox="0 0 24 24"><path d="M7 5.5h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-4 3v-14a2 2 0 0 1 2-2Zm2.2 4.1h5.6m-5.6 3.2H13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    restart_alt: `<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v5h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    touch_app: `<svg viewBox="0 0 24 24"><path d="M12 3.5a2.5 2.5 0 0 0-2.5 2.5v6.5l-1.1-1.1a1.7 1.7 0 0 0-2.4 2.4l4.3 4.3A3 3 0 0 0 12.4 19H15a3 3 0 0 0 3-3v-4.5a2 2 0 0 0-4 0V9a2 2 0 0 0-2-2h0Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    lock: `<svg viewBox="0 0 24 24"><path d="M7 11V8.5a5 5 0 1 1 10 0V11m-9 0h8a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    arrow_forward: `<svg viewBox="0 0 24 24"><path d="M5 12h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24"><path d="M20 6v5h-5M4 18v-5h5m10.2-2A7 7 0 0 0 7.6 6.6M4.8 13A7 7 0 0 0 16.4 17.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    delete: `<svg viewBox="0 0 24 24"><path d="M5 7h14M10 11v5m4-5v5M9 7l1-2h4l1 2m-8 0 1 11a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2l1-11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    check: `<svg viewBox="0 0 24 24"><path d="m5 12 4.2 4.2L19 6.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };
  return `<span class="icon" aria-hidden="true">${icons[name] || ""}</span>`;
}

function renderTopbar(title, meta = "") {
  return `
    <header class="topbar">
      <div class="brand">
        ${icon("school")}
        <h1>${escapeHtml(title)}</h1>
      </div>
      <div class="topbar-meta">${escapeHtml(meta)}</div>
    </header>
  `;
}

function renderCreate() {
  const preview = previewVariables();
  return `
    ${renderTopbar("商科生模拟器", "MVP v2")}
    <main class="screen">
      <section class="intro">
        <p class="eyebrow">STAGE 1/7 · ARCHIVE</p>
        <h2>开局档案</h2>
        <p>开局只建立入学档案和入学滤镜，不开放正式职业规划。路线要等大一现实接触和暑假复盘后才有资格选择。</p>
        ${renderManualStrip({ v0: true, v1: false, v2: false })}
        <div class="button-row">
          ${state.hasSavedRun ? `<button class="btn secondary" data-action="continue">${icon("restore")}继续上一局</button>` : ""}
          <button class="btn ghost" data-action="randomize">${icon("casino")}随机档案</button>
        </div>
      </section>

      ${renderChoiceSection("家庭背景", "identity", CONFIG.identities, "1/3")}
      <div class="divider"></div>
      ${renderChoiceSection("学校类型", "school", CONFIG.schools, "2/3")}
      <div class="divider"></div>
      ${renderChoiceSection("入学滤镜", "filter", CONFIG.filters, "3/3", true)}
    </main>
    ${renderBottomPanel(preview, "开局档案是第 1/7 阶段，正式路线尚未开放", "进入大一上", "start")}
    ${state.manualModal ? renderManualModal(state.manualModal, preview) : ""}
  `;
}

function renderChoiceSection(title, group, items, step, twoCols = false) {
  return `
    <section class="section">
      <div class="section-head">
        <h3>${escapeHtml(title)}</h3>
        <span class="step-chip">${escapeHtml(step)}</span>
      </div>
      <div class="card-grid ${twoCols ? "two" : ""}">
        ${items
          .map((item) => {
            const selected = state.selected[group] === item.id;
            return `
              <button class="choice-card ${selected ? "selected" : ""}" data-select-group="${group}" data-select-id="${item.id}">
                ${selected ? `<span class="selected-flag">已选择</span>` : ""}
                <h4>${escapeHtml(item.name)}</h4>
                <p>${escapeHtml(item.description)}</p>
                <div class="effect-list">${item.chips.map((chip) => renderEffectChip(chip)).join("")}</div>
              </button>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function previewVariables() {
  const preview = {
    variables: { ...CONFIG.baseVars },
    routeScores: Object.fromEntries(ROUTE_IDS.map((id) => [id, 0])),
    manual: { v0: true, v1: false, v2: false },
    flags: []
  };
  const identity = byId(CONFIG.identities, state.selected.identity);
  const school = byId(CONFIG.schools, state.selected.school);
  const filter = byId(CONFIG.filters, state.selected.filter);
  applyPatchToRun(preview, identity.effects, identity.routes, { silent: true });
  applyPatchToRun(preview, school.effects, school.routes, { silent: true });
  applyPatchToRun(preview, filter.effects, filter.routes, { silent: true });
  return preview;
}

function renderMain() {
  const current = stage();
  if (!current) return renderEnding();
  const mainRoute = mainRouteLabel(state.mainRoute);
  return `
    ${renderTopbar(current.name, `第 ${current.order}/7 阶段 · AP ${state.actionsRemaining}/${current.actionPoints}`)}
    <main class="screen">
      <section class="intro stage-card">
        <p class="eyebrow">BUSINESS SCHOOL RUN · ${escapeHtml(current.subtitle)}</p>
        <h2>${escapeHtml(current.name)}</h2>
        <p>${escapeHtml(current.description)}</p>
        <div class="meta-line">
          <span class="status-chip primary">${escapeHtml(mainRoute)}</span>
          <span class="${riskChipClass(state.variables.risk)}">${escapeHtml(riskLabel(state.variables.risk))}</span>
          <span class="${state.variables.mindset <= 24 ? "status-chip danger" : "status-chip"}">心态 ${state.variables.mindset}/100</span>
          <span class="${state.variables.energy <= 18 ? "status-chip danger" : "status-chip"}">精力 ${state.variables.energy}/100</span>
        </div>
        ${renderManualStrip(state.manual)}
        ${renderRouteBoard()}
        <div class="button-row">
          <button class="btn ghost" data-action="reset-run">${icon("restart_alt")}重开本局</button>
        </div>
      </section>

      <section class="section variable-panel">
        <div class="section-head">
          <h3>核心变量</h3>
          <span class="step-chip">10 项</span>
        </div>
        ${renderMeters(state)}
      </section>

      <section class="section">
        <div class="section-head">
          <h3>本阶段行动</h3>
          <span class="step-chip">剩余 ${state.actionsRemaining} AP</span>
        </div>
        ${current.actions.map(renderActionCard).join("")}
      </section>

      <section class="section">
        <div class="section-head">
          <h3>最近记录</h3>
          <span class="step-chip">${state.logs.length} 条</span>
        </div>
        ${renderLogList()}
      </section>
    </main>
    ${renderBottomPanel(state, "行动会改变变量并触发阶段事件，存档自动写入 v2", "本局存档中", null)}
    ${state.modalEvent ? renderEventModal(state.modalEvent) : ""}
    ${state.pendingStageSummary ? renderSummaryModal() : ""}
    ${state.manualModal ? renderManualModal(state.manualModal, state) : ""}
  `;
}

function renderManualStrip(manual) {
  const buttons = [
    { id: "v0", label: "生存手册 V0", unlocked: manual.v0, icon: "menu_book" },
    { id: "v1", label: "路径复盘 V1", unlocked: manual.v1, icon: "route" },
    { id: "v2", label: "结局复盘 V2", unlocked: manual.v2, icon: "history_edu" }
  ];
  return `
    <div class="manual-strip">
      ${buttons
        .map(
          (item) => `
            <button class="manual-button ${item.unlocked ? "unlocked" : "locked"}" ${item.unlocked ? `data-manual="${item.id}"` : "disabled"}>
              ${icon(item.icon)}${escapeHtml(item.label)}
            </button>
          `
        )
        .join("")}
    </div>
  `;
}

function renderRouteBoard() {
  if (!state.careerPlanningUnlocked) {
    return `
      <div class="route-board locked">
        <div class="route-pill">
          <strong>V1 未解锁</strong>
          完成现实接触和大一暑假复盘后，才开放路线适配与缺口。
        </div>
      </div>
    `;
  }
  const routes = ["finance", "bank", "consulting", "internet", "graduate", "public_sector", "abroad", "family"];
  return `
    <div class="route-board route-fit-board">
      ${routes
        .map((id) => {
          const score = routeFit(state, id);
          return `
            <div class="route-pill route-fit-card ${score >= 80 ? "strong" : score >= 60 ? "standard" : score < 40 ? "weak" : ""}">
              <strong>${escapeHtml(routeShortLabel(id))} ${score}</strong>
              <span>${escapeHtml(routeStatus(score))}</span>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderActionCard(item) {
  const available = isActionAvailable(item, state);
  return `
    <button class="action-card ${available ? "" : "locked"}" data-action-id="${item.id}" ${available ? "" : "disabled"}>
      <h4>${escapeHtml(item.title)}</h4>
      <p>${escapeHtml(item.description)}</p>
      <div class="effect-list">${item.chips.map((chip) => renderEffectChip(chip)).join("")}</div>
      <footer>
        <span class="status-chip">${icon(available ? "touch_app" : "lock")} ${available ? "选择行动" : escapeHtml(item.disabledReason || "暂不可用")}</span>
        <span class="status-chip primary">${escapeHtml(routeHint(item.routes))}</span>
      </footer>
    </button>
  `;
}

function renderEventModal(eventId) {
  const currentEvent = CONFIG.events.find((item) => item.id === eventId);
  if (!currentEvent) return "";
  const isDanger = currentEvent.type.includes("危机") || currentEvent.type.includes("风险") || currentEvent.type.includes("高压") || currentEvent.type.includes("黑天鹅");
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="event-title">
      <section class="event-modal ${isDanger ? "danger" : ""} event-modal-v2">
        <header>
          <div class="event-type">${escapeHtml(currentEvent.type)} · ${escapeHtml(stage()?.name || "阶段")}</div>
          <h3 id="event-title">${escapeHtml(currentEvent.title)}</h3>
        </header>
        <div class="body">
          <p>${escapeHtml(currentEvent.description)}</p>
          <div class="event-context">
            ${renderMetric("心态", `${state.variables.mindset}/100`, metricStatus("mindset", state.variables.mindset))}
            ${renderMetric("精力", `${state.variables.energy}/100`, metricStatus("energy", state.variables.energy))}
            ${renderMetric("风险", riskShort(state.variables.risk), metricStatus("risk", state.variables.risk))}
            ${renderMetric("现金", money(state.variables.money), metricStatus("money", state.variables.money))}
          </div>
          <div class="modal-options">
            ${currentEvent.options
              .map(
                (item, index) => `
                  <button class="option-button" data-event-id="${currentEvent.id}" data-option-index="${index}">
                    <strong>${escapeHtml(item.label)}</strong>
                    <p>${escapeHtml(item.detail)}</p>
                    <div class="effect-list">${renderOptionEffects(item)}</div>
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderSummaryModal() {
  const summary = state.pendingStageSummary;
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="summary-title">
      <section class="event-modal summary-modal">
        <header>
          <div class="event-type">STAGE SUMMARY</div>
          <h3 id="summary-title">${escapeHtml(summary.title)}</h3>
        </header>
        <div class="body">
          <p>${escapeHtml(summary.text)}</p>
          ${summary.notes?.length ? `<div class="summary-notes">${summary.notes.map((note) => `<p>${escapeHtml(note)}</p>`).join("")}</div>` : ""}
          ${state.lastDelta?.length ? `<div class="effect-list">${state.lastDelta.map((item) => renderEffectChip(`${variableLabel(item.key)} ${formatDelta(item.delta)}`)).join("")}</div>` : ""}
          <div class="button-row">
            <button class="btn" data-action="next-stage">${icon("arrow_forward")}${state.stageIndex + 1 >= CONFIG.stages.length ? "进入结局" : "进入下一阶段"}</button>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderEnding() {
  const finalEnding = CONFIG.endings.find((item) => item.id === state.endingId) || getEnding(state);
  const gallery = loadGallery();
  const unlocked = CONFIG.endings.filter((item) => gallery.endings.includes(item.id)).length;
  const mainRoute = mainRouteLabel(state.mainRoute);
  return `
    ${renderTopbar("终局结算", `${unlocked}/${CONFIG.endings.length} Endings`)}
    <main class="screen compact-bottom">
      <section class="intro ending-hero">
        <p class="eyebrow">FINAL RESULT · STAGE 7/7</p>
        <span class="ending-grade">${escapeHtml(finalEnding.grade)}</span>
        <h2>${escapeHtml(finalEnding.name)}</h2>
        <p>${escapeHtml(finalEnding.description)}</p>
        ${renderManualStrip({ ...state.manual, v2: true })}
      </section>

      <section class="resume-card ending-manual">
        <div class="section-head">
          <h3>路径摘要</h3>
          <span class="step-chip">${escapeHtml(mainRoute)}</span>
        </div>
        <p>${escapeHtml(finalEnding.summary)}</p>
        <div class="effect-list">
          ${renderEffectChip(`事件 ${state.triggeredEvents.length}/${CONFIG.events.length}`)}
          ${renderEffectChip(`最高实习 T${state.bestInternshipTier}`)}
          ${renderEffectChip(`路线承诺 ${state.routeCommitment}`)}
          ${renderEffectChip(`V2 已解锁`)}
        </div>
      </section>

      <section class="section variable-panel">
        <div class="section-head">
          <h3>变量结算</h3>
          <span class="step-chip">10 项</span>
        </div>
        ${renderMeters(state)}
      </section>

      <section class="section">
        <div class="section-head">
          <h3>关键记录</h3>
          <span class="step-chip">${state.logs.length} 条</span>
        </div>
        ${renderLogList(6)}
      </section>

      <section class="section">
        <div class="section-head">
          <h3>结局图鉴</h3>
          <span class="step-chip">${unlocked}/${CONFIG.endings.length}</span>
        </div>
        <div class="gallery-grid">
          ${CONFIG.endings
            .map(
              (item) => `
                <div class="gallery-card ${gallery.endings.includes(item.id) ? "" : "locked"}">
                  <strong>${escapeHtml(gallery.endings.includes(item.id) ? item.name : "未解锁结局")}</strong>
                  <p>${escapeHtml(gallery.endings.includes(item.id) ? item.grade : "??")}</p>
                </div>
              `
            )
            .join("")}
        </div>
      </section>

      <div class="button-row">
        <button class="btn" data-action="restart">${icon("refresh")}重新开始</button>
        <button class="btn secondary" data-action="reset-gallery">${icon("delete")}清空图鉴</button>
      </div>
    </main>
    ${state.manualModal ? renderManualModal(state.manualModal, state) : ""}
  `;
}

function renderManualModal(version, run) {
  const content = manualContent(version, run);
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="manual-title">
      <section class="event-modal manual-card">
        <header>
          <div class="event-type">RULE MANUAL</div>
          <h3 id="manual-title">${escapeHtml(content.title)}</h3>
        </header>
        <div class="body">
          ${content.sections
            .map(
              (section) => `
                <div class="manual-section">
                  <h4>${escapeHtml(section.title)}</h4>
                  <p>${escapeHtml(section.text)}</p>
                  ${section.items ? `<div class="effect-list">${section.items.map((item) => renderEffectChip(item)).join("")}</div>` : ""}
                </div>
              `
            )
            .join("")}
          <div class="button-row">
            <button class="btn" data-action="close-manual">${icon("check")}知道了</button>
          </div>
        </div>
      </section>
    </div>
  `;
}

function manualContent(version, run) {
  if (version === "v1") {
    const routes = ["finance", "bank", "consulting", "internet", "graduate", "public_sector", "abroad", "family"];
    return {
      title: "路径复盘手册 V1",
      sections: [
        {
          title: "解锁状态",
          text: "你完成了现实接触和大一暑假复盘。职业规划现在不再是幻想选择，而是路线适配、门槛缺口和代价比较。",
          items: [`主倾向 ${routeShortLabel(run.routeIntent)}`, `承诺度 ${run.routeCommitment}`, `主路线 ${mainRouteLabel(run.mainRoute)}`]
        },
        {
          title: "路线适配",
          text: routes.map((id) => `${routeShortLabel(id)} ${routeFit(run, id)}（${routeGap(id, run)}）`).join("；"),
          items: ["60+ 可作为主路线", "80+ 具备高阶候选基础", "高风险/低精力会压低适配"]
        },
        {
          title: "大二建议",
          text: "补绩点、补实习、补数据技能、补科研或补现金流，不要把所有路线同时推进到大三。",
          items: ["履历 <45 优先实习/项目", "绩点 <72 慎押保研", "风险 >70 先降风险"]
        }
      ]
    };
  }
  if (version === "v2") {
    const finalEnding = CONFIG.endings.find((item) => item.id === run.endingId) || getEnding(run);
    return {
      title: "结局复盘手册 V2",
      sections: [
        {
          title: "本局结论",
          text: `${finalEnding.name}。${finalEnding.summary}`,
          items: [`主路线 ${mainRouteLabel(run.mainRoute)}`, `承诺度 ${run.routeCommitment}`, `风险 ${riskShort(run.variables.risk)}`]
        },
        {
          title: "关键拐点",
          text: run.logs.slice(0, 5).map((log) => `${log.stage}：${log.title}`).join("；") || "本局记录不足。",
          items: [`事件 ${run.triggeredEvents.length}`, `实习 T${run.bestInternshipTier}`, `Offer ${run.offerCount}`]
        },
        {
          title: "下局提示",
          text: "早期现实接触决定 V1 解锁速度；大二形成有效履历；大三锁定主线；大四不要让风险和心态同时触底。",
          items: ["风险不是装饰", "路线互斥要尽早处理", "心态/精力是硬约束"]
        }
      ]
    };
  }
  return {
    title: "商科生生存手册 V0",
    sections: [
      {
        title: "核心目标",
        text: "正常毕业并获得可解释去向；高阶目标是拿到高质量就业、升学或稳定发展结局。",
        items: ["正常毕业", "高阶结局", "结局收集"]
      },
      {
        title: "核心变量",
        text: "本局只使用 10 个核心变量：人脉、知识、金钱、绩点、精力、心态、家庭支持、行业认知、简历质量、风险值。",
        items: ["心态 <=0 强制中断", "风险 >=100 强制失败", "金钱可为负"]
      },
      {
        title: "阶段周期",
        text: "流程为开局档案、大一上、大一下、大一暑假复盘、大二、大三、大四。职业规划 V1 只能在现实接触和暑假复盘后解锁。",
        items: ["大一不锁路线", "大二试探", "大三分流", "大四清算"]
      }
    ]
  };
}

function renderBottomPanel(run, helper, buttonText, action) {
  return `
    <aside class="bottom-panel">
      <div class="ribbon">
        ${CORE_KEYS.map((key) => renderMetric(variableLabel(key), metricValue(key, run.variables[key]), metricStatus(key, run.variables[key]))).join("")}
      </div>
      <div class="bottom-action">
        <div>
          <p>${escapeHtml(helper)}</p>
          <div class="progress-track"><div class="progress-fill" style="width:${progressPercent()}%"></div></div>
        </div>
        ${action ? `<button class="btn" data-action="${action}">${escapeHtml(buttonText)}</button>` : `<button class="btn ghost" disabled>${escapeHtml(buttonText)}</button>`}
      </div>
    </aside>
  `;
}

function renderMetric(label, value, className = "") {
  return `
    <div class="metric">
      <span>${escapeHtml(label)}</span>
      <strong class="${escapeHtml(className)}">${escapeHtml(value)}</strong>
    </div>
  `;
}

function renderMeters(run) {
  return `<div class="meter-grid">${CORE_KEYS.map((key) => renderMeter(key, run.variables[key])).join("")}</div>`;
}

function renderMeter(key, value) {
  const danger = key === "risk" ? value >= 80 : key === "money" ? value < 0 : value <= 25;
  const warn = key === "risk" ? value >= 60 : key === "money" ? value < 3000 : value <= 45;
  const width = key === "money" ? clamp((value + 20000) / 1000, 0, 100) : clamp(value, 0, 100);
  return `
    <div class="meter ${key === "money" ? "money-meter" : ""}">
      <div class="meter-top">
        <span>${escapeHtml(variableLabel(key))}</span>
        <span class="meter-value">${escapeHtml(metricValue(key, value))}</span>
      </div>
      <div class="meter-track">
        <div class="meter-fill ${danger ? "danger" : warn ? "warn" : ""}" style="width:${width}%"></div>
      </div>
    </div>
  `;
}

function renderLogList(limit = 5) {
  const logs = state.logs.slice(0, limit);
  if (!logs.length) return `<div class="log-item"><b>系统</b>暂无记录。</div>`;
  return `
    <div class="log-list">
      ${logs
        .map(
          (log) => `
            <div class="log-item">
              <b>${escapeHtml(log.stage)} · ${escapeHtml(log.title)}</b>
              <span>${escapeHtml(log.text)}</span>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function renderOptionEffects(item) {
  const chips = [];
  Object.entries(item.effects || {}).forEach(([key, value]) => chips.push(`${variableLabel(key)} ${formatDelta(value)}`));
  Object.entries(item.routes || {}).forEach(([key, value]) => chips.push(`${routeShortLabel(key)} +${value}`));
  Object.entries(item.hidden || {}).forEach(([key, value]) => chips.push(`${hiddenLabel(key)} ${formatDelta(value)}`));
  Object.entries(item.statePatch || {}).forEach(([key, value]) => chips.push(`${hiddenLabel(key)} ${statePatchLabel(value)}`));
  (item.flags || []).forEach((flag) => chips.push(`标签 ${flag}`));
  return chips.map((chip) => renderEffectChip(chip)).join("");
}

function renderEffectChip(text) {
  const isNegative = /-\d|风险 \+|包装|fraud|硬撑|错配|延迟/.test(text);
  const isNeutral = /路线|金融|商分|升学|稳定|银行|咨询|留学|家庭|标签|V[012]|主/.test(text);
  return `<span class="effect-chip ${isNegative ? "negative" : isNeutral ? "neutral" : ""}">${escapeHtml(text)}</span>`;
}

function variableLabel(key) {
  return {
    network: "人脉",
    knowledge: "知识",
    money: "金钱",
    gpaRank: "绩点",
    energy: "精力",
    mindset: "心态",
    familySupport: "家庭支持",
    industryAwareness: "行业认知",
    resumeQuality: "简历质量",
    risk: "风险"
  }[key] || key;
}

function hiddenLabel(key) {
  return {
    firstRealityContactDone: "现实接触",
    freshmanReviewCompleted: "暑假复盘",
    careerPlanningUnlocked: "V1",
    routeIntent: "路线倾向",
    activeRouteId: "候选路线",
    mainRoute: "主路线",
    routeCommitment: "路线承诺",
    routeLocked: "路线锁定",
    internshipCount: "实习数",
    bestInternshipTier: "实习等级",
    researchOutputLevel: "科研等级",
    competitionLevel: "商赛等级",
    examStudyAP: "备考投入",
    examCorrectChoices: "备考质量",
    examDistractionAP: "备考分心",
    offerCount: "Offer",
    rejectionStreak: "拒绝计数",
    recommendationGatePassed: "保研资格",
    recommendationConfirmed: "推免确认",
    hasSummerInternship: "暑期实习",
    returnOffer: "转正",
    publicSectorReady: "体制准备",
    abroadReady: "留学材料",
    abroadAdmitted: "留学确认",
    familyArrangementAccepted: "家里安排",
    fraudFlag: "包装记录",
    hardCarryCount: "硬撑记录",
    crisisCount: "危机计数"
  }[key] || key;
}

function routeShortLabel(key) {
  return {
    finance: "金融",
    bank: "银行",
    consulting: "咨询审计",
    internet: "商分/产品",
    graduate: "升学",
    public_sector: "体制",
    family: "家里安排",
    abroad: "留学",
    undecided: "未定",
    finance_core: "金融核心",
    internet_ba: "商分/产品",
    graduate_track: "升学",
    public_sector: "体制",
    family_arrangement: "家里安排",
    job_track: "就业",
    abroad_track: "留学"
  }[key] || key || "未定";
}

function mainRouteLabel(key) {
  return {
    undecided: "主路线：未形成",
    job: "主路线：就业",
    recommendation: "主路线：保研",
    exam: "主路线：升学",
    abroad: "主路线：留学",
    public_sector: "主路线：体制/银行",
    family: "主路线：家里安排"
  }[key] || "主路线：未形成";
}

function formatDelta(value) {
  if (value > 0) return `+${value}`;
  return `${value}`;
}

function statePatchLabel(value) {
  if (value === true) return "开启";
  if (value === false) return "关闭";
  if (value === null) return "清空";
  return routeShortLabel(String(value));
}

function metricValue(key, value) {
  if (key === "money") return money(value);
  if (key === "risk") return riskShort(value);
  return `${value}/100`;
}

function metricStatus(key, value) {
  if (key === "money") return value < 0 ? "bad" : value < 3000 ? "warn" : value > 30000 ? "good" : "";
  if (key === "risk") return value >= 80 ? "bad" : value >= 60 ? "warn" : value < 40 ? "good" : "";
  if (value <= 25) return "bad";
  if (value <= 45) return "warn";
  if (value >= 75) return "good";
  return "";
}

function routeHint(routes = {}) {
  const entries = Object.entries(routes);
  if (!entries.length) return "通用";
  entries.sort((a, b) => b[1] - a[1]);
  return `${routeShortLabel(entries[0][0])} +${entries[0][1]}`;
}

function riskShort(value) {
  if (value >= 86) return "临界";
  if (value >= 70) return "高";
  if (value >= 40) return "可控";
  return "低";
}

function riskLabel(value) {
  return `风险 ${riskShort(value)}`;
}

function riskChipClass(value) {
  if (value >= 82) return "status-chip danger";
  if (value >= 62) return "status-chip warning";
  return "status-chip success";
}

function progressPercent() {
  if (state.view === "create") return 14;
  if (state.view === "ending") return 100;
  const current = stage();
  const stageBase = ((current?.order || 2) - 1) / 7;
  const stageProgress = current ? (current.actionPoints - state.actionsRemaining) / current.actionPoints / 7 : 0;
  return clamp(Math.round((stageBase + stageProgress) * 100), 14, 100);
}

function randomizeCreate() {
  state.selected.identity = pick(CONFIG.identities).id;
  state.selected.school = pick(CONFIG.schools).id;
  state.selected.filter = pick(CONFIG.filters).id;
  render();
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function openManual(version) {
  const manual = state.manual || { v0: true, v1: false, v2: false };
  if (!manual[version]) return;
  state.manualModal = version;
  render();
}

function closeManual() {
  state.manualModal = null;
  render();
}

function bindEvents(root) {
  root.querySelectorAll("[data-select-group]").forEach((button) => {
    button.addEventListener("click", () => selectOption(button.dataset.selectGroup, button.dataset.selectId));
  });
  root.querySelectorAll("[data-action-id]").forEach((button) => {
    button.addEventListener("click", () => chooseAction(button.dataset.actionId));
  });
  root.querySelectorAll("[data-event-id]").forEach((button) => {
    button.addEventListener("click", () => chooseEventOption(button.dataset.eventId, Number(button.dataset.optionIndex)));
  });
  root.querySelectorAll("[data-manual]").forEach((button) => {
    button.addEventListener("click", () => openManual(button.dataset.manual));
  });
  root.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const actionName = button.dataset.action;
      if (actionName === "start") startNewRun();
      if (actionName === "continue") continueRun();
      if (actionName === "randomize") randomizeCreate();
      if (actionName === "next-stage") goNextStage();
      if (actionName === "restart") restartFromEnding();
      if (actionName === "reset-run" && window.confirm("确认删除当前 v2 存档并重开？")) resetCurrentRun();
      if (actionName === "reset-gallery" && window.confirm("确认清空 v2 结局图鉴？")) {
        localStorage.removeItem(GALLERY_KEY);
        state.gallery = loadGallery();
        render();
      }
      if (actionName === "close-manual") closeManual();
    });
  });
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

render();
