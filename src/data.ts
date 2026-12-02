export type ProjectCategory = "company" | "personal";

export type Project = {
  id: string;
  number: string;
  period: {
    start: string;
    end: string;
    label: string;
  };
  title: string;
  english: string;
  category: ProjectCategory;
  /** Override the category's default contribution label when the scope differs. */
  role?: string;
  theme: string;
  summary: string;
  /** Shorter description composed specifically for the A4 PDF. */
  printSummary?: string;
  purpose: string;
  tags: string[];
  features: { title: string; detail: string }[];
  flow: string[];
  /** Personal / open-source repo URL when available. */
  github?: string;
};

export type EducationHighlight = {
  label: string;
  tone: "honor" | "focus";
};

export const education = [
  {
    school: "燕山大学",
    degree: "硕士",
    major: "计算机技术",
    period: "2024 — 2027",
    current: true,
    highlights: [{ label: "计算机视觉 · 行为识别", tone: "focus" as const }],
  },
  {
    school: "湖南理工大学",
    degree: "本科",
    major: "计算机科学与技术",
    period: "2020 — 2024",
    current: false,
    highlights: [{ label: "2024 届优秀毕业生", tone: "honor" as const }],
  },
];

/** Scholarships / grants shown in the honors section. */
export const scholarships = [
  {
    title: "一等学业奖学金",
    year: "2026",
    stage: "grad" as const,
    stageLabel: "研究生期间",
  },
  {
    title: "三等学业奖学金",
    year: "2025",
    stage: "grad" as const,
    stageLabel: "研究生期间",
  },
  {
    title: "一等国家助学金",
    year: "2023",
    stage: "undergrad" as const,
    stageLabel: "本科期间",
  },
  {
    title: "国家励志奖学金",
    year: "2022",
    stage: "undergrad" as const,
    stageLabel: "本科期间",
  },
];

export const categoryMeta: Record<
  ProjectCategory,
  { label: string; short: string; subtitle: string; role: string }
> = {
  company: {
    label: "企业项目",
    short: "企业",
    subtitle: "逐电科技",
    role: "参与开发",
  },
  personal: {
    label: "个人项目",
    short: "个人",
    subtitle: "个人 GitHub 项目",
    role: "独立开发",
  },
};

export const publications = [
  {
    venue: "IJCAI",
    role: "一作",
    tier: "CCF-A",
    year: "研究生期间",
    title:
      "Towards Generalized Action Recognition on Low-Resolutions with Domain-Invariant Representation",
    note: "国际人工智能联合会议（IJCAI）· CCF-A 类会议论文",
  },
];

export const profile = {
  name: "李豪",
  email: "lihao_0216@sina.com",
  phone: "19118415578",
  company: "广州逐电科技有限公司",
  companyWebsite: "http://42.193.140.103:81/",
  internshipRole: "Java 后端开发",
  internshipPeriod: "2026年4月至今",
  github: "https://github.com/CszYihen",
  resume: `${import.meta.env.BASE_URL}resume-lihao.pdf`,
};

