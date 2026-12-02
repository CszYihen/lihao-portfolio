# 简历网站内容核对说明

本文件供简历所有者维护、核对网站文案，不作为公开展示页面。以下结论来自本地源代码与依赖清单，不包含内部地址或凭据。

共同边界：用户已明确企业项目属于广州逐电科技有限公司实习经历，并在 2026-10-17 再次确认 MAS 与船舶管理云平台由本人独立开发、MAS 持续至今。代码可以证明项目具备某项能力，但不能单独证明上线规模或业务收益；不添加未经验证的性能、用户量或提升比例。

以下来源路径均相对于 `D:/Yihen/IdeaProject`；行号为本次核对时的定位参考。

## 大模型复检云平台

### 业务定位与推荐文案

面向船舶安全告警的 AI 图片复检中台，串联告警接入、提示词配置、Qwen 推理、人工审核与结果追溯。

可用简介：

> 面向多船、多告警类型构建 AI 图片复检中台，接收告警图片与元数据，按类型匹配提示词和模型，并统一留存任务、模型调用与人工修正记录。独立完成幂等编排、超时降级、Redis API Key 最小负载调度及 SSE 跨实例审核协同，支持自动复检与人工审核按配置切换。

### 技术栈依据

- `llm-platform/LLM-Platform/pom.xml`：Java 17、Spring Boot 3.4.9、MyBatis-Plus、MySQL、Redis、Spring Security、JWT、Spring Web / WebFlux。
- `llm-platform/LLM-frontend/package.json`：Vue 3、TypeScript、Pinia、Vite。
- `llm-platform/LLM-Platform/src/main/java/com/yihen/Application.java:10`：启用定时任务与异步执行。

### 可信技术亮点

| 可展示的项目能力 | 代码证据 | 文案范围 |
| --- | --- | --- |
| 复检链路编排、幂等结果缓存、超时与异常降级 | `llm-platform/LLM-Platform/src/main/java/com/yihen/service/impl/ReviewOrchestratorServiceImpl.java:123` | 可说明提示词渲染、模型调用、结果解析与可选人工审核组成统一流程；不能据此声称已达到特定吞吐量或可用性。 |
| 任务与调用记录异步持久化 | `llm-platform/LLM-Platform/src/main/java/com/yihen/service/impl/ReviewPersistenceRecorderImpl.java:39` | 可说明使用异步方法处理任务、调用日志和用量统计，避免将全部数据库写入放在同步响应路径；不声称零数据丢失或给出未测试的延迟收益。 |
| 基于 Redis 的 API Key 负载选择、失败摘除与到期恢复 | `llm-platform/LLM-Platform/src/main/java/com/yihen/service/impl/ApiKeyServiceImpl.java:293`、`:395`、`:486`、`:919`、`:986` | 调度分参考近期调用量、处理中请求数和连续失败数；通过 ZSET 按分数选择，重试时跳过已失败的 Key。到期恢复为调用过程中触发的懒恢复，不表述为独立定时恢复服务。 |
| SSE 人工审核任务协同 | `llm-platform/LLM-Platform/src/main/java/com/yihen/service/impl/HumanReviewAssignmentServiceImpl.java:208`、`:310`；`llm-platform/LLM-Platform/src/main/java/com/yihen/sse/HumanReviewSsePublisher.java:129` | 可说明 SSE 定向推送、Redis Pub/Sub 跨实例转发、SETNX + TTL 任务分配，以及离线或锁过期后的回收；不声称已在大规模集群验证。 |
| JWT 认证与 RBAC 权限校验 | `llm-platform/LLM-Platform/src/main/java/com/yihen/config/SecurityConfig.java:61`；`llm-platform/LLM-Platform/src/main/java/com/yihen/controller/HumanReviewController.java:59` | 当前代码已包含 Spring Security 与方法级权限检查，可列为项目能力。 |

### 必须保留的边界

- 当前真正实现调用的 Provider 为 Qwen，证据是 `llm-platform/LLM-Platform/src/main/java/com/yihen/llm/impl/QwenLlmProviderStrategy.java:49`。
- `OpenAiLlmProviderStrategy.java:23` 和 `DeepSeekLlmProviderStrategy.java:23` 位于同一目录，均抛出“尚未接入”的业务异常。因此应写“接入 Qwen，通过策略模式预留模型扩展”，不能写“已集成 OpenAI / DeepSeek”。
- `llm-platform/docs/PRD-大模型复检云平台.md` 可以辅助理解业务背景，但其中部分权限规划与现有代码不同。实际能力以代码为准。
- PRD 中的可用性、降低误报等属于目标，未发现足以支持简历成果数字的实测数据，不能写成已实现的量化成果。
- “幂等结果缓存”不等于已证明并发场景严格只调用模型一次，不扩大为严格的全链路 exactly-once 保证。

