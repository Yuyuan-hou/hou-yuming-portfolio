import {
  Aperture,
  BookOpenText,
  Boxes,
  Camera,
  Clapperboard,
  Layers3,
  Palette,
  PenTool,
  ScanLine,
  Type,
} from "lucide-react";

export const profile = {
  name: "侯堉铭",
  nameEn: "HOU YUMING",
  title: "视觉传达设计 / 应届毕业生",
  role: "平面设计师 / 品牌视觉设计师",
  year: "2027 届校招",
  phone: "188-3199-5379",
  email: "2235031853@qq.com",
  location: "河北邢台",
  cities: "石家庄 / 天津 / 杭州",
  availability: "2027.07 全职到岗，毕业前可实习",
  summary:
    "视觉传达设计专业本科毕业生，专科阶段主攻平面设计方向。拥有约 7 个月教育行业平面设计实习经验，习惯从品牌逻辑出发完成视觉表达，兼顾创意、落地效率与印刷规范。",
};

export const metrics = [
  { value: "30+", label: "独立完成的社媒海报" },
  { value: "5", label: "参与完成的品牌 VI 延展" },
  { value: "3", label: "大型活动主视觉协作" },
  { value: "7", label: "个月设计实习经历" },
];

export const education = [
  {
    school: "河北环境工程学院",
    major: "视觉传达设计 · 本科",
    period: "2025.09 — 2027.06",
    note: "主修品牌形象、字体、版式与包装设计",
  },
  {
    school: "沧州职业技术学院",
    major: "动漫制作技术 · 专科",
    period: "2022.09 — 2025.06",
    note: "主修标志与 VI、招贴、广告设计与制作、广告摄影",
  },
];

export const experience = [
  {
    company: "沧州佳鑫诺教育咨询有限公司",
    role: "平面设计师助理",
    period: "2024.10 — 2025.05",
    location: "河北沧州",
    points: [
      "独立完成课程推广、节日活动、招生宣传等社交媒体海报 30 余款，覆盖从素材整理、排版到成稿输出的完整流程。",
      "负责团队素材库的整理与重构，建立分类、标签与命名规则，提升日常出图效率。",
      "协助主设计师完成 5 套品牌 VI 延展物料，严格遵循品牌视觉规范。",
      "参与 3 场大型活动主视觉讨论，其中 2 项配色与排版建议被采纳。",
    ],
  },
];

export const campus = [
  {
    org: "沧州职业技术学院 · 传媒艺术系团总支宣传部",
    role: "宣传部部长 / 5 人团队",
    period: "2022 — 2025",
    points: [
      "统筹运动会、迎新晚会等 3 场大型活动的主视觉海报及展架、节目单等衍生物料设计。",
      "推动部门从手绘出稿向 PS / AI 数字化制作转型，建立统一出图模板与流程。",
      "负责系公众号选题统筹、配图设计与内容发布。",
    ],
  },
];

export const portfolioCategories = [
  { id: "all", label: "全部" },
  {
    id: "brand",
    label: "品牌包装",
    description:
      "围绕包装结构、立体渲染与品牌物料，探索从平面视觉到实体成品的完整表达。",
  },
  {
    id: "poster",
    label: "海报插画",
    description:
      "以版式、图形与插画语言组织信息，完成活动海报和系列视觉实验。",
  },
  {
    id: "motion",
    label: "动态视觉",
    description:
      "通过 MG 动效、片头与动态合成，让静态视觉拥有节奏和叙事时间。",
  },
  {
    id: "photography",
    label: "摄影",
    description:
      "关注光线、构图与现场情绪，用镜头记录人物、空间和日常观察。",
  },
  {
    id: "book",
    label: "书籍装帧",
    description:
      "从护封、内页到立体渲染，完成书籍视觉系统与阅读体验的设计。",
  },
];

