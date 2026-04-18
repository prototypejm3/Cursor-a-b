const studyTerms = [
  {
    module: 'Core Concepts',
    term: 'Serverless Compute',
    chunked: 'SER-ver-less com-PUTE',
    pronunciation: '/ser-vur-luhs kuhm-pyoot/',
    definition:
      'Run workloads without manually managing servers. The provider handles scaling and provisioning.',
    example: 'Nebius Serverless AI offers Jobs, Endpoints, and DevPods with this model.',
  },
  {
    module: 'Core Concepts',
    term: 'Batch Inference',
    chunked: 'BATCH IN-fer-ence',
    pronunciation: '/batch in-fer-uhns/',
    definition:
      'Asynchronous prediction over large datasets, optimized for throughput over instant response.',
    example: 'Token Factory Batch API runs large queued jobs and returns outputs later.',
  },
  {
    module: 'Core Concepts',
    term: 'LLM Fine-tuning',
    chunked: 'L-L-M FINE TYOON-ing',
    pronunciation: '/el-el-em fyn tyoon-ing/',
    definition: 'Extra training on task-specific data to specialize a base model.',
    example: 'Post-training can adapt open models for enterprise tasks.',
  },
  {
    module: 'Core Concepts',
    term: 'Multimodal Models',
    chunked: 'mul-tee-MOH-dul MOD-els',
    pronunciation: '/mul-tee-moh-duhl mod-uhlz/',
    definition: 'Models that process more than one modality: text, images, audio, and video.',
    example: 'Token Factory supports text, vision, audio, and multimodal workloads.',
  },
  {
    module: 'Virtualization + HPC',
    term: 'KVM',
    chunked: 'KAY-VEE-EM',
    pronunciation: '/kay vee em/',
    definition: 'Linux kernel virtualization subsystem for hardware-assisted VMs.',
    example: 'Hypervisor engineers tune KVM paths for speed and isolation.',
  },
  {
    module: 'Virtualization + HPC',
    term: 'QEMU',
    chunked: 'KYOO-EE-MYOO',
    pronunciation: '/kyoo-ee-myoo/',
    definition: 'System and device emulation used to expose virtual disks and network adapters.',
    example: 'QEMU optimization improves VM I/O throughput and latency.',
  },
  {
    module: 'Virtualization + HPC',
    term: 'InfiniBand',
    chunked: 'in-FIN-ee-band',
    pronunciation: '/in-fin-ee-band/',
    definition: 'High-speed, low-latency interconnect often used in AI/HPC clusters.',
    example: 'Distributed training benefits from fast InfiniBand communication.',
  },
  {
    module: 'Virtualization + HPC',
    term: 'RDMA',
    chunked: 'AR-DEE-EM-AY',
    pronunciation: '/ar dee em ay/',
    definition: 'Remote direct memory access with less CPU overhead during network transfers.',
    example: 'RDMA helps move tensors quickly across hosts.',
  },
  {
    module: 'Linux Reliability',
    term: 'cgroups',
    chunked: 'SEE-groups',
    pronunciation: '/see-groops/',
    definition: 'Linux resource controls for CPU, memory, and accounting.',
    example: 'Containers rely on cgroups for limits and fairness.',
  },
  {
    module: 'Linux Reliability',
    term: 'Namespaces',
    chunked: 'NAME-spaces',
    pronunciation: '/name-spay-siz/',
    definition: 'Kernel feature isolating process views of system resources.',
    example: 'Namespaces isolate process networks and mounts in containers.',
  },
  {
    module: 'Linux Reliability',
    term: 'NUMA',
    chunked: 'NOO-muh',
    pronunciation: '/noo-muh/',
    definition: 'Memory access cost depends on socket locality in multi-socket systems.',
    example: 'NUMA-aware placement improves throughput and tail latency.',
  },
  {
    module: 'Linux Reliability',
    term: 'SLI and SLO',
    chunked: 'ES-EL-EYE and ES-EL-OH',
    pronunciation: '/ess-el-eye and ess-el-oh/',
    definition: 'SLI is measured reliability; SLO is target reliability objective.',
    example: 'P95 latency is an SLI, while a target threshold is an SLO.',
  },
  {
    module: 'Nebius Platform',
    term: 'Token Factory',
    chunked: 'TOH-ken FAC-tuh-ree',
    pronunciation: '/toh-kuhn fak-tuh-ree/',
    definition: 'Nebius model platform for real-time inference, batch inference, and post-training.',
    example: 'Use Token Factory to serve and tune models in production.',
  },
  {
    module: 'Nebius Platform',
    term: 'AI Cloud vs Token Factory',
    chunked: 'A-I Cloud versus TOH-ken FAC-tuh-ree',
    pronunciation: '/ay-eye cloud ver-sus toh-kuhn fak-tuh-ree/',
    definition: 'AI Cloud is infra and orchestration; Token Factory is serving and model optimization.',
    example: 'Provision clusters in AI Cloud, then expose LLM endpoints via Token Factory.',
  },
  {
    module: 'Nebius 2026 Themes',
    term: 'Aether 3.5',
    chunked: 'EE-ther three point five',
    pronunciation: '/ee-thur three point five/',
    definition: 'Release theme focused on lowering friction and accelerating AI workflows.',
    example: 'Aether 3.5 emphasized serverless AI and smoother cluster operations.',
  },
  {
    module: 'Nebius 2026 Themes',
    term: 'Agent Infrastructure',
    chunked: 'AY-jent IN-fruh-struhk-chur',
    pronunciation: '/ay-jent in-fruh-struk-chur/',
    definition: 'Capabilities for agentic search, human escalation, and enterprise governance.',
    example: 'Tavily, Tendem, and DataRobot signal this layer expansion.',
  },
];