## 无感考勤与人员同步系统

### 业务定位与推荐文案

连接人脸识别设备平台与山东考勤监管平台，处理人员资料、人脸信息、抓拍事件与平台下发任务。

可用简介：

> 连接人脸识别设备平台与考勤监管平台，统一处理进场考勤、陌生人、闸机 / 区域告警及人员同步。独立完成告警场景分流、人脸质量与上报间隔控制、监管任务拉取和分类执行，并提供失败恢复、状态追踪及历史图片清理。

### 技术栈依据

- `new-attendance-system/attendance-backend/pom.xml`：Java 17、Spring Boot 3.0.5、MyBatis-Plus、MySQL、JWT、Spring Web / WebFlux。
- `new-attendance-system/new-attendance-system-frontend/package.json`：Vue 3、Element Plus、Pinia、Vite。
- `new-attendance-system/attendance-backend/src/main/java/com/project/service/impl/PersonTaskSchedulerImpl.java:65`：使用 Spring `@Scheduled` 进行周期调度。

### 可信技术亮点

| 可展示的项目能力 | 代码证据 | 文案范围 |
| --- | --- | --- |
| 平台任务拉取、持久化和分类执行 | `new-attendance-system/attendance-backend/src/main/java/com/project/service/impl/PersonTaskSchedulerImpl.java:65`、`:101`；`new-attendance-system/attendance-backend/src/main/java/com/project/service/impl/PersonTaskDispatcherImpl.java:78` | 可说明心跳探测、任务拉取落库、类型分发、执行状态和错误信息记录；不表述为已验证的分布式调度框架。 |
| 人员、人脸及抓拍事件跨平台适配 | `new-attendance-system/attendance-backend/src/main/java/com/project/service/impl/PersonTaskDispatcherImpl.java:88`；`new-attendance-system/attendance-backend/src/main/java/com/project/client/shandong/ShandongPlatformClient.java:35`、`:66` | 可说明人员新增/删除、人脸创建/更新，以及抓拍事件上报等接口适配；不将设备识别算法本身描述为该系统自研能力。 |
| 识别质量阈值与按人员、任务类型控制上报间隔 | `new-attendance-system/attendance-backend/src/main/java/com/project/service/impl/FaceAlertServiceImpl.java:309`、`:326`、`:450` | 可说明配置化阈值、时间间隔判断、人脸裁剪与图片存储；不声称识别准确率有具体提升。 |
| 手动重试与任务生命周期维护 | `new-attendance-system/attendance-backend/src/main/java/com/project/controller/PersonTaskController.java:52`；`new-attendance-system/attendance-backend/src/main/java/com/project/service/impl/TaskCleanupServiceImpl.java:40`、`:51`、`:90` | 可说明提供失败任务手动重试入口，以及配置化历史任务和图片清理。 |

### 必须保留的边界

- `attendance-backend/pom.xml` 中 Redis starter 依赖被注释；`attendance-backend/src/main/java/com/project/config/RedisConfig.java` 的配置注解与主体实现也被注释。不将 Redis 列为本项目已经使用的技术。
- `PersonTaskServiceImpl.java:65` 的重试操作将任务恢复为待处理状态，控制器提供手动入口。虽然存在重试次数等字段，但本次核查未发现完整自动重试调度，故不写“自动重试机制”或“指数退避”。
- `PersonTaskSchedulerImpl.java:101` 扫描并顺序执行待处理任务，没有据此证明分布式抢占、并发执行保障或严格去重，不扩大描述。
- `rebuild-docs/rebuild/需求文档.md` 含需求和规划内容，部分命名与现有代码不同，展示时优先采用上述代码已实现的内容。

## 船舶管理云平台

### 业务定位与技术栈

面向客船与危险品船运营企业的岸基智能监控平台，连接船端数据接入、位置上报、告警证据、告警处置及视频工作台。简历重点写高频 JT808 定位异步落库、全国平台事务 Outbox 出站可靠性，以及 JT1078 船端 NVR 历史视频的权限绑定、转码与拖动控制；不把值班和统计页面作为技术亮点。