export const portfolioItems = [
  {
    id: "brand-01",
    category: "brand",
    type: "image",
    src: "./works/brand/brand-01.png",
    title: "木偶戏元素创意设计",
    subtitle: "品牌包装 / 立体渲染",
  },
  {
    id: "brand-02",
    category: "brand",
    type: "image",
    src: "./works/brand/brand-02.png",
    title: "包装立体渲染",
    subtitle: "品牌包装 / 产品视觉",
  },
  {
    id: "brand-03",
    category: "brand",
    type: "image",
    src: "./works/brand/brand-03.jpg",
    title: "包装视觉提案",
    subtitle: "品牌包装 / 视觉提案",
  },
  {
    id: "brand-04",
    category: "brand",
    type: "image",
    src: "./works/brand/brand-04.png",
    title: "包装结构细节",
    subtitle: "品牌包装 / 结构设计",
  },
  {
    id: "brand-05",
    category: "brand",
    type: "image",
    src: "./works/brand/brand-05.png",
    title: "包装应用展示",
    subtitle: "品牌包装 / 应用展示",
  },
  {
    id: "brand-06",
    category: "brand",
    type: "image",
    src: "./works/brand/brand-06.png",
    title: "包装工艺展示",
    subtitle: "品牌包装 / 工艺表现",
  },
  {
    id: "brand-07",
    category: "brand",
    type: "image",
    src: "./works/brand/brand-07.jpg",
    title: "纸盒展开图",
    subtitle: "品牌包装 / 结构制图",
  },
  {
    id: "brand-08",
    category: "brand",
    type: "image",
    src: "./works/brand/brand-08.jpg",
    title: "包装材质实验",
    subtitle: "品牌包装 / 材质表现",
  },
  {
    id: "poster-01",
    category: "poster",
    type: "image",
    src: "./works/poster/poster-01.jpg",
    title: "海报设计",
    subtitle: "海报 / 版式视觉",
  },
  {
    id: "poster-02",
    category: "poster",
    type: "image",
    src: "./works/poster/poster-02.jpg",
    title: "插画海报",
    subtitle: "海报 / 插画视觉",
  },
  {
    id: "poster-03",
    category: "poster",
    type: "image",
    src: "./works/poster/poster-03.jpg",
    title: "活动海报",
    subtitle: "海报 / 活动视觉",
  },
  {
    id: "poster-04",
    category: "poster",
    type: "image",
    src: "./works/poster/poster-04.jpg",
    title: "插画作品",
    subtitle: "插画 / 视觉表达",
  },
  {
    id: "poster-05",
    category: "poster",
    type: "image",
    src: "./works/poster/poster-05.jpg",
    title: "插画系列",
    subtitle: "插画 / 系列创作",
  },
  {
    id: "poster-06",
    category: "poster",
    type: "image",
    src: "./works/poster/poster-06.jpg",
    title: "插画稿",
    subtitle: "插画 / 创作草稿",
  },
  {
    id: "poster-07",
    category: "poster",
    type: "image",
    src: "./works/poster/poster-07.jpg",
    title: "版式海报",
    subtitle: "海报 / 版式实验",
  },
  {
    id: "poster-08",
    category: "poster",
    type: "image",
    src: "./works/poster/poster-08.jpg",
    title: "图案设计",
    subtitle: "图案 / 视觉图形",
  },
  {
    id: "motion-01",
    category: "motion",
    type: "video",
    src: "./works/motion/motion-01.mp4",
    title: "菠萝动态视觉",
    subtitle: "动态视觉 / MG 动效",
  },
  {
    id: "motion-02",
    category: "motion",
    type: "video",
    src: "./works/motion/motion-02.mp4",
    title: "草地音乐节片头",
    subtitle: "动态视觉 / 活动片头",
  },
  {
    id: "motion-03",
    category: "motion",
    type: "video",
    src: "./works/motion/motion-03.mp4",
    title: "动态合成实验",
    subtitle: "动态视觉 / 合成实验",
  },
  {
    id: "photo-01",
    category: "photography",
    type: "image",
    src: "./works/photography/photo-01.jpg",
    title: "摄影作品 01",
    subtitle: "摄影 / 场景记录",
  },
  {
    id: "photo-02",
    category: "photography",
    type: "image",
    src: "./works/photography/photo-02.jpg",
    title: "摄影作品 02",
    subtitle: "摄影 / 场景记录",
  },
  {
    id: "photo-03",
    category: "photography",
    type: "image",
    src: "./works/photography/photo-03.jpg",
    title: "摄影作品 03",
    subtitle: "摄影 / 人物与空间",
  },
  {
    id: "photo-04",
    category: "photography",
    type: "image",
    src: "./works/photography/photo-04.jpg",
    title: "摄影作品 04",
    subtitle: "摄影 / 人物与空间",
  },
  {
    id: "photo-05",
    category: "photography",
    type: "image",
    src: "./works/photography/photo-05.jpg",
    title: "摄影作品 05",
    subtitle: "摄影 / 静物与光线",
  },
  {
    id: "photo-06",
    category: "photography",
    type: "image",
    src: "./works/photography/photo-06.jpg",
    title: "摄影作品 06",
    subtitle: "摄影 / 静物与光线",
  },
  {
    id: "photo-07",
    category: "photography",
    type: "image",
    src: "./works/photography/photo-07.jpg",
    title: "摄影作品 07",
    subtitle: "摄影 / 日常观察",
  },
  {
    id: "photo-08",
    category: "photography",
    type: "image",
    src: "./works/photography/photo-08.jpg",
    title: "摄影作品 08",
    subtitle: "摄影 / 日常观察",
  },
  {
    id: "book-01",
    category: "book",
    type: "image",
    src: "./works/book/book-01.png",
    title: "书籍护封设计",
    subtitle: "书籍装帧 / 护封",
  },
  {
    id: "book-02",
    category: "book",
    type: "image",
    src: "./works/book/book-02.png",
    title: "书籍内页设计",
    subtitle: "书籍装帧 / 内页版式",
  },
  {
    id: "book-03",
    category: "book",
    type: "image",
    src: "./works/book/book-03.jpg",
    title: "书籍立体渲染",
    subtitle: "书籍装帧 / 立体表现",
  },
  {
    id: "book-04",
    category: "book",
    type: "image",
    src: "./works/book/book-04.jpg",
    title: "书籍拍摄",
    subtitle: "书籍装帧 / 实物拍摄",
  },
];