const quizQuestions = [
  {
    category: 'Core Concepts',
    difficulty: 'Easy',
    question: 'What is serverless compute mainly about?',
    options: ['Running workloads without managing servers directly', 'Buying your own racks', 'Disabling autoscaling', 'Only running on laptops'],
    answer: 'Running workloads without managing servers directly',
    explanation: 'Serverless abstracts server operations; provider handles provisioning and scaling.',
  },
  {
    category: 'Core Concepts',
    difficulty: 'Easy',
    question: 'In Nebius Serverless AI, what is used for model serving behind HTTP?',
    options: ['Endpoints', 'Jobs', 'DevPods', 'Snapshots'],
    answer: 'Endpoints',
    explanation: 'Endpoints are the online serving path.',
  },
  {
    category: 'Core Concepts',
    difficulty: 'Easy',
    question: 'Batch inference is best for:',
    options: ['Large asynchronous jobs', 'Instant per-token chat latency', 'Kernel patching', 'VM BIOS tuning'],
    answer: 'Large asynchronous jobs',
    explanation: 'Batch favors throughput and scale, not immediate responses.',
  },
  {
    category: 'Core Concepts',
    difficulty: 'Medium',
    question: 'What is a normal batch inference trade-off?',
    options: ['Higher throughput, slower completion', 'No queueing ever', 'No scaling needed', 'No storage needed'],
    answer: 'Higher throughput, slower completion',
    explanation: 'You trade immediacy for efficient high-volume processing.',
  },
  {
    category: 'Core Concepts',
    difficulty: 'Medium',
    question: 'Fine-tuning means:',
    options: ['Further training with task examples', 'Deleting model layers', 'Turning off tokenization', 'Only changing prompts'],
    answer: 'Further training with task examples',
    explanation: 'Fine-tuning specializes a base model to domain tasks.',
  },
  {
    category: 'Core Concepts',
    difficulty: 'Easy',
    question: 'Multimodal models process:',
    options: ['Multiple data types', 'Only plain text', 'Only SQL rows', 'Only binary files'],
    answer: 'Multiple data types',
    explanation: 'Multimodal combines text, image, audio, and/or video.',
  },
  {
    category: 'Core Concepts',
    difficulty: 'Medium',
    question: 'Nebius Batch API in Token Factory is intended for:',
    options: ['Queued large-scale inference', 'Replacing Kubernetes', 'Managing DNS zones', 'Editing markdown'],
    answer: 'Queued large-scale inference',
    explanation: 'It handles asynchronous high-volume model jobs.',
  },
  {
    category: 'Core Concepts',
    difficulty: 'Hard',
    question: 'Which pairing is correct?',
    options: ['Fine-tuning = specialization of base models', 'Batch = real-time interactive typing', 'Serverless = no scaling', 'Multimodal = text only'],
    answer: 'Fine-tuning = specialization of base models',
    explanation: 'Fine-tuning adapts general models for target tasks.',
  },
  {
    category: 'Core Concepts',
    difficulty: 'Medium',
    question: 'Which serverless mode is most interactive for development?',
    options: ['DevPods', 'Endpoints', 'Jobs', 'Archives'],
    answer: 'DevPods',
    explanation: 'DevPods are designed for interactive work.',
  },
  {
    category: 'Virtualization + HPC',
    difficulty: 'Easy',
    question: 'KVM is:',
    options: ['Linux hardware-assisted virtualization', 'A browser', 'A model format', 'A monitoring graph'],
    answer: 'Linux hardware-assisted virtualization',
    explanation: 'KVM provides VM virtualization in the Linux kernel.',
  },
  {
    category: 'Virtualization + HPC',
    difficulty: 'Easy',
    question: 'QEMU provides:',
    options: ['System/device emulation and virtualization support', 'Only SQL indexing', 'Only object storage', 'Only secret management'],
    answer: 'System/device emulation and virtualization support',
    explanation: 'QEMU emulates virtual hardware and can use KVM acceleration.',
  },
  {
    category: 'Virtualization + HPC',
    difficulty: 'Medium',
    question: 'Optimizing virtual disk/network I/O is mainly to:',
    options: ['Improve latency, throughput, and CPU efficiency', 'Disable isolation', 'Increase billing records', 'Avoid backups'],
    answer: 'Improve latency, throughput, and CPU efficiency',
    explanation: 'I/O path improvements directly affect VM performance and cost.',
  },
  {
    category: 'Virtualization + HPC',
    difficulty: 'Medium',
    question: 'InfiniBand is prized for:',
    options: ['High-speed low-latency interconnect', 'High jitter networking', 'Browser rendering', 'Email forwarding'],
    answer: 'High-speed low-latency interconnect',
    explanation: 'InfiniBand is widely used for HPC/AI cluster communication.',
  },
  {
    category: 'Virtualization + HPC',
    difficulty: 'Medium',
    question: 'RDMA primarily reduces:',
    options: ['CPU overhead for network data movement', 'Need for memory', 'Need for storage', 'Need for encryption'],
    answer: 'CPU overhead for network data movement',
    explanation: 'RDMA enables direct memory transfers across hosts.',
  },
  {
    category: 'Virtualization + HPC',
    difficulty: 'Hard',
    question: 'RoCE is:',
    options: ['RDMA over Ethernet', 'A shell scripting standard', 'A kernel logger', 'A quiz export format'],
    answer: 'RDMA over Ethernet',
    explanation: 'RoCE carries RDMA semantics over Ethernet fabric.',
  },
  {
    category: 'Virtualization + HPC',
    difficulty: 'Medium',
    question: 'NCCL is used for:',
    options: ['GPU collective communication', 'Markdown rendering', 'DNS lookup', 'Object locking'],
    answer: 'GPU collective communication',
    explanation: 'NCCL supports collectives like AllReduce and Broadcast.',
  },
  {
    category: 'Virtualization + HPC',
    difficulty: 'Easy',
    question: 'MPI is associated with:',
    options: ['Message passing in distributed systems', 'Font rendering', 'Cloud billing', 'Single-node backups'],
    answer: 'Message passing in distributed systems',
    explanation: 'MPI is foundational to distributed HPC software.',
  },
  {
    category: 'Virtualization + HPC',
    difficulty: 'Medium',
    question: 'Slurm is mainly:',
    options: ['A job scheduler for clusters', 'A code editor extension', 'A protocol analyzer', 'A speech engine'],
    answer: 'A job scheduler for clusters',
    explanation: 'Slurm schedules jobs/resources in Linux clusters.',
  },
  {
    category: 'Virtualization + HPC',
    difficulty: 'Hard',
    question: 'Nebius Soperator combines:',
    options: ['Slurm semantics with Kubernetes operations', 'Only static websites', 'Only VM snapshots', 'Only SQL migrations'],
    answer: 'Slurm semantics with Kubernetes operations',
    explanation: 'It bridges HPC scheduling and cloud-native management.',
  },
  {
    category: 'Linux Reliability',
    difficulty: 'Easy',
    question: 'cgroups manage:',
    options: ['CPU and memory limits/accounting', 'Calendars', 'Image colors', 'Browser cookies'],
    answer: 'CPU and memory limits/accounting',
    explanation: 'cgroups govern resource usage in Linux.',
  },
  {
    category: 'Linux Reliability',
    difficulty: 'Easy',
    question: 'namespaces provide:',
    options: ['Isolated process views of resources', 'Database sharding', 'Firmware updates', 'Email authentication'],
    answer: 'Isolated process views of resources',
    explanation: 'Namespaces isolate what processes can see.',
  },
  {
    category: 'Linux Reliability',
    difficulty: 'Medium',
    question: 'NUMA matters because:',
    options: ['Memory locality changes latency and throughput', 'All memory has same cost', 'It removes networking', 'It disables multi-core'],
    answer: 'Memory locality changes latency and throughput',
    explanation: 'Accessing remote socket memory costs more time.',
  },
  {
    category: 'Linux Reliability',
    difficulty: 'Easy',
    question: 'OpenTelemetry core signals are:',
    options: ['Traces, metrics, logs', 'SLO, SLA, KPI', 'GPU, CPU, RAM', 'SSH, DNS, HTTP'],
    answer: 'Traces, metrics, logs',
    explanation: 'These are the canonical observability signals.',
  },
  {
    category: 'Linux Reliability',
    difficulty: 'Easy',
    question: 'Prometheus is most known for:',
    options: ['Metrics and alerting', 'Video transcoding', 'GPU partitioning', 'CSS animation'],
    answer: 'Metrics and alerting',
    explanation: 'Prometheus is a metrics-first monitoring system.',
  },
  {
    category: 'Linux Reliability',
    difficulty: 'Easy',
    question: 'Grafana is mostly used for:',
    options: ['Dashboards and visualization', 'Hypervisor boot sequence', 'Text-to-speech', 'Storage RAID setup'],
    answer: 'Dashboards and visualization',
    explanation: 'Grafana visualizes telemetry from systems like Prometheus.',
  },
  {
    category: 'Linux Reliability',
    difficulty: 'Medium',
    question: 'SLI is:',
    options: ['Measured reliability indicator', 'Reliability target', 'Compliance report', 'Billing objective'],
    answer: 'Measured reliability indicator',
    explanation: 'SLI is what you measure.',
  },
  {
    category: 'Linux Reliability',
    difficulty: 'Medium',
    question: 'SLO is:',
    options: ['Reliability target objective', 'Raw metric point', 'Filesystem type', 'Ticket priority'],
    answer: 'Reliability target objective',
    explanation: 'SLO is what you aim to meet.',
  },
  {
    category: 'Linux Reliability',
    difficulty: 'Hard',
    question: 'Token Factory observability examples include:',
    options: ['TTFT, p-latency, autoscaling, 4xx/5xx signals', 'Only font size', 'Only local disk usage', 'Only branch names'],
    answer: 'TTFT, p-latency, autoscaling, 4xx/5xx signals',
    explanation: 'These metrics show runtime serving behavior and reliability.',
  },
  {
    category: 'Nebius Platform',
    difficulty: 'Easy',
    question: 'Nebius AI Cloud is mainly the:',
    options: ['Infrastructure and orchestration layer', 'Quiz-only product', 'Social platform', 'Browser extension'],
    answer: 'Infrastructure and orchestration layer',
    explanation: 'AI Cloud focuses on compute, storage, and platform services.',
  },
  {
    category: 'Nebius Platform',
    difficulty: 'Easy',
    question: 'Token Factory is mainly the:',
    options: ['Model serving and post-training layer', 'Raw hardware procurement only', 'Spreadsheet layer', 'Legacy email relay'],
    answer: 'Model serving and post-training layer',
    explanation: 'Token Factory handles inference and model lifecycle operations.',
  },
  {
    category: 'Nebius Platform',
    difficulty: 'Medium',
    question: 'Which shortcut is accurate?',
    options: ['AI Cloud = infra; Token Factory = model platform', 'Both are only storage', 'Both are only notebooks', 'They are unrelated'],
    answer: 'AI Cloud = infra; Token Factory = model platform',
    explanation: 'This is the cleanest practical distinction.',
  },
  {
    category: 'Nebius Platform',
    difficulty: 'Easy',
    question: 'Managed PostgreSQL + pgvector is useful for:',
    options: ['RAG retrieval systems', 'GPU fan telemetry only', 'Package signing only', 'Kernel boot menus'],
    answer: 'RAG retrieval systems',
    explanation: 'pgvector enables vector similarity search for RAG pipelines.',
  },
  {
    category: 'Nebius Platform',
    difficulty: 'Medium',
    question: 'Nebius RAG tutorials connect:',
    options: ['JupyterLab + pgvector + LLM endpoint', 'Only DNS and CDN', 'Only CLI aliases', 'Only image editors'],
    answer: 'JupyterLab + pgvector + LLM endpoint',
    explanation: 'That combination demonstrates practical retrieval + generation.',
  },
  {
    category: 'Nebius Platform',
    difficulty: 'Medium',
    question: 'Managed Kubernetes positioning includes support for:',
    options: ['GPU and InfiniBand-backed orchestration', 'Only static blog hosting', 'Only account billing', 'Only phone notifications'],
    answer: 'GPU and InfiniBand-backed orchestration',
    explanation: 'Nebius emphasizes AI/HPC-ready cluster orchestration.',
  },
  {
    category: 'Nebius Platform',
    difficulty: 'Medium',
    question: 'A Token Factory capability is:',
    options: ['Real-time inference endpoints', 'Kernel patch manager', 'HTML minifier', 'Router BIOS updater'],
    answer: 'Real-time inference endpoints',
    explanation: 'Token Factory exposes online and batch inference surfaces.',
  },
  {
    category: 'Nebius Platform',
    difficulty: 'Hard',
    question: 'Dedicated endpoints are mainly about:',
    options: ['Predictable isolated serving capacity', 'Code formatting rules', 'Image watermarking', 'File system journaling'],
    answer: 'Predictable isolated serving capacity',
    explanation: 'Dedicated capacity supports stricter enterprise runtime behavior.',
  },
  {
    category: 'Nebius in 2026',
    difficulty: 'Easy',
    question: 'Aether 3.5 is most associated with:',
    options: ['Reducing friction in AI workflows', 'Removing serverless', 'Banning observability', 'Ending GPU clusters'],
    answer: 'Reducing friction in AI workflows',
    explanation: 'Release messaging centered on smoother, faster deployment paths.',
  },
  {
    category: 'Nebius in 2026',
    difficulty: 'Medium',
    question: 'A key Aether 3.5 highlight was:',
    options: ['Serverless AI launch emphasis', 'Eliminating endpoints', 'Removing Kubernetes', 'Only adding themes'],
    answer: 'Serverless AI launch emphasis',
    explanation: 'Serverless AI became central in the platform narrative.',
  },
  {
    category: 'Nebius in 2026',
    difficulty: 'Hard',
    question: 'Nebius and PyTorch highlighted:',
    options: ['Faster DeepSeek-V3 pre-training on Blackwell', 'Faster markdown rendering', 'Faster email transport', 'Faster ad auctions'],
    answer: 'Faster DeepSeek-V3 pre-training on Blackwell',
    explanation: 'This showcased training-performance engineering depth.',
  },
  {
    category: 'Nebius in 2026',
    difficulty: 'Medium',
    question: 'Run:ai fractional GPU messaging emphasized:',
    options: ['Utilization gains with stable latency/autoscaling', 'No autoscaling ever', 'Only CPU serving', 'No mixed workloads'],
    answer: 'Utilization gains with stable latency/autoscaling',
    explanation: 'Fractional allocation targets efficiency without heavy regressions.',
  },
  {
    category: 'Nebius in 2026',
    difficulty: 'Medium',
    question: 'Tavily adds value by enabling:',
    options: ['Agentic real-time web search', 'Hypervisor snapshots', 'SQL index hints', 'Kernel cgroup rewrites'],
    answer: 'Agentic real-time web search',
    explanation: 'It supports agent retrieval of fresh external context.',
  },
  {
    category: 'Nebius in 2026',
    difficulty: 'Medium',
    question: 'Tendem by Toloka adds:',
    options: ['Programmatic human-in-the-loop validation', 'GPU overclock defaults', 'Markdown pagination', 'SSH key escrow'],
    answer: 'Programmatic human-in-the-loop validation',
    explanation: 'Tendem helps escalate uncertain agent actions to humans.',
  },
  {
    category: 'Nebius in 2026',
    difficulty: 'Hard',
    question: 'DataRobot validated stack maps to:',
    options: ['Nebius infra + Token Factory serving + DataRobot governance', 'Single-device toy app', 'Only billing workflows', 'Only static docs'],
    answer: 'Nebius infra + Token Factory serving + DataRobot governance',
    explanation: 'The stack spans infra, serving, and enterprise agent controls.',
  },
  {
    category: 'Nebius in 2026',
    difficulty: 'Hard',
    question: 'Aible + TD SYNNEX pattern is:',
    options: ['Air-gapped local validation, then scaled inference deployment', 'All work only on personal laptops', 'No governance required', 'No cloud transfer ever'],
    answer: 'Air-gapped local validation, then scaled inference deployment',
    explanation: 'Regulated workflows may validate locally before cloud scaling.',
  },
  {
    category: 'Nebius in 2026',
    difficulty: 'Medium',
    question: 'Nebius trust messaging includes:',
    options: ['SOC 2 Type II and ISO 27001 emphasis', 'No compliance commitments', 'Only hobby use terms', 'Only ad network metrics'],
    answer: 'SOC 2 Type II and ISO 27001 emphasis',
    explanation: 'Compliance positioning supports regulated enterprise adoption.',
  },
  {
    category: 'Nebius in 2026',
    difficulty: 'Hard',
    question: 'TTFT and latency percentiles matter because:',
    options: ['They reflect serving quality and user experience', 'They are legal entities', 'They replace architecture design', 'They are package names'],
    answer: 'They reflect serving quality and user experience',
    explanation: 'These metrics are core to production inference observability.',
  },
  {
    category: 'Nebius in 2026',
    difficulty: 'Medium',
    question: 'A strong memorization loop is:',
    options: ['Define term, compare nearby term, map to Nebius layer/role', 'Random trivia only', 'Acronyms only', 'One topic yearly'],
    answer: 'Define term, compare nearby term, map to Nebius layer/role',
    explanation: 'This creates practical fluency, not just recognition.',
  },
];