- 业务来源：`逐电89云平台/docs/PRD-客船危险品船智能监控云平台.md`；具体能力以代码为准。
- 依赖来源：`逐电89云平台/89-cloud-platform/pom.xml`、`逐电89云平台/89-cloud-platform/platform-server/pom.xml`。
- 技术栈：Java 17、Spring Boot 3.4、Netty / JT808、MyBatis-Plus、MySQL、Redis、Spring Security、JWT、FFmpeg / HLS；另有可配置 Kafka 桥接。

下表代码路径前缀为 `逐电89云平台/89-cloud-platform/platform-server/src/main/java/com/yihen/`。

| 可展示的项目能力 | 代码证据 | 文案范围 |
| --- | --- | --- |
| 船端位置消息异步批处理、事件与 Kafka 桥接 | `jt808/endpoint/jt808/LocationEndpoint.java:18`；`kafka/bridge/Jt808EventToKafkaBridge.java:19` | 可以描述异步接入和事件解耦；配置中的批次大小不是实测吞吐量。 |
| 告警附件异步上传与幂等处理 | `jt808/service/AlarmEvidenceAsyncWriter.java:34` | 独立线程池上传对象存储，通过告警 ID 与文件名识别重复附件，处理唯一键冲突，记录上传状态与 SHA-256；不扩大为零丢失保证。 |
| JWT、Redis 会话与组织数据权限 | `filter/JwtAuthFilter.java:43`；`service/md/MdDataScopeSupport.java:25` | 可说明验签、滑动续期、组织树查询范围与写入权限检查。 |
| JT1078 历史视频回放和 HLS 转码 | `service/VideoHistoryService.java:49`；`video/history/HlsTranscodeSession.java:19` | 可说明建立回放会话、将 H.264 / H.265 裸流转为 HLS，以及拖动回放后的转码会话重置；不声称覆盖所有设备兼容性。 |
| 全国平台 Kafka 出站可靠性 | `kafka/outbox/NationalKafkaOutboxService.java`、`NationalKafkaAfterCommitDispatcher.java`、`NationalKafkaOutboxWorker.java`、`NationalKafkaOutboxSender.java` | 事务 Outbox、提交后触发、后台补偿、异常发送状态恢复与退避重试均有实现；全国平台账号与联调验收未完成。 |
| 航行数据聚合 | `kafka/navigate/NationalNavigateAggregateScheduler.java`；`docs/phases/M6.8-船舶航行数据.md` | 对脏船周期组装最新航行快照，减少高频位置逐条出站；本地已落地，全国平台联调待账号。 |

### 必须保留的边界

- 用户明确本项目属于广州逐电科技有限公司实习经历，并确认由本人独立完成。
- 全国平台的本地 Outbox 与航行数据出站实现已补齐，但全国平台联调待账号，不能写成已完成生产监管对接。
- PRD 中的运营目标和服务指标不是已核实的业绩，不作为个人量化成果。

## MAS 单船抓拍告警分析系统

### 业务定位与技术栈

部署于船端或边缘侧，接收 AI 抓拍结果，通过配置化规则生成正式告警，再经 JT808 上报并关联回执。可用简介：“接收上游 AI 识别结果，经时效过滤、算法策略、滑动窗口与冷却规则判定后生成正式告警；独立完成有界异步接入、重复告警并发控制、上报熔断与半开恢复，并以 9212 回执形成告警闭环。”

- 业务来源：`mas/masback/docs/PRD_单船抓拍告警分析系统.md`。
- 依赖来源：`mas/masback/pom.xml`、`mas/masback/monitoring-system/pom.xml`、`mas/masback/jtt808-client/pom.xml`。
- 技术栈：Java 17、Spring Boot 3.4、MyBatis-Plus、MySQL、Redis、Netty / JT808、WebClient、JWT、Apache POI。

下表代码路径前缀为 `mas/masback/monitoring-system/src/main/java/com/yihen/`。

