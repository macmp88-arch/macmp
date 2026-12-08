/**
 * 本地 AI 引流教程 —— 10 篇初稿。
 * 内容为「初稿」，上线前建议补充截图、实测数据与代码高亮。
 */

export interface AiSection {
  heading: string;
  paragraphs: string[];
}

export interface AiPost {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  date: string;
  sections: AiSection[];
}

export const aiPosts: AiPost[] = [
  {
    slug: 'mac-local-llm-intro',
    title: 'Mac 本地部署大模型入门：从 Ollama 开始',
    summary: '零基础也能看懂：为什么要在 Mac 上跑大模型、需要什么配置，以及用 Ollama 跑起第一个模型的完整步骤。',
    tags: ['入门', 'Ollama', 'Apple Silicon'],
    date: '2026-09-01',
    sections: [
      {
        heading: '为什么要本地部署',
        paragraphs: [
          '本地模型可以减少对云端服务的依赖，也能让部分提示词和文件留在自己的设备上；但模型下载、软件更新和联网工具仍可能访问网络。本地运行通常没有按次 API 费用，但需要承担硬件、电力、存储和维护成本。',
        ],
      },
      {
        heading: '需要什么配置',
        paragraphs: [
          '内存需求不仅取决于参数量，还受量化精度、上下文长度、KV cache 和同时运行的软件影响。16GB 设备建议从较小量化模型开始；32GB 及以上通常有更大的选择空间，但不能仅凭内存容量保证某个模型流畅运行。模型文件可能从数 GB 到数十 GB，建议为模型和缓存预留充足 SSD 空间。',
        ],
      },
      {
        heading: '三步跑起第一个模型',
        paragraphs: [
          '第一步：到 ollama.com 下载安装 Ollama。第二步：打开「终端」运行 `ollama run llama3.1`，首次会自动下载模型。第三步：直接输入问题对话，输入 `/bye` 退出。',
        ],
      },
    ],
  },
  {
    slug: 'openclaw-local-workflow',
    title: '用 OpenClaw 把本地大模型接入日常工作',
    summary: 'OpenClaw 让本地模型不再只是一个聊天窗口，而是能读文件、执行任务的智能体。',
    tags: ['OpenClaw', '智能体', '工作流'],
    date: '2026-09-03',
    sections: [
      {
        heading: 'OpenClaw 是什么',
        paragraphs: [
          'OpenClaw 是可连接模型与外部工具的智能体平台。具体能否读取文件、访问浏览器或执行命令，取决于你安装的组件、配置和授予的权限；它并不意味着所有数据或操作都天然只在本机。',
        ],
      },
      {
        heading: '为什么 M4 Mac mini 被抢购',
        paragraphs: [
          '选择常驻运行的主机时，应综合考虑统一内存容量、内存带宽、散热、功耗、网络稳定性和总成本。不要仅凭某一型号的热度或短期缺货传闻判断性价比；购买前核对 Apple 当前在售配置与实际价格。',
        ],
      },
      {
        heading: '推荐入门路径',
        paragraphs: [
          '先在隔离的测试目录中跑通模型，再安装智能体并配置模型连接。初次测试只使用无敏感信息的样例文件，先关闭写入、删除、终端执行等高风险权限；确认行为符合预期后，再逐项开放必要权限。',
        ],
      },
    ],
  },
  {
    slug: 'memory-16-vs-32',
    title: '16GB 还是 32GB？本地模型内存怎么选',
    summary: '内存大小直接决定你能跑多大的模型。本文给出不同内存下的模型选择建议，帮你避坑。',
    tags: ['选购', '内存', '配置'],
    date: '2026-09-05',
    sections: [
      {
        heading: '内存决定模型上限',
        paragraphs: [
          'Apple Silicon 的统一内存既是内存也是显存。模型参数越大越吃内存，量化后通常「参数量 ≈ 所需内存 GB」的粗略关系仍成立。',
        ],
      },
      {
        heading: '分档建议',
        paragraphs: [
          '8GB：适合轻量模型体验，运行空间较紧张。16GB：可尝试较小量化模型，但要控制上下文长度和后台应用。32GB：选择空间更大，可尝试中等规模模型。64GB 及以上：更适合大模型、长上下文或多服务并行。以上只是起点，具体以模型实际内存占用和设备压力测试为准。',
        ],
      },
      {
        heading: '结论',
        paragraphs: [
          '如果购买目的包含长期本地推理，优先把预算放在更大的统一内存，而不是只追求更高芯片档位；同时确认目标 Mac 的内存是否可升级（多数 Apple Silicon Mac 购买后无法自行升级）。先按常用模型、上下文长度和并发需求估算，再决定配置。',
        ],
      },
    ],
  },
  {
    slug: 'm4-mac-mini-buy',
    title: 'M4 Mac mini 本地 AI 选购指南',
    summary: '以 Mac mini 为例，说明本地 AI 主机的芯片、统一内存和存储如何取舍；购买前请核对 Apple 当前在售型号。',
    tags: ['M4', 'Mac mini', '选购'],
    date: '2026-09-08',
    sections: [
      {
        heading: '为什么是 Mac mini',
        paragraphs: [
          '体积小、功耗低、性能强，M4 芯片的内存带宽和神经网络引擎非常适合本地推理，且价格相对友好，成为本地部署的热门选择。',
        ],
      },
      {
        heading: '配置建议',
        paragraphs: [
          '入门：M4 + 16GB + 256GB，跑 7B 量化模型。进阶：M4 Pro + 32GB 或 48GB + 512GB，跑更大模型与 RAG。存储尽量 512GB 起，模型很占空间。',
        ],
      },
      {
        heading: '购买时机',
        paragraphs: [
          '关注官方教育优惠、电商大促。热门型号曾出现断货，建议看准就入手，避免涨价。',
        ],
      },
    ],
  },
  {
    slug: 'run-llama-qwen',
    title: '在 Mac 上运行 Llama 与 Qwen 模型',
    summary: '对比 Llama 与 Qwen 两大主流开源模型在 Mac 上的表现，并给出推荐模型与启动命令。',
    tags: ['Llama', 'Qwen', '模型'],
    date: '2026-09-10',
    sections: [
      {
        heading: '两大主流选择',
        paragraphs: [
          'Llama 与 Qwen 都有不同代际、尺寸和许可证的模型，表现不能只按品牌概括。比较时请选同类参数规模与量化精度，用自己的中文问答、长文档和代码任务做测试，并查看具体模型卡片的许可证和硬件要求。',
        ],
      },
      {
        heading: '推荐命令',
        paragraphs: [
          '模型标签和版本会更新。建议先在 Ollama 模型库确认模型名称、上下文支持、许可证与量化版本，再按页面给出的准确标签执行 `ollama run 模型名称`。不要把旧教程中的模型标签视为永久有效。',
        ],
      },
      {
        heading: '如何选择',
        paragraphs: [
          '处理中文内容、本地知识库优先选 Qwen；需要丰富工具生态和英文任务选 Llama。两者都值得装来对比。',
        ],
      },
    ],
  },
  {
    slug: 'local-rag',
    title: '本地知识库问答（RAG）入门',
    summary: '把本地文档变成可提问的知识库：RAG 的原理、工具选型和最小可行实现。',
    tags: ['RAG', '知识库', '向量'],
    date: '2026-09-12',
    sections: [
      {
        heading: '什么是 RAG',
        paragraphs: [
          'RAG（检索增强生成）先根据问题检索相关文档片段，再交给大模型生成答案，让模型「会查资料」，回答更准确、可溯源。',
        ],
      },
      {
        heading: 'Mac 上的工具',
        paragraphs: [
          '可以先用 Ollama 跑嵌入模型（如 nomic-embed-text）与对话模型，再配合本地向量库；也可用封装好的开源工具一键搭建。',
        ],
      },
      {
        heading: '最小可行方案',
        paragraphs: [
          '第一步准备 PDF/Markdown 文档；第二步切分并生成向量索引；第三步提问时检索 Top-K 片段并拼接提示词。整体数据不出本机。',
        ],
      },
    ],
  },
  {
    slug: 'privacy-local',
    title: '隐私优先：为什么把数据留在本地',
    summary: '敏感文档、客户资料、个人笔记，这些场景为什么更适合本地大模型。',
    tags: ['隐私', '安全', '本地'],
    date: '2026-09-14',
    sections: [
      {
        heading: '云端模型的隐私代价',
        paragraphs: [
          '云端服务的数据处理方式因产品、套餐、工作区设置和用户控制项而异，不能笼统断言所有输入都会训练或留存。本地推理可减少向第三方发送提示词的需要，但同步、插件、遥测、远程访问和备份仍可能带来数据流动。',
        ],
      },
      {
        heading: '适合本地的场景',
        paragraphs: [
          '客户/病历/合同等敏感资料处理、个人日记与笔记、企业内部知识库、无法联网的办公环境。',
        ],
      },
      {
        heading: '本地不等于绝对安全',
        paragraphs: [
          '仍需注意系统更新、软件来源可信、备份加密，以及不要运行来路不明的模型文件。',
        ],
      },
    ],
  },
  {
    slug: 'code-assistant',
    title: '本地 AI 写代码：Continue 等工具',
    summary: '用本地模型做代码补全和问答，替代云端 Copilot，数据留在本机。',
    tags: ['编程', 'Continue', '效率'],
    date: '2026-09-16',
    sections: [
      {
        heading: '本地代码助手',
        paragraphs: [
          'Continue 等代码助手可配置不同模型提供商，部分工作流可连接本地推理服务。是否完全离线取决于插件配置、遥测选项、模型来源和其他扩展；部署前检查当前版本文档及网络请求。',
        ],
      },
      {
        heading: '配置思路',
        paragraphs: [
          '先跑一个 7B 代码模型，再在插件里把 API 指向本地 Ollama 地址。补全模型用小尺寸降低延迟，问答模型可用稍大的。',
        ],
      },
      {
        heading: '效果预期',
        paragraphs: [
          '本地模型在补全延迟和隐私上有优势，但复杂推理仍弱于云端旗舰模型，适合作为隐私场景下的补充。',
        ],
      },
    ],
  },
  {
    slug: 'mlx-quantization',
    title: '加速本地推理：MLX 与量化模型',
    summary: 'MLX 是 Apple 官方的机器学习框架，配合量化模型能让 Mac 跑得更快。',
    tags: ['MLX', '量化', '优化'],
    date: '2026-09-18',
    sections: [
      {
        heading: 'MLX 是什么',
        paragraphs: [
          'MLX 是 Apple 面向 Apple Silicon 的机器学习数组框架，MLX-LM 等项目可用于运行和微调部分语言模型。模型架构、权重格式和功能支持各不相同，运行前请检查项目兼容列表与安装说明。',
        ],
      },
      {
        heading: '量化为什么快',
        paragraphs: [
          '量化把模型权重从 16bit 压到 4bit/8bit，体积和内存占用大幅下降，在 Mac 上往往能换来更快的生成速度，代价是轻微质量损失。',
        ],
      },
      {
        heading: '实操建议',
        paragraphs: [
          '优先下载官方 MLX 量化版本；内存吃紧时选 4bit，追求质量选 8bit；多对比 Q4/Q8 的速度与效果再定。',
        ],
      },
    ],
  },
  {
    slug: 'faq-troubleshooting',
    title: '本地部署常见问题与踩坑合集',
    summary: '模型下载慢、内存不足、中文乱码、端口冲突……常见问题一网打尽。',
    tags: ['FAQ', '踩坑', '故障'],
    date: '2026-09-20',
    sections: [
      {
        heading: '模型下载慢',
        paragraphs: [
          '模型托管在境外，国内下载可能很慢。可尝试更换镜像源、使用代理，或提前离线下载模型文件后手动导入。',
        ],
      },
      {
        heading: '内存不足 / 报 OOM',
        paragraphs: [
          '换更小的量化版本、缩短上下文长度、关闭其他占用内存的应用；若频繁触发说明需要更大内存机型。',
        ],
      },
      {
        heading: '中文输出乱码',
        paragraphs: [
          '检查模型是否支持中文、终端编码是否为 UTF-8，并优先选择 Qwen 等中文能力强的模型。',
        ],
      },
    ],
  },
];

export function getAiPosts() {
  return aiPosts;
}

export function getAiPost(slug: string) {
  return aiPosts.find((p) => p.slug === slug);
}