const moduleNames = [...new Set(studyTerms.map((item) => item.module))];

const state = {
  studyIndex: 0,
  quizIndex: -1,
  quizScore: 0,
  answered: 0,
  selectedOption: null,
  quizOrder: [],
};

const el = {
  fontSelect: document.getElementById('fontSelect'),
  textSize: document.getElementById('textSize'),
  lineSpacing: document.getElementById('lineSpacing'),
  letterSpacing: document.getElementById('letterSpacing'),
  speechRate: document.getElementById('speechRate'),
  autoRead: document.getElementById('autoRead'),
  stopSpeech: document.getElementById('stopSpeech'),

  modulePath: document.getElementById('modulePath'),
  termLayer: document.getElementById('termLayer'),
  termTitle: document.getElementById('termTitle'),
  termChunked: document.getElementById('termChunked'),
  termPronunciation: document.getElementById('termPronunciation'),
  termDefinition: document.getElementById('termDefinition'),
  termExample: document.getElementById('termExample'),
  prevTerm: document.getElementById('prevTerm'),
  nextTerm: document.getElementById('nextTerm'),
  readCard: document.getElementById('readCard'),
  sayTerm: document.getElementById('sayTerm'),

  startQuiz: document.getElementById('startQuiz'),
  readQuestion: document.getElementById('readQuestion'),
  quizMeta: document.getElementById('quizMeta'),
  quizQuestion: document.getElementById('quizQuestion'),
  quizForm: document.getElementById('quizForm'),
  submitAnswer: document.getElementById('submitAnswer'),
  nextQuestion: document.getElementById('nextQuestion'),
  quizFeedback: document.getElementById('quizFeedback'),
  quizExplanation: document.getElementById('quizExplanation'),

  studyProgressText: document.getElementById('studyProgressText'),
  studyProgressBar: document.getElementById('studyProgressBar'),
  quizProgressText: document.getElementById('quizProgressText'),
  quizProgressBar: document.getElementById('quizProgressBar'),

  downloadCsv: document.getElementById('downloadCsv'),
  downloadTsv: document.getElementById('downloadTsv'),
};