| 可展示的项目能力 | 代码证据 | 文案范围 |
| --- | --- | --- |
| 有界异步处理与超时过滤 | `service/impl/AiPushServiceImpl.java:55` | 使用 ThreadPoolExecutor、ArrayBlockingQueue 和 CallerRunsPolicy；入队前过滤超时识别结果。不能据此声称已完成高并发压力验证。 |
| 策略化规则与 Redis 滑动窗口 | `service/impl/AiPushServiceImpl.java:420`；`ai/strategy/camera/CameraBlockedAlarmStrategy.java:141` | 按算法选择处理策略；通过 ZSet 维护时间窗口和触发记录，支持配置化规则。 |
| 并发重复告警控制 | `ai/strategy/AbstractAiAlarmStrategy.java:72`、`:121` | 按任务与通道使用 JVM 细粒度锁，将冷却检查、告警生成、冷却标记串行化，Redis 保存冷却状态。 |
| 平台级熔断与成功回执闭环 | `jt808/service/impl/JT808AlertCircuitBreakerServiceImpl.java:28`；`jt808/service/impl/JT808AlertReportAckServiceImpl.java:31` | 连续失败后打开熔断，到期半开试探；收到 9212 成功回执后更新状态、清理 pending 数据并恢复熔断。 |
| 区域围栏本地评估与音柱播报 | `service/impl/AreaFenceSyncServiceImpl.java`、`areafence/AreaFenceEvalJob.java`；`mas/masback/docs/area-fence/README.md` | 配置按版本幂等接收，按定位周期评估靠近、进入、离开与限速等规则，并记录播报；89 云平台向船端的自动下发仍是待联调项。 |
| 定位异常与巡检计时控制 | `ai/strategy/builtin/positionanomaly/PositionAnomalyEvaluator.java`、`ai/strategy/inspection/UnscheduledInspectionScheduleJob.java` | 连续无有效定位触发内置告警；状态不匹配或靠泊时抑制巡检计时，恢复后再经过完整周期，避免旧计时立即触发误报。 |

### 必须保留的边界

- 用户明确本项目属于广州逐电科技有限公司实习经历，并确认由本人独立完成。
- 告警锁和熔断均为单 JVM 实现，不能表述为分布式锁或分布式熔断。
- 上游平台负责 AI 算法识别；本系统主要承接结果、进行规则判定与告警编排，不将底层视觉算法训练描述为个人自研成果。
- `mas/masback/README.md` 沿用上游 JT808 开源框架介绍，其高并发、测试覆盖和性能宣传不能直接转为用户履历指标。

## Yihen Drama AI 短剧创作平台

### 来源与可展示能力

用户将本项目明确标为 GitHub 项目，可作为个人项目展示。源码根目录为 `Yihen-Drama-main/Yihen-Drama-main/`。

可用简介：“面向小说到短剧生产过程构建 AI 创作工作台，串联文本解析、章节拆分、角色与场景资产、分镜编排、首帧 / 视频生成及状态回传；通过 RabbitMQ 与 Qdrant 完成异步章节处理和检索增强，以策略工厂统一模型调用，并通过动态轮询与 WebSocket 反馈长耗时任务。”

- `README.md` 描述文本输入、信息提取、角色与场景资产、分镜管理和视频生成流程；`yihen-drama/README.md` 与 `yihen-drama/pom.xml` 提供 Spring Boot、MySQL、Redis、RabbitMQ、Elasticsearch、MinIO 等技术栈依据。
- `README.md:258` 说明章节内容通过异步消息进入 Qdrant 向量入库链路；实现可定位到 `yihen-drama/src/main/java/com/yihen/listener/episode/EpisodeListener.java`、`core/model/impl/EpisodeExtractOrchestrator.java`、`util/QdrantUtils.java`。
- `yihen-drama/src/main/java/com/yihen/core/model/strategy/` 下包含图像、音频、视频、向量模型的策略接口与工厂，可说明通过策略与工厂组织多种生成能力，不据此宣称所有供应商都已接入。
- `yihen-drama/src/main/java/com/yihen/core/model/schedule/VideoTaskDynamicPoller.java` 根据有无任务调整轮询间隔，空闲时逐步退避；单任务异常隔离，后续调度在 finally 中继续安排。
- `yihen-drama/src/main/java/com/yihen/websocket/TaskStatusWebSocketHandler.java` 支持任务状态推送；Elasticsearch 用于项目或资产检索，MinIO 用于媒体资源存储，可交叉查看 `listener/project/ProjectListener.java`、`util/MinioUtil.java`。

### 必须保留的边界

- `README.md:165` 将视频编辑、拼接和导出标注为“持续迭代中”，不能宣称完整视频编辑导出流程已经全部完成。
- 项目公开仓库为 `https://github.com/CszYihen/Yihen-Drama`，页面可提供该链接。
- “独立开发”的依据是用户旧简历中的自述，不是通过仓库归属或提交记录独立验证的结果。为便于后续核对，应将个人角色声明与代码能力证据区分。
- 无已验证的用户量、生成速度提升、费用节省或准确率数据，不补写量化成果。

## 基础信息与教育经历