export const skills = [
  {
    icon: PenTool,
    title: "品牌与字体",
    level: "Photoshop / Illustrator",
    detail: "商业海报合成、Logo / VI 系统、字体设计、矢量插画",
  },
  {
    icon: Layers3,
    title: "版式与印前",
    level: "Illustrator / CorelDRAW",
    detail: "包装结构、平面排版、印前文件制作与视觉规范落地",
  },
  {
    icon: Camera,
    title: "产品摄影",
    level: "单反 / 微单",
    detail: "布光构图、产品拍摄与后期修图，支撑完整视觉生产",
  },
  {
    icon: Clapperboard,
    title: "动态与后期",
    level: "After Effects / Premiere",
    detail: "关键帧动画、简单 MG 动效、短视频剪辑与音画同步",
  },
];

export const tools = [
  { name: "Photoshop", level: 92, tag: "熟练" },
  { name: "Illustrator", level: 90, tag: "熟练" },
  { name: "CorelDRAW", level: 76, tag: "掌握" },
  { name: "After Effects", level: 74, tag: "掌握" },
  { name: "Premiere", level: 72, tag: "掌握" },
  { name: "摄影", level: 88, tag: "熟练" },
];

export const honor = ["志愿服务先进个人", "优秀共青团干"];

export const navItems = [
  { label: "首页", href: "#home", number: "01" },
  { label: "关于", href: "#about", number: "02" },
  { label: "作品", href: "#work", number: "03" },
  { label: "优势", href: "#strengths", number: "04" },
  { label: "联系", href: "#contact", number: "05" },
];

export const contactChannels = [
  { icon: Palette, label: "作品集", value: "在线作品集链接待替换", href: "#contact" },
  { icon: BookOpenText, label: "求职意向", value: "平面设计 / 品牌视觉设计" },
  { icon: ScanLine, label: "可到岗时间", value: profile.availability },
  { icon: Aperture, label: "期望城市", value: profile.cities },
  { icon: Boxes, label: "主要工具", value: "PS / AI / CDR / AE / PR" },
  { icon: Type, label: "教育背景", value: "视觉传达设计 · 本科" },
];