const tabs = Array.from(document.querySelectorAll('.tab'));
const panels = {
  study: document.getElementById('studyTab'),
  quiz: document.getElementById('quizTab'),
  progress: document.getElementById('progressTab'),
};
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = Number(el.speechRate.value);
  u.pitch = 1;
  u.lang = 'en-US';
  window.speechSynthesis.speak(u);
}

function updateReadability() {
  document.documentElement.style.setProperty('--text-size', `${el.textSize.value}px`);
  document.documentElement.style.setProperty('--line-spacing', String(el.lineSpacing.value));
  document.documentElement.style.setProperty('--letter-spacing', `${el.letterSpacing.value}em`);

  document.body.classList.remove('font-lexend', 'font-atkinson', 'font-opendyslexic');
  document.body.classList.add(`font-${el.fontSelect.value}`);
}

function createModulePath() {
  el.modulePath.innerHTML = '';
  moduleNames.forEach((module) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = module;
    button.addEventListener('click', () => {
      const i = studyTerms.findIndex((term) => term.module === module);
      if (i >= 0) {
        state.studyIndex = i;
        renderStudyCard();
      }
    });
    li.appendChild(button);
    el.modulePath.appendChild(li);
  });
}

function highlightModule() {
  const activeModule = studyTerms[state.studyIndex].module;
  Array.from(el.modulePath.querySelectorAll('button')).forEach((btn) => {
    btn.classList.toggle('active', btn.textContent === activeModule);
  });
}