/** Wrap key terms with [[...]] for UI emphasis in project feature details. */
export const projects: Project[] = [
  {
    id: "algolab",
    number: "01",
    period: { start: "2026.11", end: "至今", label: "2026年11月至今" },
    title: "AlgoLab 算法训练平台",
    english: "COMPUTER VISION TRAINING PLATFORM",
    category: "company",
    theme: "lime",
    summary: "面向边缘视觉检测，把数据集校验、YOLO 训练与评估、图片 / 视频试跑和 ONNX / RKNN 导出串成一套流程。通过训练回调记录损失与验证指标，用子进程和独立心跳管理任务，再以数据快照和配置留档支持对照实验。交付记录已验证 GPU 训练、评估、图片试跑和 RKNN 产物生成。",
    purpose: "让视觉模型从数据准备、训练验证到边缘芯片部署格式导出都可追踪。",
    tags: ["Python", "PyTorch / Ultralytics", "多 GPU", "ONNX / RKNN"],
    features: [
      { title: "数据校验与可复现实验", detail: "识别 YOLO 数据结构，检查标签越界、重复样本和不可读图片。支持视觉分簇、按场景留出验证集，以及带 [[SHA-256]] 的数据快照，便于复核训练与验证样本。" },
      { title: "训练编排与任务状态", detail: "以子进程运行训练、评估和试跑，通过 Ultralytics 回调记录训练曲线，原子写入任务状态。独立心跳和看门狗处理超时，支持取消、日志查看与权重归档。" },
      { title: "插件对照与误检分析", detail: "通过子类和回调接入 MixStyle、物理退化与小目标裁剪，记录配置与随机种子。报告按小目标、未见场景及背景图误检率提供对照，并支持从错误样本回到试跑页面。" },
      { title: "边缘芯片模型导出", detail: "将训练权重导出为 ONNX，再按目标芯片生成 [[RKNN]] 产物。将导出完成纳入任务终态，确保页面显示成功时权重和部署文件都已就绪。" },
    ],
    flow: ["数据集校验", "YOLO 训练", "模型评估与试跑", "ONNX / RKNN 导出"],
  },
  {
    id: "ops",
    number: "02",
    period: { start: "2026.10", end: "至今", label: "2026年10月至今" },
    title: "设备运维平台",
    english: "DEVICE OPERATIONS PLATFORM",
    category: "company",
    theme: "lime",
    summary:
      "面向分散部署的 Linux / ARM64 边缘设备，使用 Spring Boot / Netty 和 Go Agent 实现按需数据隧道、Web SSH、文件管理与远程部署。平台支持 Agent 自升级、主机和服务监控，以及企业微信 / 邮件通知。新增按业务空间隔离的工单与常见问题模块，支持对话跟进、自动关闭、FAQ 摘录与 JSONL 导出。",
    purpose: "支持边缘设备的远程访问、部署、监控和故障协作。",
    tags: ["Spring Boot / Netty", "Go Agent", "MQTT / TLS", "Redis", "腾讯云 COS"],
    features: [
      { title: "控制与数据分离的按需穿透", detail: "Agent 仅常驻 MQTT/TLS 控制连接，访问到达后再建立 TLS 数据隧道；支持域名反代与 IP+端口访问，通过[[临时端口池]]和会话 TTL 回收资源，HTTP keep-alive 复用已配对隧道。" },
      { title: "工单状态流转与 FAQ 沉淀", detail: "工单按业务空间隔离，由用户和运维对话推进状态与时间轴。用户可主动结束，运维最后回复后满 7 天未获回复的处理中或待补充工单可自动关闭。支持从已结束工单摘录并改写 FAQ、按空间导出 [[JSONL]]，图片经 COS 私有存储及短时预签名读取，真实 COS 联调待验收。" },
      { title: "会话隔离与转发背压", detail: "使用[[epoch + seq]]隔离重连后的旧会话与乱序心跳，以 Redis TTL 维护在线租约；数据连接校验设备、代数与单次配对令牌，CAS 限制活跃连接，配合 Netty[[背压]]及超时清理控制积压。" },
      { title: "文件续传与任务恢复", detail: "MQTT 调度脚本 / ZIP，文件通过独立 TLS 通道按需下载，以短时票据鉴权、前缀校验与[[SHA-256]]校验保障续传完整性；Agent 持久化断点、任务与待报结果，启动许可限制恢复重跑次数，终态只补报结果。" },
      { title: "远程执行与覆盖部署", detail: "冻结任务文件及目标设备集合，支持离线等待、ZIP 入口选择和指定目录覆盖；全部文件放置成功后执行，进程组超时 / 取消与有界日志控制执行生命周期，业务 ACK 区别于 MQTT PUBACK，避免将消息送达误判为任务完成。" },
      { title: "心跳复用的主机监控", detail: "在既有心跳中上报 CPU、内存、存储和 Agent 版本，经有界异步队列与[[批量落库]]生成当前值和短趋势；写入时复核设备归属与会话代数，缺失指标保留为空而非伪造为零，实板联调待验收。" },
      { title: "设备文件与 Web SSH", detail: "复用设备身份和按需穿透能力，支持浏览、上传下载及目录管理；平台代开 SSH 隧道并通过 WebSocket 桥接终端。设备凭证按用户和设备隔离，可选 [[AES-GCM]] 加密保存，连接断开或超时后释放资源；文件与终端已完成本地联通。" },
      { title: "Agent 自升级与健康回退", detail: "将 Agent 升级与业务脚本部署拆分：MQTT 负责调度与回执，TLS 通道续传并校验二进制；[[独立更新器]]替换 Agent，结合运行、当前 MQTT 会话与映射配置确认观察新版本，失败回退上一版并保留配置。已完成本地自动测试，真实 ARM64 板卡试点待验收。" },
      { title: "组织级告警与站外通知", detail: "按组织配置设备离线、磁盘不足和服务持续异常规则，结合在线租约与采样新鲜度判定，维护事件状态并抑制持续重复通知；通过[[策略工厂]]接入企业微信和邮件，记录投递结果与失败重试。自动测试通过，真实送达待部署验收。" },
      { title: "systemd 服务管理与监控", detail: "按设备查看用户部署的 systemd 服务，支持监控及启停操作；服务状态变化复用心跳上报，并区分设备离线与服务异常，真实启停待现场验收。" },
    ],
    flow: ["Go Agent", "MQTT 控制", "按需 TLS 隧道", "执行 / 监控"],
  },
  {
    id: "cloud89",
    number: "03",
    period: { start: "2026.08", end: "至今", label: "2026年8月至今" },
    title: "船舶管理云平台",
    english: "MARITIME INTELLIGENCE",
    category: "company",
    role: "独立开发",
    theme: "lime",
    summary:
      "面向客船与危险品船运营企业的岸基船舶管理平台，通过 Netty / JT808 接入船端终端，统一展示实时位置、历史轨迹、区域告警和图片 / 视频证据。独立开发高频位置异步批处理、告警证据幂等留存和多企业数据隔离；为全国平台对接实现事务 Outbox 与航行快照聚合，在 Broker 故障或进程重启后补偿投递。历史视频通过 JT1078 联动船端 NVR，再以 FFmpeg / HLS 供浏览器回放，解决船端局域网不可直连及拖动后的转码会话重建问题。",
    printSummary:
      "岸基船舶管理平台，接入 JT808 定位与告警、JT1078 船端 NVR 视频。独立实现高频位置批量落库、全国平台可靠出站和历史视频回放；全国平台联调仍在推进。",
    purpose:
      "用于岸基人员统一掌握船舶、人员与航行状态，及时查看告警证据并完成远程处置，形成从船端采集到岸基监管的完整链路。",
    tags: ["Spring Boot", "Netty / JT808", "Redis", "FFmpeg / HLS"],
    features: [
      {
        title: "高频定位异步落库",
        detail:
          "Netty / JT808 协议线程接收船端高频定位后异步移交，后台[[积批落库]]轨迹及最新位置，避免数据库 IO 阻塞收包线程，同时支撑实时船位与历史轨迹查询。",
      },
      {
        title: "全国平台可靠出站",
        detail:
          "事件与[[事务 Outbox]] 同库提交，提交后立即发送、Worker 轮询兜底；以业务键去重、CAS 抢占和指数退避处理并发与失败，对高频航行位置仅周期发送每船最新快照。全国平台联调仍在推进。",
      },
      {
        title: "告警证据与处置留痕",
        detail:
          "统一保存告警记录、处理结果及图片 / 视频证据；使用独立线程池上传附件，按告警与文件名实现[[幂等落库]]，并以[[SHA-256]]摘要校验文件完整性。",
      },
      {
        title: "跨企业数据隔离",
        detail:
          "按组织树约束船舶、船员、航次等数据的查询和写入；结合[[JWT]]验签与 Redis 会话续期，防止不同企业及下级组织间越权访问。",
      },
      {
        title: "船端 NVR 历史视频回放",
        detail:
          "按船舶和通道校验权限，经 JT1078 向船端查询 NVR 录像并启动回放；岸基用 FFmpeg 转 HLS，拖动时[[重建转码会话]]并等待关键帧，避免旧流污染新进度。",
      },
    ],
    flow: ["船端设备", "JT808 接入", "业务处理", "岸基工作台"],
  },
  {
    id: "llm",
    number: "04",
    period: { start: "2026.07", end: "2026.08", label: "2026年7月至8月" },
    title: "大模型复检云平台",
    english: "LLM REVIEW CLOUD",
    category: "company",
    theme: "lime",
    summary:
      "面向船舶安全告警的 AI 图片复检中台，用于对上游视觉识别平台产生的告警进行二次判断，减少误报直接进入处置流程。系统接收告警图片、船舶与算法信息，按告警类型加载模型、提示词和结果模板，通过工厂与策略模式选择对应的大模型服务并输出结构化结论，可按需扩展不同模型厂商；开启人工审核的告警类型或模型调用异常时可转入人工处理，最终将结论回写上游并完整保存任务、模型调用和人工修正记录。负责幂等复检编排、超时降级、Redis API Key 最小负载调度及 SSE 跨实例审核协同。",
    printSummary:
      "对上游船舶视觉告警进行大模型二次研判，按告警类型配置模型、提示词与结果模板；支持人工审核、结论回写和全链路追溯，负责幂等编排、超时降级与跨实例审核协同。",
    purpose:
      "承接上游视觉识别结果，以大模型自动复检为主、人工审核为补充，降低告警误报并形成结果可回写、过程可追溯的研判链路。",
    tags: ["Spring Boot", "工厂 / 策略模式", "Redis", "SSE"],
    features: [
      {
        title: "配置化大模型复检",
        detail:
          "按告警类型关联模型配置、提示词与结构化结果模板，通过[[工厂 + 策略模式]]按厂商选择对应调用实现；新增模型只需扩展策略，无需改动复检主流程，异常或超时时降级转人工。",
      },
      {
        title: "人工审核与任务协同",
        detail:
          "将需要人工确认的任务按审核员负载派发，使用[[SETNX 锁]]保证同一任务仅被一人处理；断开或超时后自动释放回池，并记录审核结果与修正内容。",
      },
      {
        title: "模型资源负载调度",
        detail:
          "在 Redis 中按最小负载选择可用 API Key，维护并发占用、失败摘除与懒恢复，降低单个热点 Key 限流或失效拖垮复检链路的风险。",
      },
      {
        title: "实时反馈与全链路追溯",
        detail:
          "本机推送结合 Redis Pub/Sub，让[[SSE]]在多实例下定向通知审核进度与任务释放；统一留存复检任务、模型调用、耗时和结果来源，便于统计与问题追踪。",
      },
    ],
    flow: ["识别结果", "规则筛选", "大模型复检", "人工审核", "结论回写"],
  },
  {
    id: "mas",
    number: "05",
    period: { start: "2026.05", end: "至今", label: "2026年5月至今" },
    title: "MAS 船端告警系统",
    english: "MARITIME ALARM SYSTEM",
    category: "company",
    role: "独立开发",
    theme: "lime",
    summary:
      "部署在船端边缘设备的本地安全告警系统，接收摄像头 AI 平台推送的人员行为、疲劳和烟火识别结果，结合任务、航行状态与算法参数二次判定。独立开发有界异步接入、滑动窗口与冷却降噪、抓拍留证及 JT808 岸基上报；新增区域围栏本地判定与音柱播报、连续定位缺失告警，以及靠泊等状态下的巡检计时抑制，减少重复告警与误报。弱网时通过熔断、半开恢复和 9212 回执维护上报闭环。",
    printSummary:
      "船端边缘告警系统，接收摄像头 AI 识别结果，按任务、航行状态和滑动窗口降噪；实现区域围栏播报、定位异常告警及 JT808 岸基上报，弱网下以熔断与 9212 回执闭环。",
    purpose:
      "用于船上安全事件的本地识别、降噪和留证，在弱网环境下持续处理告警，并将有效事件可靠同步至岸基平台。",
    tags: ["Spring Boot", "告警规则", "GPS 轨迹", "消息协同"],
    features: [
      {
        title: "AI 识别结果异步接入",
        detail:
          "使用有界线程池承接 AI 平台高频推送，先校验任务、通道与结果时效，过期数据直接丢弃并留日志，防止识别结果积压拖垮船端告警链路。",
      },
      {
        title: "区域围栏与本地播报",
        detail:
          "提供区域配置同步接口，按版本[[幂等落库]]；基于最新定位每秒评估靠近、进入、离开、限速等规则，冷启动时避免补发旧事件，触发后记录告警与音柱播报日志。",
      },
      {
        title: "场景化告警规则判定",
        detail:
          "按告警类型、通道、航行 / 锚泊 / 靠泊状态及算法参数匹配任务，通过 Redis[[滑动窗口]]累计有效识别，达到阈值后才生成正式告警，抑制瞬时抖动误报。",
      },
      {
        title: "告警降噪与证据留存",
        detail:
          "按任务与通道串行执行「冷却检查 → 告警生成 → 冷却写入」，避免并发重复触发；同步保存抓拍图片、视频与水印信息，并按配置联动现场音柱播报。",
      },
      {
        title: "弱网下的岸基上报闭环",
        detail:
          "通过 JT808 将告警及附件上报岸基，失败达到阈值后[[熔断]]并退避重试，网络恢复时半开探测并限速补发；收到 9212 回执后更新状态、清理待确认记录。",
      },
      {
        title: "定位异常与巡检误报控制",
        detail:
          "连续无有效 GPS / AIS / 北斗位置达到阈值后触发定位异常告警，并以冷却时间控制重复上报；船舶靠泊或航行状态不匹配时暂停巡检计时，恢复后重新确认，避免立即触发过期告警。",
      },
    ],
    flow: ["船端事件", "规则判定", "告警生成", "岸基协同"],
  },
  {
    id: "attendance",
    number: "06",
    period: { start: "2026.04", end: "2026.05", label: "2026年4月至5月" },
    title: "无感考勤",
    english: "SITE ATTENDANCE",
    category: "company",
    theme: "lime",
    summary:
      "面向工地现场人员通行与安全监管，连接人脸识别设备平台和考勤监管平台。系统根据现场抓拍自动完成实名人员无感打卡与进出记录，对未建档人员生成陌生人记录，并识别翻越 / 下钻闸机、闯入限制区域等非法进入事件，形成告警并上报监管端。负责事件按考勤、陌生人和非法进入场景分流，人脸质量与上报间隔控制，监管任务拉取、人员及人脸数据同步，并提供失败任务恢复、执行状态追踪和历史图片清理，使工地考勤与安全事件形成可追踪的管理链路。",
    printSummary:
      "工地无感考勤与通行监管：识别抓拍自动打卡，未建档人员标记陌生人，对翻越闸机、限制区域闯入等事件告警；实现任务分流、上报降噪和人员 / 人脸同步。",
    purpose:
      "用于工地人员自动打卡与通行安全管理，统一处理实名考勤、陌生人标记、非法进入告警及监管平台数据同步。",
    tags: ["Spring Boot", "人脸识别", "工地考勤", "非法进入告警"],
    features: [
      {
        title: "工地人员无感打卡",
        detail:
          "接收现场人脸设备抓拍结果，匹配已登记人员后自动生成[[考勤与进出记录]]并上报，无需人工刷卡，降低工地集中上下班时的通行阻塞。",
      },
      {
        title: "陌生人与非法进入告警",
        detail:
          "对未匹配人员进行质量校验、[[陌生人标记]]与建档；将翻越 / 下钻闸机、限制区域闯入等事件分流为非法进入告警，并通过间隔控制减少重复上报。",
      },
      {
        title: "人员与人脸任务同步",
        detail:
          "定时拉取监管平台任务并按人员、人脸等类型分类执行；失败任务恢复为待处理状态，保证工地人员档案和设备底库同步链路可追踪。",
      },
      {
        title: "图片与任务生命周期治理",
        detail:
          "留存抓拍与裁剪图，按过期策略定时清理历史任务及关联图片，控制存储膨胀。",
      },
    ],
    flow: ["现场抓拍", "身份识别", "考勤 / 异常分流", "监管平台"],
  },
  {
    id: "drama",
    number: "07",
    period: { start: "2026.01", end: "2026.03", label: "2026年1月至3月" },
    title: "Yihen Drama",
    english: "AI SHORT DRAMA STUDIO",
    category: "personal",
    theme: "violet",
    github: "https://github.com/CszYihen/Yihen-Drama",
    summary:
      "个人独立开发的 AI 短剧创作平台，将小说文本逐步转换为可编辑的角色、场景、分镜与视频资产。用户可创建项目和章节，由大模型提取角色与场景，生成并维护人物 / 场景图片，为每个镜头编排角色、场景和描述，再生成首帧、视频提示词及分镜视频；平台同时提供模型、提示词和创作资产的统一管理。独立设计 RabbitMQ 章节异步处理与 Qdrant 检索增强，使用策略与工厂统一文本、图像和视频模型调用，以 MinIO、Elasticsearch 管理和检索资产，并通过动态轮询与 WebSocket 回传长耗时任务状态。",
    printSummary:
      "开源 AI 短剧创作平台，将小说拆解为角色、场景与分镜，再生成图片和视频资产；使用 RabbitMQ 异步处理章节、Qdrant 检索增强及策略工厂统一模型接入。",
    purpose:
      "将分散的文本、图像和视频模型组织成连续的短剧生产流程，让创作者能够逐步生成、调整和复用角色、场景、分镜与视频资产。",
    tags: ["LangChain4j", "Qdrant", "RabbitMQ", "WebSocket"],
    features: [
      {
        title: "小说解析与检索增强",
        detail:
          "通过 RabbitMQ 异步处理章节文本，提取角色与场景并完成向量化后写入 Qdrant；生成分镜时按章节[[检索增强]]相关内容，为长篇故事补充人物关系与前文上下文。",
      },
      {
        title: "多类型模型统一接入",
        detail:
          "通过策略与工厂模式统一文本、文生图、视频、语音和向量模型，支持配置厂商、API Key、默认实例与任务参数，让各创作步骤能够切换模型而不侵入业务流程。",
      },
      {
        title: "角色、场景与分镜工作台",
        detail:
          "集中管理角色和场景图片，支持生成、重生、上传替换与 Elasticsearch 搜索；分镜可编辑描述、关联角色和场景，并继续生成首帧与镜头视频。",
      },
      {
        title: "生成任务状态协同",
        detail:
          "后端动态轮询第三方生成任务并更新状态，通过 WebSocket 按项目推送进度、结果和失败原因，使多个镜头并发生成时仍能精准更新对应资产。",
      },
    ],
    flow: ["小说文本", "章节向量化", "资产 / 分镜", "视频任务"],
  },
];

export const skills = [
  {
    number: "01",
    title: "后端与业务构建",
    english: "BACKEND ENGINEERING",
    description: "从接口设计到业务建模，把需求变成清晰、可维护的服务。",
    items: [
      "Java",
      "Spring Boot",
      "Spring Cloud",
      "MyBatis-Plus",
      "Spring Security",
    ],
  },
  {
    number: "02",
    title: "数据与异步协同",
    english: "DATA & MESSAGING",
    description: "在存储、检索与消息之间，组织完整的数据流转链路。",
    items: ["MySQL", "Redis", "RabbitMQ", "Elasticsearch", "MinIO", "Qdrant"],
  },
  {
    number: "03",
    title: "AI 与实时连接",
    english: "AI & CONNECTIVITY",
    description: "让模型和设备接入真实业务，让长耗时任务及时反馈。",
    items: ["LangChain4j", "WebSocket"],
  },
  {
    number: "04",
    title: "工程化与交付",
    english: "BUILD & DELIVERY",
    description: "关注运行环境、服务部署与协作，让代码走出编辑器。",
    items: ["Git", "Docker", "Linux", "Nginx", "RESTful API"],
  },
];