来源：用户提供的 `李豪 - Java后端实习简历.pdf`，以下为旧简历信息，未使用外部资料补充。

| 字段 | 旧简历提供的信息 |
| --- | --- |
| 姓名 | 李豪 |
| 手机 | 19118415578 |
| 邮箱 | lihao_0216@sina.com |
| 硕士教育 | 燕山大学，2024—2027 |
| 本科教育 | 湖南理工大学，2020—2024 |

教育起止年份按旧简历保留；2027 年为简历所列硕士阶段结束年份，不能表述为目前已经取得硕士学位。实习起止日期、到岗时间、求职状态及其他未明确的个人信息，不根据项目文件时间推断。


## 设备运维平台（2026-11-04 补充）

- 用户确认：广州逐电科技有限公司企业项目，2026 年 10 月至今。
- 实现依据：`运维系统/backend/.../gateway/TunnelSessionManager.java`（单次配对令牌、CAS 并发名额、转发背压），`service/impl/AgentServiceImpl.java`（epoch/seq、在线租约），`gateway/ScriptFileGateway.java` 与 `client/agent/internal/agent/script.go`（TLS 续传、校验与任务结果恢复）。
- `docs/phases/M5-远程执行与部署.md` 及 Go Agent 说明确认现有脚本/ZIP、指定目录覆盖能力；不宣称已实现版本化 OTA、灰度和回滚。
- `MonitorMetricWriterImpl.java` 与 M6 文档确认心跳主机监控和批量指标写入已编码，真实板卡部署联调待验收；不表述为已实现阈值告警。
- M7 运维工单等仍处于设计阶段，不写成已完成项目成果；不添加未验证的性能数字。
- PDF 为保留完整项目描述与网页风格扩展为三页，并提高项目正文行距。


### 运维平台项目截图

新增 5 张 WebP，统一 1912 × 948，与船舶平台及 MAS 截图一致。2026-11-04 启动 `运维系统/frontend` 实际 Vue 界面，在本地浏览器拦截 API 并提供演示数据后重新截图，未连接生产或使用真实登录凭据。截图包含设备管理、端口映射、远程执行与部署、软件仓库及主机监控，画面右下角标明“本地演示 · 演示数据”。原始 PNG 位于本机 `.qa/ops-captures/`，WebP 位于 `src/assets/projects/ops/`。


### 运维平台近期功能（2026-11-23 核对）

- `运维系统/docs/phases/M2.2-设备文件浏览与下载.md`：文件管理和 Web SSH 已本地联通，凭证按用户与设备以 AES-GCM 保存。
- `docs/phases/M2.3-设备服务查看与监控.md`：systemd 查看、心跳监控和启停已编码，真实启停待验收。
- `docs/phases/M5.3-Agent二进制自升级.md`：独立更新器与健康观察、失败回退已编码并通过本地自动测试；真实板卡试点待验收，生产默认关闭；不等同业务包或固件回滚。
- `docs/phases/M11-站外通知.md` 与 `M11.1-腾讯云邮件通知.md`：组织级企业微信及邮件通知已实现并自动测试；真实送达待验收。索引状态滞后，以正文、实现及验收记录为准；单实例扫描，不宣称多实例互斥或最终送达。
- 工单、知识库等仍为设计，不写成已交付。

### 运维工单与常见问题（2026-12-02 核对）

- `运维系统/docs/phases/M7-工单与常见问题.md`、`TicketController`、`FaqController` 和 `TicketCloseScheduler` 确认工单对话、自动关闭、FAQ 摘录与 JSONL 导出已实现。真实 COS 及目标环境联调待验收。
- `运维系统/docs/sql/32-ticket-faq.sql` 和服务实现对应业务空间权限及图片对象键。FAQ 导出用于离线材料准备。

### AlgoLab 算法训练平台（2026-12-02 核对）

- 用户确认归属广州逐电科技有限公司，时间为 2026.11 至今。
- `算法平台/docs/交付记录-2026-11-24.md` 和 `src/backend/README.md` 记录数据校验、GPU 训练、验证、试跑与 ONNX / RKNN 产物生成。任务细节见 `src/backend/algo/jobs` 与 `algo/service`。
- `docs/检测插件与对照实验.md` 记录数据快照、视觉分簇、插件及小样本对照评估。检测效果数字仅受各自数据与实验设置支持。
- 图集选自项目交付记录中的训练概览、任务队列与模型试跑页面，等比置于 1912 × 948 的 WebP 画布。