function renderStudyCard() {
  const card = studyTerms[state.studyIndex];
  el.termLayer.textContent = `${card.module} • ${state.studyIndex + 1}/${studyTerms.length}`;
  el.termTitle.textContent = card.term;
  el.termChunked.textContent = `Chunked reading: ${card.chunked}`;
  el.termPronunciation.textContent = `Pronunciation guide: ${card.pronunciation}`;
  el.termDefinition.textContent = card.definition;
  el.termExample.textContent = `Example: ${card.example}`;
  highlightModule();
  renderProgress();

  if (el.autoRead.checked) {
    speak(`${card.term}. ${card.definition} Example: ${card.example}`);
  }
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuiz() {
  state.quizOrder = shuffle(quizQuestions.map((_, i) => i));
  state.quizIndex = 0;
  state.quizScore = 0;
  state.answered = 0;
  state.selectedOption = null;
  renderQuestion();
}

function renderQuestion() {
  if (state.quizIndex < 0) {
    el.quizMeta.textContent = 'Press Start to begin.';
    return;
  }

  if (state.quizIndex >= state.quizOrder.length) {
    el.quizMeta.textContent = `Quiz complete • ${state.quizScore}/${quizQuestions.length}`;
    el.quizQuestion.textContent = 'Great job. You completed all 47 questions.';
    el.quizForm.innerHTML = '';
    el.quizFeedback.textContent = 'Restart to reinforce weak categories.';
    el.quizFeedback.className = 'feedback good';
    el.quizExplanation.textContent = 'Tip: focus on comparison questions for deeper mastery.';
    renderProgress();
    return;
  }

  const q = quizQuestions[state.quizOrder[state.quizIndex]];
  state.selectedOption = null;
  el.quizMeta.textContent = `${q.category} • ${q.difficulty} • ${state.quizIndex + 1}/${quizQuestions.length}`;
  el.quizQuestion.textContent = q.question;
  el.quizForm.innerHTML = '';

  q.options.forEach((opt, idx) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'quiz-option';
    input.value = opt;
    input.id = `opt-${state.quizIndex}-${idx}`;
    input.addEventListener('change', () => {
      state.selectedOption = opt;
      Array.from(el.quizForm.querySelectorAll('label')).forEach((node) => {
        const picked = node.querySelector('input').checked;
        node.classList.toggle('selected', picked);
      });
    });

    const span = document.createElement('span');
    span.textContent = opt;
    label.append(input, span);
    el.quizForm.appendChild(label);
  });

  el.quizFeedback.textContent = '';
  el.quizFeedback.className = 'feedback';
  el.quizExplanation.textContent = '';

  if (el.autoRead.checked) {
    speak(`${q.question}. Option one: ${q.options[0]}. Option two: ${q.options[1]}. Option three: ${q.options[2]}. Option four: ${q.options[3]}.`);
  }

  renderProgress();
}

function submitAnswer() {
  if (state.quizIndex < 0 || state.quizIndex >= state.quizOrder.length) return;
  if (!state.selectedOption) {
    el.quizFeedback.textContent = 'Choose an answer first.';
    el.quizFeedback.className = 'feedback bad';
    return;
  }

  const q = quizQuestions[state.quizOrder[state.quizIndex]];
  const correct = state.selectedOption === q.answer;
  if (correct) state.quizScore += 1;
  state.answered += 1;

  el.quizFeedback.textContent = correct ? 'Correct. Nice work.' : `Incorrect. Correct answer: ${q.answer}`;
  el.quizFeedback.className = `feedback ${correct ? 'good' : 'bad'}`;
  el.quizExplanation.textContent = q.explanation;

  if (el.autoRead.checked) {
    speak(`${el.quizFeedback.textContent} ${q.explanation}`);
  }

  renderProgress();
}

function nextQuestion() {
  if (state.quizIndex < 0) return;
  state.quizIndex += 1;
  renderQuestion();
}

function renderProgress() {
  const studyPct = Math.round(((state.studyIndex + 1) / studyTerms.length) * 100);
  el.studyProgressText.textContent = `Study cards: ${state.studyIndex + 1}/${studyTerms.length} (${studyPct}%).`;
  el.studyProgressBar.style.width = `${studyPct}%`;

  const quizPct = Math.round((state.answered / quizQuestions.length) * 100);
  el.quizProgressText.textContent = `Quiz answered: ${state.answered}/${quizQuestions.length} • Score: ${state.quizScore}`;
  el.quizProgressBar.style.width = `${quizPct}%`;
}

function setTab(name) {
  tabs.forEach((tab) => {
    const active = tab.dataset.tab === name;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  Object.entries(panels).forEach(([key, panel]) => {
    panel.classList.toggle('active', key === name);
  });
}

function toDelimited(delimiter) {
  const rows = [['category', 'difficulty', 'question', 'answer', 'explanation']];
  quizQuestions.forEach((q) => rows.push([q.category, q.difficulty, q.question, q.answer, q.explanation]));

  return rows
    .map((row) =>
      row
        .map((cell) => {
          const escaped = String(cell).replaceAll('"', '""');
          return `"${escaped}"`;
        })
        .join(delimiter),
    )
    .join('\n');
}

function download(filename, text) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function wireEvents() {
  [el.fontSelect, el.textSize, el.lineSpacing, el.letterSpacing].forEach((node) => {
    node.addEventListener('input', updateReadability);
  });

  el.prevTerm.addEventListener('click', () => {
    state.studyIndex = Math.max(0, state.studyIndex - 1);
    renderStudyCard();
  });

  el.nextTerm.addEventListener('click', () => {
    state.studyIndex = Math.min(studyTerms.length - 1, state.studyIndex + 1);
    renderStudyCard();
  });

  el.readCard.addEventListener('click', () => {
    const c = studyTerms[state.studyIndex];
    speak(`${c.term}. ${c.definition}. ${c.example}`);
  });

  el.sayTerm.addEventListener('click', () => {
    const c = studyTerms[state.studyIndex];
    speak(`${c.term}. Repeat after me. ${c.term}. Chunked as ${c.chunked}.`);
  });

  el.stopSpeech.addEventListener('click', () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  });

  el.startQuiz.addEventListener('click', startQuiz);
  el.submitAnswer.addEventListener('click', submitAnswer);
  el.nextQuestion.addEventListener('click', nextQuestion);

  el.readQuestion.addEventListener('click', () => {
    if (state.quizIndex < 0 || state.quizIndex >= state.quizOrder.length) return;
    const q = quizQuestions[state.quizOrder[state.quizIndex]];
    speak(`${q.question}. ${q.options.join('. ')}`);
  });

  el.downloadCsv.addEventListener('click', () => download('xodex_quiz_bank.csv', toDelimited(',')));
  el.downloadTsv.addEventListener('click', () => download('xodex_quiz_bank.tsv', toDelimited('\t')));

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => setTab(tab.dataset.tab));
  });
}

function init() {
  createModulePath();
  wireEvents();
  updateReadability();
  renderStudyCard();
  renderProgress();
}

init();
