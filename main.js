// Storage Keys
const STORAGE_KEYS = {
  PROVIDERS: 'apiary_providers_v1',
  CATALOG: 'apiary_catalog_v1',
  DISCOVERED_FREE: 'apiary_discovered_free_v1',
  DISMISSED_SUGGESTIONS: 'apiary_dismissed_v1',
  SELECTED_KEY: 'apiary_selected_entry_v1',
  HIVE_SELECTED: 'apiary_hive_selected_v1',
  FRESH_CONTEXT: 'apiary_fresh_context_v1',
  MEMORIES: 'apiary_memories_v1',
  SYSTEM_PROMPT: 'coarena_system_prompt',
  CHATS: 'coarena_gemini_chats',
  LEGACY_PROVIDERS_V2: 'multiapi_providers_v2',
  LEGACY_PROVIDERS_V1: 'multiapi_providers_v1',
  LEGACY_CATALOG_V2: 'multiapi_catalog_v2',
  LEGACY_KEY: 'coarena_api_key',
  LEGACY_URL: 'coarena_base_url',
};

// Verified Active Starter Presets
const PROVIDER_PRESETS = {
  coarena: {
    id: 'coarena',
    name: 'Coarena',
    defaultUrl: 'https://coarena.ai/api/v1',
    placeholder: 'coa_...',
    starterModels: [
      { id: 'ergo-1-0', label: 'Ergo 1.0', cost: 0, priceLabel: 'Free', power: 74, enabled: true },
      { id: 'gemini-3-8-flash', label: 'Gemini 3.8 Flash', cost: 0, priceLabel: 'Free', power: 78, enabled: true },
      { id: 'gpt-6-luna', label: 'GPT-6 Luna', cost: 0, priceLabel: 'Free', power: 79, enabled: true },
      { id: 'deepseek-v4-1-flash-1017', label: 'DeepSeek V4.1 Flash', cost: 0, priceLabel: 'Free', power: 83, enabled: true },
    ],
  },
  nvidia: {
    id: 'nvidia',
    name: 'NVIDIA NIM',
    defaultUrl: 'https://integrate.api.nvidia.com/v1',
    placeholder: 'nvapi-...',
    starterModels: [
      { id: 'nvidia/nemotron-3.5-bolt-e4b', label: 'Nemotron 3.5 Bolt E4B', cost: 0, priceLabel: 'Free', power: 72, enabled: true },
      { id: 'nvidia/nemotron-3.5-lightning-30b-a3b', label: 'Nemotron 3.5 Lightning 30B', cost: 0, priceLabel: 'Free', power: 81, enabled: true },
      { id: 'nvidia/nemotron-3.5-super-vl-120b-a12b', label: 'Nemotron 3.5 Super VL 120B', cost: 0, priceLabel: 'Free', power: 90, enabled: true },
      { id: 'nvidia/nemotron-3-ultra-550b-a55b', label: 'Nemotron 3 Ultra 550B', cost: 0, priceLabel: 'Free', power: 94, enabled: true },
      { id: 'stepfun-ai/step-5-preview', label: 'Step 5 Preview', cost: 0, priceLabel: 'Free', power: 85, enabled: true },
    ],
  },
  cloudflare: {
    id: 'cloudflare',
    name: 'Cloudflare',
    defaultUrl: 'https://api.cloudflare.com/client/v4/accounts/{accountId}/ai/v1',
    requiresAccountId: true,
    placeholder: 'Cloudflare Workers AI API Token...',
    starterModels: [
      { id: '@cf/meta/llama-4-scout-17b-16e-instruct', label: 'Llama 4 Scout 17B', cost: 0, priceLabel: 'Free (10K Neurons)', power: 86, enabled: true },
      { id: '@cf/meta/llama-3.3-70b-instruct-fp8-fast', label: 'Llama 3.3 70B Fast', cost: 0, priceLabel: 'Free (10K Neurons)', power: 85, enabled: true },
      { id: '@cf/qwen/qwq-32b', label: 'QwQ 32B Reasoning', cost: 0, priceLabel: 'Free (10K Neurons)', power: 84, enabled: true },
      { id: '@cf/google/gemma-3-12b-it', label: 'Gemma 3 12B IT', cost: 0, priceLabel: 'Free (10K Neurons)', power: 78, enabled: true },
      { id: '@cf/black-forest-labs/flux-1-schnell', label: 'FLUX.1 Schnell (Cloudflare)', cost: 0, priceLabel: 'Free (10K Neurons)', power: 86, enabled: false },
    ],
  },
  openrouter: {
    id: 'openrouter',
    name: 'OpenRouter',
    defaultUrl: 'https://openrouter.ai/api/v1',
    placeholder: 'sk-or-v1-...',
    starterModels: [
      { id: 'openrouter/free', label: 'OpenRouter Free Router', cost: 0, priceLabel: 'Free', power: 84, enabled: true },
      { id: 'google/gemma-4-26b-a4b-it:free', label: 'Gemma 4 26B A4B (:free)', cost: 0, priceLabel: 'Free', power: 79, enabled: false },
    ],
  },
  bazaarlink: {
    id: 'bazaarlink',
    name: 'BazaarLink',
    defaultUrl: 'https://api.bazaarlink.ai/v1',
    placeholder: 'sk-bl-...',
    starterModels: [
      { id: 'auto:free', label: 'BazaarLink Free Router (auto:free)', cost: 0, priceLabel: 'Free (20 RPM)', power: 84, enabled: true },
      { id: 'deepseek/deepseek-v4.1-flash', label: 'DeepSeek V4.1 Flash', cost: 0, priceLabel: 'Free', power: 83, enabled: true },
      { id: 'nvidia/nemotron-3.5-lightning-30b-a3b', label: 'Nemotron 3.5 Lightning 30B', cost: 0, priceLabel: 'Free', power: 81, enabled: true },
      { id: 'qwen/qwen3.7-flash', label: 'Qwen 3.7 Flash', cost: 0, priceLabel: 'Free', power: 79, enabled: true },
    ],
  },
  gemini: {
    id: 'gemini',
    name: 'Google Gemini',
    defaultUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
    placeholder: 'AIzaSy...',
    starterModels: [
      { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite', cost: 0, priceLabel: 'Free', power: 71, enabled: true },
      { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash', cost: 0, priceLabel: 'Free', power: 78, enabled: true },
    ],
  },
  groq: {
    id: 'groq',
    name: 'Groq',
    defaultUrl: 'https://api.groq.com/openai/v1',
    placeholder: 'gsk_...',
    starterModels: [
      { id: 'openai/gpt-oss-20b', label: 'GPT-OSS 20B (Groq)', cost: 0, priceLabel: 'Free', power: 76, enabled: true },
      { id: 'openai/gpt-oss-120b', label: 'GPT-OSS 120B (Groq)', cost: 0, priceLabel: 'Free', power: 88, enabled: true },
    ],
  },
  mistral: {
    id: 'mistral',
    name: 'Mistral',
    defaultUrl: 'https://api.mistral.ai/v1',
    placeholder: 'Mistral API key...',
    starterModels: [
      { id: 'mistral-small-latest', label: 'Mistral Small', cost: 0, priceLabel: 'Free', power: 75, enabled: true },
    ],
  },
  cerebras: {
    id: 'cerebras',
    name: 'Cerebras',
    defaultUrl: 'https://api.cerebras.ai/v1',
    placeholder: 'csk-...',
    starterModels: [
      { id: 'llama3.1-8b', label: 'Llama 3.1 8B (Cerebras)', cost: 0, priceLabel: 'Free', power: 73, enabled: true },
      { id: 'llama-3.3-70b', label: 'Llama 3.3 70B (Cerebras)', cost: 0, priceLabel: 'Free', power: 85, enabled: true },
      { id: 'qwen-3-32b', label: 'Qwen 3 32B (Cerebras)', cost: 0, priceLabel: 'Free', power: 84, enabled: true },
    ],
  },
  sambanova: {
    id: 'sambanova',
    name: 'SambaNova',
    defaultUrl: 'https://api.sambanova.ai/v1',
    placeholder: 'SambaNova API key...',
    starterModels: [
      { id: 'Meta-Llama-3.3-70B-Instruct', label: 'Llama 3.3 70B (SambaNova)', cost: 0, priceLabel: 'Free', power: 85, enabled: true },
      { id: 'DeepSeek-R1-Distill-Llama-70B', label: 'DeepSeek R1 Distill 70B', cost: 0, priceLabel: 'Free', power: 86, enabled: true },
    ],
  },
  together: {
    id: 'together',
    name: 'Together AI',
    defaultUrl: 'https://api.together.xyz/v1',
    placeholder: 'tgp_v1_...',
    starterModels: [
      { id: 'meta-llama/Llama-3.3-70B-Instruct-Turbo-Free', label: 'Llama 3.3 70B Turbo Free', cost: 0, priceLabel: 'Free', power: 85, enabled: true },
      { id: 'deepseek-ai/DeepSeek-R1-Distill-Llama-70B-free', label: 'DeepSeek R1 70B Free', cost: 0, priceLabel: 'Free', power: 86, enabled: true },
      { id: 'black-forest-labs/FLUX.1-schnell-Free', label: 'FLUX.1 Schnell Free (Together)', cost: 0, priceLabel: 'Free', power: 86, enabled: false },
    ],
  },
  fireworks: {
    id: 'fireworks',
    name: 'Fireworks AI',
    defaultUrl: 'https://api.fireworks.ai/inference/v1',
    placeholder: 'fw_...',
    starterModels: [
      { id: 'accounts/fireworks/models/llama-v3p3-70b-instruct', label: 'Llama 3.3 70B (Fireworks)', cost: 0.9, priceLabel: '~$0.90/1M', power: 85, enabled: true },
    ],
  },
  pollinations: {
    id: 'pollinations',
    name: 'Pollinations (Free)',
    defaultUrl: 'https://image.pollinations.ai',
    noKeyRequired: true,
    placeholder: 'No API key required — works out of the box!',
    starterModels: [
      { id: 'pollinations/flux', label: 'FLUX (Pollinations Free)', cost: 0, priceLabel: 'Free (No Key)', power: 86, enabled: false },
      { id: 'pollinations/flux-realism', label: 'FLUX Realism (Pollinations)', cost: 0, priceLabel: 'Free (No Key)', power: 87, enabled: false },
      { id: 'pollinations/turbo', label: 'SDXL Turbo (Pollinations)', cost: 0, priceLabel: 'Free (No Key)', power: 80, enabled: false },
    ],
  },
  huggingface: {
    id: 'huggingface',
    name: 'Hugging Face',
    defaultUrl: 'https://router.huggingface.co/v1',
    placeholder: 'hf_...',
    starterModels: [
      { id: 'black-forest-labs/FLUX.1-schnell', label: 'FLUX.1 Schnell (HF Free)', cost: 0, priceLabel: 'Free', power: 86, enabled: false },
      { id: 'stabilityai/stable-diffusion-xl-base-1.0', label: 'SDXL Base 1.0 (HF Free)', cost: 0, priceLabel: 'Free', power: 82, enabled: false },
      { id: 'facebook/musicgen-small', label: 'MusicGen Small (HF Audio)', cost: 0, priceLabel: 'Free Audio', power: 82, enabled: false },
      { id: 'facebook/musicgen-stereo-small', label: 'MusicGen Stereo Small (HF)', cost: 0, priceLabel: 'Free Audio', power: 84, enabled: false },
    ],
  },
  puter: {
    id: 'puter',
    name: 'Puter.js (Free)',
    defaultUrl: 'https://puter.local/v1',
    noKeyRequired: true,
    placeholder: 'No API key required — uses free Puter browser login',
    starterModels: [
      { id: 'gpt-6-luna', label: 'GPT-6 Luna (Puter)', cost: 0, priceLabel: 'Free (Puter)', power: 88, enabled: true },
      { id: 'claude-sonnet-4-6', label: 'Claude Sonnet 4.6 (Puter)', cost: 0, priceLabel: 'Free (Puter)', power: 90, enabled: true },
      { id: 'x-ai/grok-4.7', label: 'Grok 4.7 (Puter)', cost: 0, priceLabel: 'Free (Puter)', power: 89, enabled: true },
      { id: 'openrouter:google/gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash Lite (Puter)', cost: 0, priceLabel: 'Free (Puter)', power: 82, enabled: false },
      { id: 'puter-img/flux', label: 'FLUX Image (Puter Free)', cost: 0, priceLabel: 'Free Image', power: 87, enabled: false },
      { id: 'puter-img/gpt-image-1.5', label: 'GPT Image 1.5 (Puter)', cost: 0, priceLabel: 'Free Image', power: 90, enabled: false },
      { id: 'puter-img/gemini-3-pro-image', label: 'Nano Banana / Gemini 3 Pro Image', cost: 0, priceLabel: 'Free Image', power: 91, enabled: false },
    ],
  },
  chutes: {
    id: 'chutes',
    name: 'Chutes',
    defaultUrl: 'https://llm.chutes.ai/v1',
    placeholder: 'cpk_... (Fingerprint login at chutes.ai)',
    starterModels: [
      { id: 'deepseek-ai/DeepSeek-V4-Flash-0731-TEE', label: 'DeepSeek V4 Flash TEE (Chutes)', cost: 0.1, priceLabel: 'Pay-as-you-go', power: 86, enabled: false },
      { id: 'Qwen/Qwen3-235B-A22B', label: 'Qwen 3 235B (Chutes)', cost: 0.2, priceLabel: 'Pay-as-you-go', power: 89, enabled: false },
    ],
  },
  arliai: {
    id: 'arliai',
    name: 'ArliAI',
    defaultUrl: 'https://api.arliai.com/v1',
    placeholder: 'ArliAI API key...',
    starterModels: [
      { id: 'QwQ-32B-ArliAI-RpR-v1', label: 'QwQ 32B RpR v1 (ArliAI)', cost: 0, priceLabel: 'ArliAI Plan', power: 84, enabled: false },
      { id: 'Deepseek-V4.1-Flash-1017', label: 'DeepSeek V4.1 Flash (ArliAI)', cost: 0, priceLabel: 'ArliAI Plan', power: 85, enabled: false },
    ],
  },
  custom: {
    id: 'custom',
    name: 'Custom',
    defaultUrl: 'http://localhost:11434/v1',
    placeholder: 'Optional key (e.g. ollama)',
    starterModels: [],
  },
};

const KNOWN_PRICING_MAP = [
  { match: ':free', cost: 0, tier: 'Free' },
  { match: 'openrouter/free', cost: 0, tier: 'Free' },
  { match: 'auto:free', cost: 0, tier: 'Free' },
  { match: 'ergo-1-0', cost: 0, tier: 'Free' },
  { match: 'gpt-6-luna', cost: 0, tier: 'Free' },
  { match: 'gemini-3-8-flash', cost: 0, tier: 'Free' },
  { match: 'deepseek-v4-1-flash', cost: 0, tier: 'Free' },
  { match: 'nano', cost: 0.25, tier: '$0.25/1M' },
  { match: 'flash-lite', cost: 0.4, tier: '$0.40/1M' },
  { match: 'mini', cost: 0.6, tier: '$0.60/1M' },
  { match: 'deepseek', cost: 1.1, tier: '$1.10/1M' },
  { match: 'haiku', cost: 1.5, tier: '$1.50/1M' },
  { match: 'glm', cost: 1.5, tier: '$1.50/1M' },
  { match: 'kimi', cost: 1.8, tier: '$1.80/1M' },
  { match: 'grok', cost: 3.0, tier: '$3.00/1M' },
  { match: 'hydrogen', cost: 3.0, tier: '$3.00/1M' },
  { match: 'sonnet', cost: 6.0, tier: '$6.00/1M' },
  { match: 'neon', cost: 6.0, tier: '$6.00/1M' },
  { match: 'carbon', cost: 8.0, tier: '$8.00/1M' },
  { match: 'opus', cost: 15.0, tier: '$15.00/1M' },
  { match: 'fable', cost: 16.0, tier: '$16.00/1M' },
  { match: 'astra', cost: 16.0, tier: '$16.00/1M' },
];

// Modality Detection Rules
const MODALITY_RULES = [
  {
    type: 'music',
    icon: '🎼',
    badge: 'Music Gen',
    isChat: false,
    keywords: ['lyria', 'music', 'suno', 'udio', 'audiogen', 'riffusion'],
    warning:
      'is a Music Generation model, not a conversational chat LLM. Sending plain greetings will return song lyrics or timestamped audio cues.',
  },
  {
    type: 'image',
    icon: '🎨',
    badge: 'Image / Vision',
    isChat: false,
    keywords: ['puter-img', 'flux', 'stable-diffusion', 'sdxl', 'imagen', 'dall-e', 'midjourney', 'cosmos-predict', 'diffusion', 'lucid', 'phoenix', 'dreamshaper'],
    warning:
      'is an Image / Visual Embedding model, not a text chat LLM. It may reject plain chat prompts or return empty text.',
  },
  {
    type: 'audio',
    icon: '🎙️',
    badge: 'Speech / Audio',
    isChat: false,
    keywords: ['whisper', 'tts', 'asr', 'transcribe', 'parakeet', 'canary', 'audio', 'melotts', 'aura', 'nova-2', 'nova-3'],
    warning:
      'is a Speech-to-Text / Audio model, not a general chat assistant.',
  },
  {
    type: 'translation',
    icon: '🌐',
    badge: 'Translator',
    isChat: false,
    keywords: ['translate', 'riva-translate', 'nllb', 'm2m100'],
    warning:
      'is a dedicated Machine Translation model rather than a general-purpose chat LLM.',
  },
  {
    type: 'code-fill',
    icon: '💻',
    badge: 'Code Infill',
    isChat: false,
    keywords: ['starcoder', 'codellama-7b-python', 'fim', 'autocomplete', 'codegemma-2b'],
    warning:
      'is a raw Code Autocomplete / Fill-in-the-Middle model, not an instruction-tuned chat assistant.',
  },
  {
    type: 'utility',
    icon: '⚙️',
    badge: 'Utility / Router',
    isChat: false,
    keywords: [
      'nvclip', 'embed',
      'bge-',
      'rerank',
      'reranker',
      'parse',
      'guard',
      'safety',
      'decider',
      'pose',
      'tabular',
      'calibration',
      'content-safety',
      'reward',
      'retriever',
      'distilbert',
      'resnet',
      'detr-',
      'smart-turn',
    ],
    warning:
      'is a specialized Routing, Embedding, or Safety Classifier endpoint—not a conversational chat LLM.',
  },
];

function detectModelModality(id) {
  const lower = id.toLowerCase();
  for (const rule of MODALITY_RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return {
        type: rule.type,
        icon: rule.icon,
        badge: rule.badge,
        isChat: rule.isChat,
        warning: rule.warning,
      };
    }
  }
  return {
    type: 'chat',
    icon: '🧠',
    badge: 'Chat LLM',
    isChat: true,
    warning: '',
  };
}

function loadProvidersState() {
  try {
    const saved =
      JSON.parse(localStorage.getItem(STORAGE_KEYS.PROVIDERS) || 'null') ||
      JSON.parse(localStorage.getItem(STORAGE_KEYS.LEGACY_PROVIDERS_V2) || 'null') ||
      JSON.parse(localStorage.getItem(STORAGE_KEYS.LEGACY_PROVIDERS_V1) || 'null');
    if (saved && typeof saved === 'object') {
      const merged = {};
      for (const [id, preset] of Object.entries(PROVIDER_PRESETS)) {
        merged[id] = {
          id,
          name: preset.name,
          apiKey: saved[id]?.apiKey || '',
          accountId: saved[id]?.accountId || '',
          baseUrl: saved[id]?.baseUrl || preset.defaultUrl,
        };
      }
      return merged;
    }
  } catch {
    // Fallback
  }

  const legacyKey = localStorage.getItem(STORAGE_KEYS.LEGACY_KEY) || '';
  const legacyUrl = localStorage.getItem(STORAGE_KEYS.LEGACY_URL) || PROVIDER_PRESETS.coarena.defaultUrl;

  const initial = {};
  for (const [id, preset] of Object.entries(PROVIDER_PRESETS)) {
    initial[id] = {
      id,
      name: preset.name,
      apiKey: id === 'coarena' ? legacyKey : '',
      accountId: '',
      baseUrl: id === 'coarena' ? legacyUrl : preset.defaultUrl,
    };
  }
  return initial;
}

function buildStarterCatalog() {
  const list = [];
  for (const [providerId, preset] of Object.entries(PROVIDER_PRESETS)) {
    preset.starterModels.forEach((m) => {
      list.push({
        providerId,
        id: m.id,
        label: m.label,
        cost: m.cost,
        priceLabel: m.priceLabel,
        power: m.power || estimateModelPower(m.id),
        enabled: m.enabled,
      });
    });
  }
  return list;
}

function loadCatalogState() {
  try {
    const parsed =
      JSON.parse(localStorage.getItem(STORAGE_KEYS.CATALOG) || 'null') ||
      JSON.parse(localStorage.getItem(STORAGE_KEYS.LEGACY_CATALOG_V2) || 'null');
    if (Array.isArray(parsed) && parsed.length > 0) {
      const existingKeys = new Set(parsed.map((m) => `${m.providerId}::${m.id}`));
      const migrated = parsed.map((m) => ({
        ...m,
        power: m.power || estimateModelPower(m.id),
      }));
      PROVIDER_PRESETS.bazaarlink?.starterModels.forEach((m) => {
        if (!existingKeys.has(`bazaarlink::${m.id}`)) {
          migrated.push({
            providerId: 'bazaarlink',
            id: m.id,
            label: m.label,
            cost: m.cost,
            priceLabel: m.priceLabel,
            power: m.power,
            enabled: m.enabled,
          });
        }
      });
      ['cerebras', 'sambanova', 'together', 'fireworks'].forEach((pid) => {
        PROVIDER_PRESETS[pid]?.starterModels.forEach((m) => {
          if (!existingKeys.has(`${pid}::${m.id}`)) {
            migrated.push({
              providerId: pid,
              id: m.id,
              label: m.label,
              cost: m.cost,
              priceLabel: m.priceLabel,
              power: m.power,
              enabled: m.enabled,
            });
          }
        });
      });
      ['puter-img', 'pollinations', 'huggingface', 'together', 'cloudflare'].forEach((pid) => {
        PROVIDER_PRESETS[pid]?.starterModels.forEach((m) => {
          if (!existingKeys.has(`${pid}::${m.id}`)) {
            migrated.push({
              providerId: pid,
              id: m.id,
              label: m.label,
              cost: m.cost,
              priceLabel: m.priceLabel,
              power: m.power,
              enabled: m.enabled,
            });
          }
        });
      });
      ['puter', 'chutes', 'arliai'].forEach((pid) => {
        PROVIDER_PRESETS[pid]?.starterModels.forEach((m) => {
          if (!existingKeys.has(`${pid}::${m.id}`)) {
            migrated.push({
              providerId: pid,
              id: m.id,
              label: m.label,
              cost: m.cost,
              priceLabel: m.priceLabel,
              power: m.power,
              enabled: m.enabled,
            });
          }
        });
      });
      PROVIDER_PRESETS.cloudflare.starterModels.forEach((m) => {
        if (!existingKeys.has(`cloudflare::${m.id}`)) {
          migrated.push({
            providerId: 'cloudflare',
            id: m.id,
            label: m.label,
            cost: m.cost,
            priceLabel: m.priceLabel,
            power: m.power,
            enabled: m.enabled,
          });
        }
      });
      return migrated;
    }
  } catch {
    // Fallback
  }
  return buildStarterCatalog();
}

function loadMemoriesState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMORIES) || '[]');
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Fallback
  }
  return [];
}

let providers = loadProvidersState();
let catalog = loadCatalogState();
let userMemories = loadMemoriesState();
let discoveredFreePool = JSON.parse(localStorage.getItem(STORAGE_KEYS.DISCOVERED_FREE) || '[]');
let dismissedSuggestions = new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.DISMISSED_SUGGESTIONS) || '[]'));
let chats = JSON.parse(localStorage.getItem(STORAGE_KEYS.CHATS) || '[]');
let activeChatId = null;
let editingProviderId = 'coarena';
let selectedEntryKey = localStorage.getItem(STORAGE_KEYS.SELECTED_KEY) || 'coarena::gemini-3-8-flash';
let hiveModeActive = false;
let hiveSelectedKeys = new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.HIVE_SELECTED) || '[]'));
let freshContextMode = localStorage.getItem(STORAGE_KEYS.FRESH_CONTEXT) === 'true';
let currentRecommendedUpgrade = null;
let abortController = null;

// DOM Elements
const sidebar = document.getElementById('sidebar');
const toggleSidebarBtn = document.getElementById('toggleSidebarBtn');
const newChatBtn = document.getElementById('newChatBtn');
const chatHistoryEl = document.getElementById('chatHistory');
const openSettingsBtn = document.getElementById('openSettingsBtn');
const hiveModeBtn = document.getElementById('hiveModeBtn');
const importDataBtn = document.getElementById('importDataBtn');
const importFileInput = document.getElementById('importFileInput');
const headerScanBtn = document.getElementById('headerScanBtn');
const headerScanLabel = document.getElementById('headerScanLabel');
const settingsScanAllBtn = document.getElementById('settingsScanAllBtn');
const headerKeyStatus = document.getElementById('headerKeyStatus');
let modelSearchQuery = '';
const activeProviderBadge = document.getElementById('activeProviderBadge');
const apiStatusDot = document.getElementById('apiStatusDot');

const chatContainer = document.getElementById('chatContainer');
const welcomeScreen = document.getElementById('welcomeScreen');
const welcomeFreeRadar = document.getElementById('welcomeFreeRadar');
const welcomeRadarCount = document.getElementById('welcomeRadarCount');
const welcomeRadarChips = document.getElementById('welcomeRadarChips');
const messagesList = document.getElementById('messagesList');
const promptInput = document.getElementById('promptInput');
const sendBtn = document.getElementById('sendBtn');
const sendIcon = document.getElementById('sendIcon');
const stopIcon = document.getElementById('stopIcon');

const modalityWarningBanner = document.getElementById('modalityWarningBanner');
const modalityWarningIcon = document.getElementById('modalityWarningIcon');
const modalityWarningText = document.getElementById('modalityWarningText');

const hiveSelectorBar = document.getElementById('hiveSelectorBar');
const hiveCountTag = document.getElementById('hiveCountTag');
const hiveModelPills = document.getElementById('hiveModelPills');

const upgradeBanner = document.getElementById('upgradeBanner');
const upgradeBannerText = document.getElementById('upgradeBannerText');
const upgradeAcceptBtn = document.getElementById('upgradeAcceptBtn');
const upgradeDismissBtn = document.getElementById('upgradeDismissBtn');

const modelPicker = document.getElementById('modelPicker');
const modelTrigger = document.getElementById('modelTrigger');
const modelMenu = document.getElementById('modelMenu');
const selectedModalityIcon = document.getElementById('selectedModalityIcon');
const selectedModelLabel = document.getElementById('selectedModelLabel');
const selectedProviderTag = document.getElementById('selectedProviderTag');
const freshContextBtn = document.getElementById('freshContextBtn');
const composerMemoryBtn = document.getElementById('composerMemoryBtn');
const regenerateBtn = document.getElementById('regenerateBtn');

const settingsModal = document.getElementById('settingsModal');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const providerTabsEl = document.getElementById('providerTabs');
const apiKeyLabel = document.getElementById('apiKeyLabel');
const apiKeyInput = document.getElementById('apiKeyInput');
const accountIdGroup = document.getElementById('accountIdGroup');
const accountIdInput = document.getElementById('accountIdInput');
const baseUrlInput = document.getElementById('baseUrlInput');
const fetchModelsBtn = document.getElementById('fetchModelsBtn');
const fetchStatus = document.getElementById('fetchStatus');
const settingsDiscoveryBox = document.getElementById('settingsDiscoveryBox');
const discoveryTitle = document.getElementById('discoveryTitle');
const discoveryList = document.getElementById('discoveryList');
const addAllDiscoveredBtn = document.getElementById('addAllDiscoveredBtn');
const checklistHeaderLabel = document.getElementById('checklistHeaderLabel');
const modelChecklistEl = document.getElementById('modelChecklist');
const selectChatOnlyBtn = document.getElementById('selectChatOnlyBtn');
const selectFreeOnlyBtn = document.getElementById('selectFreeOnlyBtn');
const selectAllModelsBtn = document.getElementById('selectAllModelsBtn');
const customModelIdInput = document.getElementById('customModelIdInput');
const customModelCostInput = document.getElementById('customModelCostInput');
const addCustomModelBtn = document.getElementById('addCustomModelBtn');
const exportFullBackupBtn = document.getElementById('exportFullBackupBtn');
const importBackupFromSettingsBtn = document.getElementById('importBackupFromSettingsBtn');
const systemPromptInput = document.getElementById('systemPromptInput');
const toggleKeyVisibility = document.getElementById('toggleKeyVisibility');
const saveSettingsBtn = document.getElementById('saveSettingsBtn');
const clearProviderKeyBtn = document.getElementById('clearProviderKeyBtn');

// Memory Modal Elements
const memoryCountSummary = document.getElementById('memoryCountSummary');
const openMemoryModalBtn = document.getElementById('openMemoryModalBtn');
const memoryModal = document.getElementById('memoryModal');
const closeMemoryModalBtn = document.getElementById('closeMemoryModalBtn');
const doneMemoryModalBtn = document.getElementById('doneMemoryModalBtn');
const memoryListEl = document.getElementById('memoryList');
const manualMemoryInput = document.getElementById('manualMemoryInput');
const addManualMemoryBtn = document.getElementById('addManualMemoryBtn');
const clearAllMemoriesBtn = document.getElementById('clearAllMemoriesBtn');

// Initialization
function init() {
  updateConnectedStatusUI();
  updateFreshContextUI();
  updateMemorySummaryUI();
  renderProviderTabs();
  loadProviderIntoForm(editingProviderId);
  renderModelDropdown();
  renderHiveModelPills();
  renderWelcomeFreeRadar();
  evaluateStrongerModelSuggestion();
  renderHistory();
  if (chats.length > 0) {
    loadChat(chats[0].id);
  } else {
    updateExportButtonVisibility();
  }
  scanAllConnectedProviders(true);
}

// ============================================================================
// FULL HIVE BACKUP, SINGLE-CHAT EXPORT & UNIVERSAL IMPORT (MIGRATION ENGINE)
// ============================================================================

function downloadFileBlob(contentStr, mimeType, filename) {
  const blob = new Blob([contentStr], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Export entire Apiary state (Providers, Keys, Account IDs, Catalog, Memories, Chats, Settings)
function exportFullHiveBackup() {
  syncCurrentFormToMemory();
  const dateStamp = new Date().toISOString().slice(0, 10);
  const backupPayload = {
    type: 'apiary_full_backup',
    version: 1,
    exportedAt: new Date().toISOString(),
    data: {
      providers,
      catalog,
      discoveredFreePool,
      userMemories,
      chats,
      systemPrompt: localStorage.getItem(STORAGE_KEYS.SYSTEM_PROMPT) || '',
      selectedEntryKey,
      hiveSelectedKeys: [...hiveSelectedKeys],
      freshContextMode,
    },
  };

  downloadFileBlob(
    JSON.stringify(backupPayload, null, 2),
    'application/json;charset=utf-8',
    `apiary-full-backup-${dateStamp}.json`
  );
}

function exportSingleChatJson(chatId) {
  const chat = chats.find((c) => c.id === chatId);
  if (!chat || chat.messages.length === 0) return;

  const safeFilename =
    chat.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'apiary-chat';

  const payload = {
    type: 'apiary_single_chat',
    version: 1,
    exportedAt: new Date().toISOString(),
    chat,
  };

  downloadFileBlob(
    JSON.stringify(payload, null, 2),
    'application/json;charset=utf-8',
    `${safeFilename}.json`
  );
}

function exportSingleChatMarkdown(chatId) {
  const chat = chats.find((c) => c.id === chatId);
  if (!chat || chat.messages.length === 0) return;

  const timestamp = new Date().toLocaleString();
  const lines = [
    `# ${chat.title}`,
    `*Exported from Apiary on ${timestamp} • ${chat.messages.length} turns*`,
    '',
    '---',
    '',
  ];

  chat.messages.forEach((msg) => {
    if (msg.role === 'user') {
      lines.push(`### Prompt (You)`);
      lines.push(msg.content);
      lines.push('');
    } else if (msg.role === 'hive') {
      lines.push(`### 🐝 Hive Mind Comparison`);
      msg.responses.forEach((r, idx) => {
        const keptTag = idx === (msg.keptIndex ?? 0) ? ' ★ *(Kept for Thread)*' : '';
        lines.push(`#### \`${r.model}\`${keptTag}`);
        lines.push(r.content);
        lines.push('');
      });
      lines.push('---');
      lines.push('');
    } else {
      const modelTag = msg.model || 'Assistant';
      const freshTag = msg.fresh ? ' *(Fresh Context)*' : '';
      lines.push(`### Response — \`${modelTag}\`${freshTag}`);
      lines.push(msg.content);
      lines.push('');
      lines.push('---');
      lines.push('');
    }
  });

  const mdContent = lines.join('\n');
  const safeFilename =
    chat.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'apiary-export';

  downloadFileBlob(mdContent, 'text/markdown;charset=utf-8', `${safeFilename}.md`);
}

exportFullBackupBtn.addEventListener('click', exportFullHiveBackup);
importDataBtn.addEventListener('click', () => importFileInput.click());
importBackupFromSettingsBtn.addEventListener('click', () => importFileInput.click());

// Parse an Apiary-exported Markdown (.md) file back into a chat object
function parseApiaryMarkdownToChat(mdText, filename = 'Imported Chat') {
  const lines = mdText.split(/\r?\n/);
  let title = filename.replace(/\.md$/i, '').replace(/[-_]+/g, ' ').trim() || 'Imported Chat';

  const headingMatch = lines.find((l) => l.startsWith('# '));
  if (headingMatch) {
    title = headingMatch.replace(/^#\s+/, '').trim();
  }

  const messages = [];
  let currentRole = null;
  let currentModel = '';
  let currentFresh = false;
  let buffer = [];

  const flushTurn = () => {
    if (!currentRole) return;
    // Strip trailing horizontal rule separator if present
    while (buffer.length > 0 && (buffer[buffer.length - 1].trim() === '' || buffer[buffer.length - 1].trim() === '---')) {
      buffer.pop();
    }
    const content = buffer.join('\n').trim();
    if (content) {
      if (currentRole === 'user') {
        messages.push({ role: 'user', content });
      } else {
        messages.push({
          role: 'assistant',
          content,
          model: currentModel || 'Imported',
          fresh: currentFresh,
          savedMemories: [],
        });
      }
    }
    currentRole = null;
    currentModel = '';
    currentFresh = false;
    buffer = [];
  };

  for (const line of lines) {
    if (line.startsWith('### Prompt (You)')) {
      flushTurn();
      currentRole = 'user';
      continue;
    }
    if (line.startsWith('### Response')) {
      flushTurn();
      currentRole = 'assistant';
      const codeMatch = line.match(/`([^`]+)`/);
      currentModel = codeMatch ? codeMatch[1] : 'Imported';
      currentFresh = line.includes('(Fresh Context)');
      continue;
    }
    if (currentRole) {
      buffer.push(line);
    }
  }
  flushTurn();

  if (messages.length === 0) return null;
  return {
    id: Date.now().toString() + Math.random().toString(36).slice(2, 5),
    title,
    messages,
  };
}

function refreshAllUIAfterImport() {
  updateConnectedStatusUI();
  updateFreshContextUI();
  updateMemorySummaryUI();
  renderProviderTabs();
  loadProviderIntoForm(editingProviderId);
  renderModelDropdown();
  renderHiveModelPills();
  renderWelcomeFreeRadar();
  evaluateStrongerModelSuggestion();
  renderHistory();
  if (chats.length > 0) {
    loadChat(chats[0].id);
  } else {
    updateExportButtonVisibility();
  }
}

importFileInput.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  importFileInput.value = '';
  if (!file) return;

  try {
    const rawText = await file.text();

    // Case 1: Markdown Chat Import (.md)
    if (file.name.toLowerCase().endsWith('.md')) {
      const importedChat = parseApiaryMarkdownToChat(rawText, file.name);
      if (!importedChat) {
        alert('Could not find Apiary chat turns (### Prompt / ### Response) in that Markdown file.');
        return;
      }
      chats.unshift(importedChat);
      activeChatId = importedChat.id;
      saveChats();
      loadChat(importedChat.id);
      alert(`Imported "${importedChat.title}" (${importedChat.messages.length} messages)!`);
      return;
    }

    // Case 2: JSON Import (Full Backup or Single Chat)
    const parsed = JSON.parse(rawText);

    // 2A: Single Chat JSON
    if (parsed?.type === 'apiary_single_chat' && parsed.chat && Array.isArray(parsed.chat.messages)) {
      const clonedChat = {
        ...parsed.chat,
        id: Date.now().toString() + Math.random().toString(36).slice(2, 5),
      };
      chats.unshift(clonedChat);
      activeChatId = clonedChat.id;
      saveChats();
      loadChat(clonedChat.id);
      alert(`Imported chat "${clonedChat.title}" (${clonedChat.messages.length} messages)!`);
      return;
    }

    // 2B: Full Apiary Hive Backup JSON
    const backupData = parsed?.type === 'apiary_full_backup' ? parsed.data : parsed;
    if (!backupData || (!backupData.providers && !backupData.chats && !backupData.userMemories)) {
      alert('Unrecognized JSON format. Please select an Apiary backup or chat export file.');
      return;
    }

    const hasExistingData =
      chats.length > 0 ||
      userMemories.length > 0 ||
      Object.values(providers).some((p) => p.id !== 'custom' && p.apiKey);

    let replaceAll = true;
    if (hasExistingData) {
      replaceAll = !confirm(
        'Click OK to MERGE this backup with your current chats, memories & keys (recommended).\n\nClick Cancel to REPLACE everything with the backup.'
      );
    }

    if (replaceAll) {
      if (backupData.providers) {
        for (const [id, preset] of Object.entries(PROVIDER_PRESETS)) {
          providers[id] = {
            id,
            name: preset.name,
            apiKey: backupData.providers[id]?.apiKey || '',
            accountId: backupData.providers[id]?.accountId || '',
            baseUrl: backupData.providers[id]?.baseUrl || preset.defaultUrl,
          };
        }
      }
      if (Array.isArray(backupData.catalog)) catalog = backupData.catalog;
      if (Array.isArray(backupData.discoveredFreePool)) discoveredFreePool = backupData.discoveredFreePool;
      if (Array.isArray(backupData.userMemories)) userMemories = backupData.userMemories;
      if (Array.isArray(backupData.chats)) chats = backupData.chats;
      if (typeof backupData.systemPrompt === 'string') {
        localStorage.setItem(STORAGE_KEYS.SYSTEM_PROMPT, backupData.systemPrompt);
      }
      if (backupData.selectedEntryKey) selectedEntryKey = backupData.selectedEntryKey;
      if (Array.isArray(backupData.hiveSelectedKeys)) hiveSelectedKeys = new Set(backupData.hiveSelectedKeys);
      if (typeof backupData.freshContextMode === 'boolean') freshContextMode = backupData.freshContextMode;
    } else {
      // Merge mode: fill missing keys, deduplicate catalog/memories, prepend non-duplicate chats
      if (backupData.providers) {
        for (const [id, incoming] of Object.entries(backupData.providers)) {
          if (!providers[id]) continue;
          if (!providers[id].apiKey && incoming.apiKey) providers[id].apiKey = incoming.apiKey;
          if (!providers[id].accountId && incoming.accountId) providers[id].accountId = incoming.accountId;
          if (incoming.baseUrl) providers[id].baseUrl = incoming.baseUrl;
        }
      }
      if (Array.isArray(backupData.catalog)) {
        const existingModelKeys = new Set(catalog.map((m) => `${m.providerId}::${m.id}`));
        backupData.catalog.forEach((m) => {
          if (!existingModelKeys.has(`${m.providerId}::${m.id}`)) {
            catalog.push(m);
          }
        });
      }
      if (Array.isArray(backupData.userMemories)) {
        const existingMemTexts = new Set(userMemories.map((m) => m.text.toLowerCase()));
        backupData.userMemories.forEach((m) => {
          if (m?.text && !existingMemTexts.has(m.text.toLowerCase())) {
            userMemories.push(m);
          }
        });
      }
      if (Array.isArray(backupData.chats)) {
        const existingChatIds = new Set(chats.map((c) => c.id));
        const incomingChats = backupData.chats.map((c) =>
          existingChatIds.has(c.id)
            ? { ...c, id: c.id + '_' + Math.random().toString(36).slice(2, 5) }
            : c
        );
        chats = [...incomingChats, ...chats];
      }
      if (backupData.systemPrompt && !localStorage.getItem(STORAGE_KEYS.SYSTEM_PROMPT)) {
        localStorage.setItem(STORAGE_KEYS.SYSTEM_PROMPT, backupData.systemPrompt);
      }
    }

    // Persist merged/replaced state to localStorage
    localStorage.setItem(STORAGE_KEYS.PROVIDERS, JSON.stringify(providers));
    localStorage.setItem(STORAGE_KEYS.CATALOG, JSON.stringify(catalog));
    localStorage.setItem(STORAGE_KEYS.DISCOVERED_FREE, JSON.stringify(discoveredFreePool));
    localStorage.setItem(STORAGE_KEYS.MEMORIES, JSON.stringify(userMemories));
    localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(chats));
    localStorage.setItem(STORAGE_KEYS.SELECTED_KEY, selectedEntryKey);
    localStorage.setItem(STORAGE_KEYS.HIVE_SELECTED, JSON.stringify([...hiveSelectedKeys]));
    localStorage.setItem(STORAGE_KEYS.FRESH_CONTEXT, freshContextMode.toString());

    refreshAllUIAfterImport();
    alert(
      `Restored ${chats.length} chat(s) and ${userMemories.length} memory fact(s) successfully!`
    );
  } catch (err) {
    alert(`Import failed: ${err.message}`);
  }
});

// ============================================================================
// CROSS-CHAT PERSISTENT MEMORY ENGINE
// ============================================================================

function saveMemoriesToStorage() {
  localStorage.setItem(STORAGE_KEYS.MEMORIES, JSON.stringify(userMemories));
  updateMemorySummaryUI();
}

function updateMemorySummaryUI() {
  const count = userMemories.length;
  if (memoryCountSummary) {
    memoryCountSummary.textContent =
      count === 1 ? '1 fact saved across chats' : `${count} facts saved across chats`;
  }
  if (composerMemoryBtn) {
    composerMemoryBtn.textContent = `🧠 Memories (${count})`;
  }
}

function addUserMemoryFact(factText) {
  const cleaned = factText.trim().replace(/\s+/g, ' ');
  if (!cleaned) return false;

  const exists = userMemories.some((m) => m.text.toLowerCase() === cleaned.toLowerCase());
  if (exists) return true;

  userMemories.unshift({
    id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
    text: cleaned,
    createdAt: new Date().toLocaleDateString(),
  });
  saveMemoriesToStorage();
  return true;
}

function stripStreamingMemoryTags(rawText) {
  return rawText
    .replace(/\[SAVE_MEMORY:\s*[\s\S]*?\]/gi, '')
    .replace(/\[SAVE_MEMORY:[^\]]*$/gi, '')
    .trim();
}

function extractAndSaveMemories(rawText) {
  const regex = /\[SAVE_MEMORY:\s*([\s\S]*?)\]/gi;
  const extracted = [];
  let match;

  while ((match = regex.exec(rawText)) !== null) {
    const fact = match[1].trim();
    if (fact) {
      addUserMemoryFact(fact);
      extracted.push(fact);
    }
  }

  const cleanText = rawText.replace(/\[SAVE_MEMORY:\s*[\s\S]*?\]/gi, '').trim();
  return { cleanText, savedFacts: extracted };
}

function buildEffectiveSystemPrompt(modelIdentityLine = '') {
  const parts = [];

  if (modelIdentityLine) {
    parts.push(modelIdentityLine);
  }

  const customSystem = localStorage.getItem(STORAGE_KEYS.SYSTEM_PROMPT)?.trim();
  if (customSystem) {
    parts.push(customSystem);
  }

  if (userMemories.length > 0) {
    const memoryBullets = userMemories.map((m) => `- ${m.text}`).join('\n');
    parts.push(`Persistent User Memory (facts to remember across chats):\n${memoryBullets}`);
  }

  parts.push(
    'Formatting Style: Use *word* for italics, _word_ for bold, and *_word_* for bold italics (do not nest extra * or _ inside *_..._*).'
  );

  parts.push(
    'Memory Instruction: If the user asks you to save or remember something, include [SAVE_MEMORY: 1-3 line concise fact] in your response.'
  );

  return parts.join('\n\n');
}

function renderMemoryModalList() {
  memoryListEl.innerHTML = '';
  if (userMemories.length === 0) {
    memoryListEl.innerHTML =
      '<div style="padding:14px;font-size:0.8rem;color:var(--text-secondary);text-align:center;">No memories saved yet. Ask any model to "remember" a preference or add one below.</div>';
    return;
  }

  userMemories.forEach((mem) => {
    const item = document.createElement('div');
    item.className = 'memory-item';
    item.innerHTML = `
      <div style="flex:1;min-width:0;">
        <div class="memory-item-text">${escapeHtml(mem.text)}</div>
        <div class="memory-item-date">Saved ${escapeHtml(mem.createdAt || 'recently')}</div>
      </div>
      <button type="button" class="delete-model-btn" title="Delete memory">✕</button>
    `;

    item.querySelector('.delete-model-btn').addEventListener('click', () => {
      userMemories = userMemories.filter((m) => m.id !== mem.id);
      saveMemoriesToStorage();
      renderMemoryModalList();
    });

    memoryListEl.appendChild(item);
  });
}

function openMemoryModal() {
  renderMemoryModalList();
  memoryModal.classList.remove('hidden');
}

openMemoryModalBtn.addEventListener('click', openMemoryModal);
closeMemoryModalBtn.addEventListener('click', () => memoryModal.classList.add('hidden'));
doneMemoryModalBtn.addEventListener('click', () => memoryModal.classList.add('hidden'));

memoryModal.addEventListener('click', (e) => {
  if (e.target === memoryModal) memoryModal.classList.add('hidden');
});

addManualMemoryBtn.addEventListener('click', () => {
  const val = manualMemoryInput.value.trim();
  if (!val) return;
  addUserMemoryFact(val);
  manualMemoryInput.value = '';
  renderMemoryModalList();
});

manualMemoryInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    addManualMemoryBtn.click();
  }
});

clearAllMemoriesBtn.addEventListener('click', () => {
  userMemories = [];
  saveMemoriesToStorage();
  renderMemoryModalList();
});

// ============================================================================
// PROVIDER & MODEL HELPERS
// ============================================================================

function isProviderConfigured(providerId) {
  const prov = providers[providerId];
  const preset = PROVIDER_PRESETS[providerId];
  if (!prov || !preset) return false;
  if (providerId === 'custom' || preset.noKeyRequired) return true;
  if (!prov.apiKey?.trim()) return false;
  if (preset.requiresAccountId && !prov.accountId?.trim()) return false;
  return true;
}

function resolveProviderBaseUrl(provider) {
  if (!provider) return '';
  const preset = PROVIDER_PRESETS[provider.id] || {};
  let rawUrl = (provider.baseUrl || preset.defaultUrl || '').trim().replace(/\/+$/, '');
  const cleanAccountId = (provider.accountId || '').trim();

  if (rawUrl.includes('{accountId}')) {
    if (!cleanAccountId) {
      return rawUrl;
    }
    rawUrl = rawUrl.replace(/\{accountId\}/g, cleanAccountId);
  }
  return rawUrl;
}

function estimateModelPower(id) {
  const lower = id.toLowerCase();
  if (lower.includes('ultra') || lower.includes('550b') || lower.includes('405b') || lower.includes('671b')) return 94;
  if (lower.includes('astra') || lower.includes('fable') || lower.includes('opus')) return 95;
  if (lower.includes('super') || lower.includes('large') || lower.includes('120b') || lower.includes('235b')) return 90;
  if (lower.includes('carbon') || lower.includes('sonnet') || lower.includes('pro')) return 88;
  if (lower.includes('scout') || lower.includes('maverick')) return 86;
  if (lower.includes('70b') || lower.includes('72b') || lower.includes('neon') || lower.includes('step-5')) return 85;
  if (lower.includes('openrouter/free') || lower.includes('qwq-32b') || lower.includes('32b')) return 84;
  if (lower.includes('deepseek') || lower.includes('kimi') || lower.includes('glm')) return 83;
  if (lower.includes('lightning') || lower.includes('30b') || lower.includes('31b') || lower.includes('27b') || lower.includes('26b')) return 81;
  if (lower.includes('luna') || lower.includes('3-8-flash') || lower.includes('20b') || lower.includes('12b')) return 79;
  if (lower.includes('ergo') || lower.includes('small')) return 75;
  if (lower.includes('bolt') || lower.includes('e4b') || lower.includes('8b') || lower.includes('7b')) return 72;
  if (lower.includes('lite') || lower.includes('nano') || lower.includes('mini') || lower.includes('1.7b')) return 68;
  return 76;
}

function getEntryKey(item) {
  return `${item.providerId}::${item.id}`;
}

function getSelectedModelObj() {
  const available = getAvailableModelsForDropdown();
  const exact = available.find((m) => getEntryKey(m) === selectedEntryKey);
  if (exact) return exact;
  if (available.length > 0) {
    selectedEntryKey = getEntryKey(available[0]);
    localStorage.setItem(STORAGE_KEYS.SELECTED_KEY, selectedEntryKey);
    return available[0];
  }
  return catalog[0];
}

function getAvailableModelsForDropdown() {
  const configuredProviderIds = new Set(
    Object.keys(PROVIDER_PRESETS).filter((id) => isProviderConfigured(id))
  );

  let enabled = catalog.filter((m) => m.enabled && configuredProviderIds.has(m.providerId));
  if (enabled.length === 0) {
    enabled = catalog.filter((m) => m.enabled);
  }
  if (enabled.length === 0) {
    enabled = [...catalog];
  }

  return enabled.sort((a, b) => {
    if (a.cost !== b.cost) return a.cost - b.cost;
    return a.label.localeCompare(b.label);
  });
}

function updateConnectedStatusUI() {
  const connectedList = Object.values(providers).filter(
    (p) => p.id !== 'custom' && isProviderConfigured(p.id)
  );
  systemPromptInput.value = localStorage.getItem(STORAGE_KEYS.SYSTEM_PROMPT) || '';

  if (connectedList.length > 0) {
    apiStatusDot.classList.add('connected');
    headerKeyStatus.textContent =
      connectedList.length === 1
        ? `${connectedList[0].name}: ${connectedList[0].apiKey.slice(0, 6)}...`
        : `${connectedList.length} APIs Connected`;
  } else {
    apiStatusDot.classList.remove('connected');
    headerKeyStatus.textContent = 'Set API Keys';
  }
}

function updateExportButtonVisibility() {
  const currentChat = chats.find((c) => c.id === activeChatId);
  const hasMessages = Boolean(currentChat && currentChat.messages.length > 0);
  if (regenerateBtn) {
    const hasUserTurn = hasMessages && currentChat.messages.some((m) => m.role === 'user');
    regenerateBtn.disabled = !hasUserTurn || Boolean(abortController);
  }
}

function retryFromMessageIndex(msgIndex) {
  if (abortController) return;
  const currentChat = chats.find((c) => c.id === activeChatId);
  if (!currentChat || !Array.isArray(currentChat.messages) || currentChat.messages.length === 0) return;

  const safeIdx = Math.min(Math.max(0, msgIndex), currentChat.messages.length - 1);
  let userIdx = safeIdx;
  while (userIdx >= 0 && currentChat.messages[userIdx].role !== 'user') {
    userIdx--;
  }
  if (userIdx < 0) return;

  const promptToResend = currentChat.messages[userIdx].content;
  currentChat.messages = currentChat.messages.slice(0, userIdx);
  saveChats();

  if (currentChat.messages.length === 0) {
    messagesList.innerHTML = '';
    welcomeScreen.classList.remove('hidden');
  } else {
    loadChat(activeChatId);
  }

  promptInput.value = promptToResend;
  autoResizeTextarea();
  if (typeof imageGenModeActive !== 'undefined' && imageGenModeActive) {
    sendImageGenMessage();
  } else if (hiveModeActive) {
    sendHiveFanOutMessage();
  } else {
    sendMessage();
  }
}

// Fresh Context Toggle
function updateFreshContextUI() {
  if (freshContextMode) {
    freshContextBtn.classList.add('active');
    freshContextBtn.textContent = '⚡ Fresh Context: On';
  } else {
    freshContextBtn.classList.remove('active');
    freshContextBtn.textContent = '⚡ Fresh Context: Off';
  }
}

freshContextBtn.addEventListener('click', () => {
  freshContextMode = !freshContextMode;
  localStorage.setItem(STORAGE_KEYS.FRESH_CONTEXT, freshContextMode.toString());
  updateFreshContextUI();
});

// Hive Mind Split-Screen Fan-Out Toggle
hiveModeBtn.addEventListener('click', () => {
  hiveModeActive = !hiveModeActive;
  if (hiveModeActive) {
    hiveModeBtn.classList.add('active');
    hiveModeBtn.textContent = '🐝 Hive Mind: On';
    hiveSelectorBar.classList.remove('hidden');
    modelPicker.classList.add('hidden');
    messagesList.classList.add('hive-expanded');
    activeProviderBadge.textContent = 'Hive Fan-Out';
    ensureDefaultHiveSelection();
    renderHiveModelPills();
  } else {
    hiveModeBtn.classList.remove('active');
    hiveModeBtn.textContent = '🐝 Hive Mind: Off';
    hiveSelectorBar.classList.add('hidden');
    modelPicker.classList.remove('hidden');
    messagesList.classList.remove('hive-expanded');
    renderModelDropdown();
  }
  updateModalityWarningBanner();
});

function ensureDefaultHiveSelection() {
  const available = getAvailableModelsForDropdown().filter((m) => detectModelModality(m.id).isChat);
  const validSet = new Set(available.map((m) => getEntryKey(m)));
  hiveSelectedKeys = new Set([...hiveSelectedKeys].filter((k) => validSet.has(k)));

  if (hiveSelectedKeys.size < 2) {
    for (const m of available) {
      hiveSelectedKeys.add(getEntryKey(m));
      if (hiveSelectedKeys.size >= Math.min(3, available.length)) break;
    }
    localStorage.setItem(STORAGE_KEYS.HIVE_SELECTED, JSON.stringify([...hiveSelectedKeys]));
  }
}

function renderHiveModelPills() {
  const available = getAvailableModelsForDropdown();
  hiveModelPills.innerHTML = '';

  available.forEach((model) => {
    const key = getEntryKey(model);
    const isSelected = hiveSelectedKeys.has(key);
    const mod = detectModelModality(model.id);
    const provName = PROVIDER_PRESETS[model.providerId]?.name || model.providerId;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `hive-pill ${isSelected ? 'selected' : ''}`;
    btn.innerHTML = `
      <span>${isSelected ? '✓' : '+'}</span>
      <span>${mod.icon} ${escapeHtml(model.label)}</span>
      <span style="opacity:0.65;">(${escapeHtml(provName)})</span>
    `;

    btn.addEventListener('click', () => {
      if (hiveSelectedKeys.has(key)) {
        if (hiveSelectedKeys.size > 1) {
          hiveSelectedKeys.delete(key);
        }
      } else {
        if (hiveSelectedKeys.size >= 4) {
          const oldest = hiveSelectedKeys.values().next().value;
          hiveSelectedKeys.delete(oldest);
        }
        hiveSelectedKeys.add(key);
      }
      localStorage.setItem(STORAGE_KEYS.HIVE_SELECTED, JSON.stringify([...hiveSelectedKeys]));
      renderHiveModelPills();
      updateModalityWarningBanner();
    });

    hiveModelPills.appendChild(btn);
  });

  hiveCountTag.textContent = `${hiveSelectedKeys.size}/4 selected`;
}

// Non-Text Modality Warning Banner
function updateModalityWarningBanner() {
  if (hiveModeActive) {
    const selectedModels = getAvailableModelsForDropdown().filter((m) => hiveSelectedKeys.has(getEntryKey(m)));
    const nonText = selectedModels.find((m) => !detectModelModality(m.id).isChat);
    if (nonText) {
      const mod = detectModelModality(nonText.id);
      modalityWarningIcon.textContent = mod.icon;
      modalityWarningText.innerHTML = `<strong>${escapeHtml(nonText.label)}</strong> (${mod.badge}) ${mod.warning}`;
      modalityWarningBanner.classList.remove('hidden');
      return;
    }
    modalityWarningBanner.classList.add('hidden');
    return;
  }

  const current = getSelectedModelObj();
  if (!current) {
    modalityWarningBanner.classList.add('hidden');
    return;
  }

  const mod = detectModelModality(current.id);
  if (!mod.isChat) {
    modalityWarningIcon.textContent = mod.icon;
    modalityWarningText.innerHTML = `<strong>Heads up (${mod.badge}):</strong> <code>${escapeHtml(current.id)}</code> ${mod.warning}`;
    modalityWarningBanner.classList.remove('hidden');
  } else {
    modalityWarningBanner.classList.add('hidden');
  }
}

// Render Provider Tabs inside Settings
function renderProviderTabs() {
  providerTabsEl.innerHTML = '';
  Object.values(PROVIDER_PRESETS).forEach((preset) => {
    const configured = preset.id !== 'custom' && isProviderConfigured(preset.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `provider-tab ${preset.id === editingProviderId ? 'active' : ''}`;
    btn.innerHTML = `
      <span class="tab-dot ${configured ? 'has-key' : ''}"></span>
      <span>${escapeHtml(preset.name)}</span>
    `;

    btn.addEventListener('click', () => {
      syncCurrentFormToMemory();
      editingProviderId = preset.id;
      fetchStatus.textContent = '';
      renderProviderTabs();
      loadProviderIntoForm(editingProviderId);
    });

    providerTabsEl.appendChild(btn);
  });
}

function syncCurrentFormToMemory() {
  if (!providers[editingProviderId]) return;
  providers[editingProviderId].apiKey = apiKeyInput.value.trim();
  providers[editingProviderId].accountId = accountIdInput.value.trim();
  providers[editingProviderId].baseUrl =
    baseUrlInput.value.trim() || PROVIDER_PRESETS[editingProviderId].defaultUrl;
}

function loadProviderIntoForm(providerId) {
  const preset = PROVIDER_PRESETS[providerId];
  const state = providers[providerId];

  apiKeyLabel.textContent =
    providerId === 'cloudflare' ? 'Cloudflare Workers AI API Token' : `${preset.name} API Key`;
  apiKeyInput.placeholder = preset.placeholder;
  apiKeyInput.value = state.apiKey || '';

  if (preset.requiresAccountId) {
    accountIdGroup.classList.remove('hidden');
    accountIdInput.value = state.accountId || '';
  } else {
    accountIdGroup.classList.add('hidden');
    accountIdInput.value = '';
  }

  baseUrlInput.value = state.baseUrl || preset.defaultUrl;
  checklistHeaderLabel.textContent = `Your Saved Models for ${preset.name}`;
  renderSettingsDiscoveryShelf(providerId);
  renderModelChecklist(providerId);
}

// Render Detected Free Chat LLMs Shelf inside Settings
function renderSettingsDiscoveryShelf(providerId) {
  const savedIds = new Set(catalog.filter((m) => m.providerId === providerId).map((m) => m.id));
  const unaddedFree = discoveredFreePool.filter(
    (m) => m.providerId === providerId && !savedIds.has(m.id) && detectModelModality(m.id).isChat
  );

  if (unaddedFree.length === 0) {
    settingsDiscoveryBox.classList.add('hidden');
    return;
  }

  settingsDiscoveryBox.classList.remove('hidden');
  discoveryTitle.textContent = `✦ ${unaddedFree.length} Free Chat LLMs Found on ${PROVIDER_PRESETS[providerId].name}`;
  discoveryList.innerHTML = '';

  unaddedFree.forEach((item) => {
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'discovery-pill';
    pill.title = `Click to add ${item.id} to your checklist`;
    pill.innerHTML = `<span>+ ${escapeHtml(item.label)}</span>`;
    pill.addEventListener('click', () => {
      addModelToCatalog({ ...item, enabled: true });
      renderSettingsDiscoveryShelf(providerId);
      renderModelChecklist(providerId);
    });
    discoveryList.appendChild(pill);
  });
}

addAllDiscoveredBtn.addEventListener('click', () => {
  const savedIds = new Set(catalog.filter((m) => m.providerId === editingProviderId).map((m) => m.id));
  discoveredFreePool
    .filter(
      (m) =>
        m.providerId === editingProviderId &&
        !savedIds.has(m.id) &&
        detectModelModality(m.id).isChat
    )
    .forEach((item) => addModelToCatalog({ ...item, enabled: true }));

  renderSettingsDiscoveryShelf(editingProviderId);
  renderModelChecklist(editingProviderId);
});

function addModelToCatalog(modelObj) {
  const existing = catalog.find((m) => m.providerId === modelObj.providerId && m.id === modelObj.id);
  if (existing) {
    existing.enabled = true;
  } else {
    catalog.push({
      providerId: modelObj.providerId,
      id: modelObj.id,
      label: modelObj.label || formatPrettyName(modelObj.id),
      cost: modelObj.cost ?? 0,
      priceLabel: modelObj.priceLabel || (modelObj.providerId === 'cloudflare' ? 'Free (10K Neurons)' : 'Free'),
      power: modelObj.power || estimateModelPower(modelObj.id),
      enabled: modelObj.enabled ?? true,
    });
  }
}

// Render Checklist for Currently Selected Provider Tab
function renderModelChecklist(providerId) {
  const providerModels = catalog
    .filter((m) => m.providerId === providerId)
    .sort((a, b) => (a.cost !== b.cost ? a.cost - b.cost : a.label.localeCompare(b.label)));

  modelChecklistEl.innerHTML = '';

  if (providerModels.length === 0) {
    modelChecklistEl.innerHTML =
      '<div style="padding:12px;font-size:0.8rem;color:var(--text-secondary);">No saved models for this provider. Click Scan Free LLMs or add a model ID below.</div>';
    return;
  }

  providerModels.forEach((model) => {
    const mod = detectModelModality(model.id);
    const row = document.createElement('div');
    row.className = 'checklist-item';
    row.innerHTML = `
      <input type="checkbox" ${model.enabled ? 'checked' : ''} />
      <div class="checklist-info">
        <div class="checklist-title">${mod.icon} ${escapeHtml(model.label)}</div>
        <div class="checklist-sub">${escapeHtml(model.id)}</div>
      </div>
      ${!mod.isChat ? `<span class="modality-pill">${escapeHtml(mod.badge)}</span>` : ''}
      <span class="model-tag ${getTierClass(model.cost)}">${escapeHtml(model.priceLabel)}</span>
      <button type="button" class="delete-model-btn" title="Remove model from list">✕</button>
    `;

    const checkbox = row.querySelector('input');
    const infoEl = row.querySelector('.checklist-info');
    const deleteBtn = row.querySelector('.delete-model-btn');

    checkbox.addEventListener('change', () => {
      model.enabled = checkbox.checked;
    });

    infoEl.addEventListener('click', () => {
      checkbox.checked = !checkbox.checked;
      model.enabled = checkbox.checked;
    });

    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      catalog = catalog.filter((m) => !(m.providerId === model.providerId && m.id === model.id));
      renderSettingsDiscoveryShelf(providerId);
      renderModelChecklist(providerId);
    });

    modelChecklistEl.appendChild(row);
  });
}

// Render Prompt Box Dropdown
function renderModelDropdown() {
  const listToRender = getAvailableModelsForDropdown();
  const activeObj = getSelectedModelObj();

  if (activeObj) {
    const providerName = PROVIDER_PRESETS[activeObj.providerId]?.name || activeObj.providerId;
    const mod = detectModelModality(activeObj.id);
    selectedModalityIcon.textContent = mod.icon;
    selectedModelLabel.textContent = activeObj.label;
    selectedProviderTag.textContent = providerName;
    if (!hiveModeActive) {
      activeProviderBadge.textContent = providerName;
    }
  }

  updateModalityWarningBanner();

  modelMenu.innerHTML = `
    <div class="model-menu-search-wrap">
      <input
        type="text"
        class="model-menu-search"
        id="modelMenuSearchInput"
        placeholder="🔍 Search models or providers..."
        value="${escapeHtml(modelSearchQuery)}"
        autocomplete="off"
      />
    </div>
    <div class="model-menu-header">
      <span>All Enabled Models</span>
      <span>Cheapest → Expensive</span>
    </div>
    <div id="modelMenuItemsContainer" style="display:flex;flex-direction:column;gap:4px;"></div>
  `;

  const searchInputEl = modelMenu.querySelector('#modelMenuSearchInput');
  const itemsContainer = modelMenu.querySelector('#modelMenuItemsContainer');

  const renderFilteredOptions = () => {
    const q = modelSearchQuery.trim().toLowerCase();
    const filtered = q
      ? listToRender.filter((m) => {
          const provName = (PROVIDER_PRESETS[m.providerId]?.name || m.providerId).toLowerCase();
          return (
            m.label.toLowerCase().includes(q) ||
            m.id.toLowerCase().includes(q) ||
            provName.includes(q)
          );
        })
      : listToRender;

    itemsContainer.innerHTML = '';
    if (filtered.length === 0) {
      itemsContainer.innerHTML =
        '<div style="padding:12px;font-size:0.8rem;color:var(--text-secondary);text-align:center;">No matching models found.</div>';
      return;
    }

    filtered.forEach((model) => {
      const entryKey = getEntryKey(model);
      const isActive = entryKey === selectedEntryKey;
      const providerName = PROVIDER_PRESETS[model.providerId]?.name || model.providerId;
      const mod = detectModelModality(model.id);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `model-option ${isActive ? 'active' : ''}`;
      btn.innerHTML = `
        <div class="model-option-header">
          <span class="model-name">${mod.icon} ${escapeHtml(model.label)}</span>
          <div class="option-badges">
            ${!mod.isChat ? `<span class="modality-pill">${escapeHtml(mod.badge)}</span>` : ''}
            <span class="provider-pill">${escapeHtml(providerName)}</span>
            <span class="model-tag ${getTierClass(model.cost)}">${escapeHtml(model.priceLabel)}</span>
          </div>
        </div>
        <div class="model-desc">${escapeHtml(model.id)}</div>
      `;

      btn.addEventListener('click', () => {
        selectedEntryKey = entryKey;
        localStorage.setItem(STORAGE_KEYS.SELECTED_KEY, selectedEntryKey);
        modelSearchQuery = '';
        renderModelDropdown();
        evaluateStrongerModelSuggestion();
        modelMenu.classList.remove('open');
      });

      itemsContainer.appendChild(btn);
    });
  };

  searchInputEl.addEventListener('click', (e) => e.stopPropagation());
  searchInputEl.addEventListener('input', (e) => {
    modelSearchQuery = e.target.value;
    renderFilteredOptions();
  });

  renderFilteredOptions();
}

// Welcome Screen Free Radar
function renderWelcomeFreeRadar() {
  const connectedProviderIds = new Set(
    Object.keys(PROVIDER_PRESETS).filter((id) => id !== 'custom' && isProviderConfigured(id))
  );

  const enabledKeys = new Set(catalog.filter((m) => m.enabled).map((m) => getEntryKey(m)));

  const candidates = discoveredFreePool
    .filter(
      (m) =>
        connectedProviderIds.has(m.providerId) &&
        !enabledKeys.has(getEntryKey(m)) &&
        detectModelModality(m.id).isChat
    )
    .sort((a, b) => (b.power || 75) - (a.power || 75))
    .slice(0, 6);

  if (candidates.length === 0) {
    welcomeFreeRadar.classList.add('hidden');
    return;
  }

  welcomeFreeRadar.classList.remove('hidden');
  welcomeRadarCount.textContent = `${candidates.length} ready to add`;
  welcomeRadarChips.innerHTML = '';

  candidates.forEach((item) => {
    const provName = PROVIDER_PRESETS[item.providerId]?.name || item.providerId;
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'radar-chip';
    chip.innerHTML = `
      <span class="radar-plus">+</span>
      <span>${escapeHtml(item.label)}</span>
      <span class="radar-prov">(${escapeHtml(provName)})</span>
    `;
    chip.addEventListener('click', () => {
      addModelToCatalog({ ...item, enabled: true });
      selectedEntryKey = getEntryKey(item);
      localStorage.setItem(STORAGE_KEYS.CATALOG, JSON.stringify(catalog));
      localStorage.setItem(STORAGE_KEYS.SELECTED_KEY, selectedEntryKey);
      renderModelDropdown();
      renderHiveModelPills();
      renderWelcomeFreeRadar();
      evaluateStrongerModelSuggestion();
    });
    welcomeRadarChips.appendChild(chip);
  });
}

// Evaluate if a stronger FREE Chat LLM is available on connected APIs
function evaluateStrongerModelSuggestion() {
  const current = getSelectedModelObj();
  if (!current || hiveModeActive) {
    upgradeBanner.classList.add('hidden');
    return;
  }

  const connectedProviderIds = new Set(
    Object.keys(PROVIDER_PRESETS).filter((id) => id !== 'custom' && isProviderConfigured(id))
  );

  const allFreeCandidates = new Map();
  discoveredFreePool.forEach((m) => {
    if (connectedProviderIds.has(m.providerId) && detectModelModality(m.id).isChat) {
      allFreeCandidates.set(getEntryKey(m), m);
    }
  });
  catalog.forEach((m) => {
    if (m.cost === 0 && connectedProviderIds.has(m.providerId) && !m.enabled && detectModelModality(m.id).isChat) {
      allFreeCandidates.set(getEntryKey(m), m);
    }
  });

  const currentPower = current.power || estimateModelPower(current.id);
  let bestCandidate = null;

  for (const [key, candidate] of allFreeCandidates.entries()) {
    if (key === getEntryKey(current)) continue;
    if (dismissedSuggestions.has(key)) continue;

    const inDropdown = catalog.some((m) => getEntryKey(m) === key && m.enabled);
    if (inDropdown) continue;

    const candPower = candidate.power || estimateModelPower(candidate.id);
    if (candPower > currentPower + 2) {
      if (!bestCandidate || candPower > (bestCandidate.power || 0)) {
        bestCandidate = candidate;
      }
    }
  }

  if (!bestCandidate) {
    currentRecommendedUpgrade = null;
    upgradeBanner.classList.add('hidden');
    return;
  }

  const candPower = bestCandidate.power || estimateModelPower(bestCandidate.id);
  const pctStronger = Math.max(3, Math.round(((candPower - currentPower) / currentPower) * 100));
  const provName = PROVIDER_PRESETS[bestCandidate.providerId]?.name || bestCandidate.providerId;

  currentRecommendedUpgrade = bestCandidate;
  upgradeBannerText.innerHTML = `
    ✦ <strong>${escapeHtml(bestCandidate.label)}</strong> (${escapeHtml(provName)} • Free) is
    <span class="gain-pill">~${pctStronger}% stronger</span> than ${escapeHtml(current.label)} — add to your dropdown to use!
  `;
  upgradeBanner.classList.remove('hidden');
}

upgradeAcceptBtn.addEventListener('click', () => {
  if (!currentRecommendedUpgrade) return;
  addModelToCatalog({ ...currentRecommendedUpgrade, enabled: true });
  selectedEntryKey = getEntryKey(currentRecommendedUpgrade);
  localStorage.setItem(STORAGE_KEYS.CATALOG, JSON.stringify(catalog));
  localStorage.setItem(STORAGE_KEYS.SELECTED_KEY, selectedEntryKey);

  renderModelDropdown();
  renderHiveModelPills();
  renderWelcomeFreeRadar();
  evaluateStrongerModelSuggestion();
});

upgradeDismissBtn.addEventListener('click', () => {
  if (currentRecommendedUpgrade) {
    dismissedSuggestions.add(getEntryKey(currentRecommendedUpgrade));
    localStorage.setItem(STORAGE_KEYS.DISMISSED_SUGGESTIONS, JSON.stringify([...dismissedSuggestions]));
  }
  upgradeBanner.classList.add('hidden');
});

function getTierClass(cost) {
  if (cost === 0) return 'free';
  if (cost <= 3.0) return 'mid';
  return 'pro';
}

function inferModelMetadata(apiModelObj, providerId) {
  const id = typeof apiModelObj === 'string' ? apiModelObj : apiModelObj.id || apiModelObj.name;
  const lower = id.toLowerCase();
  const power = estimateModelPower(id);

  if (providerId === 'nvidia') {
    return {
      providerId,
      id,
      label: formatPrettyName(id),
      cost: 0,
      priceLabel: 'Free',
      power,
    };
  }

  if (providerId === 'cloudflare') {
    return {
      providerId,
      id,
      label: formatPrettyName(id),
      cost: 0,
      priceLabel: 'Free (10K Neurons)',
      power,
    };
  }

  const apiPromptPrice = parseFloat(apiModelObj?.pricing?.prompt ?? apiModelObj?.input_cost_per_token);
  const apiCompPrice = parseFloat(apiModelObj?.pricing?.completion ?? apiModelObj?.output_cost_per_token);

  if (!Number.isNaN(apiPromptPrice) && !Number.isNaN(apiCompPrice)) {
    const blendedPerMillion = ((apiPromptPrice * 3 + apiCompPrice) / 4) * 1_000_000;
    const rounded = Math.round(blendedPerMillion * 100) / 100;
    return {
      providerId,
      id,
      label: formatPrettyName(id),
      cost: rounded,
      priceLabel: rounded === 0 ? 'Free' : `~$${rounded.toFixed(2)}/1M`,
      power,
    };
  }

  for (const entry of KNOWN_PRICING_MAP) {
    if (lower.includes(entry.match)) {
      return {
        providerId,
        id,
        label: formatPrettyName(id),
        cost: entry.cost,
        priceLabel: entry.tier,
        power,
      };
    }
  }

  return {
    providerId,
    id,
    label: formatPrettyName(id),
    cost: 5.0,
    priceLabel: '~$5.00/1M',
    power,
  };
}

function formatPrettyName(id) {
  const clean = id.includes('/') ? id.split('/').pop() : id;
  return clean
    .replace(/-\d{4}$/, '')
    .replace(':free', '')
    .split('-')
    .map((word) => {
      if (word === 'gpt') return 'GPT';
      if (word === 'glm') return 'GLM';
      if (word === 'oss') return 'OSS';
      if (word === 'vl') return 'VL';
      if (word === 'qwq') return 'QwQ';
      if (word === 'fp8') return 'FP8';
      if (word === 'it') return 'IT';
      if (/^\d+$/.test(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ')
    .replace(/(\d)\s+(\d)/g, '$1.$2');
}

// Scan a single provider for free Chat LLMs
async function fetchFreeModelsForProvider(providerId) {
  const prov = providers[providerId];
  const preset = PROVIDER_PRESETS[providerId];
  if (!prov) return [];

  if (preset.requiresAccountId && !prov.accountId?.trim()) {
    throw new Error(`Enter your ${preset.name} Account ID first.`);
  }

  const key = prov.apiKey.trim();
  const baseUrl = resolveProviderBaseUrl(prov);

  const headers = key ? { Authorization: `Bearer ${key}` } : {};
  const res = await fetch(`${baseUrl}/models`, { headers });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} (${res.statusText})`);
  }

  const payload = await res.json();
  const rawModels = Array.isArray(payload.data)
    ? payload.data
    : Array.isArray(payload.result)
      ? payload.result
      : Array.isArray(payload)
        ? payload
        : [];

  return rawModels
    .map((item) => inferModelMetadata(item, providerId))
    .filter((meta) => meta.cost === 0 && detectModelModality(meta.id).isChat);
}

// Scan ALL connected providers
async function scanAllConnectedProviders(silent = false) {
  const connected = Object.values(providers).filter(
    (p) => p.id !== 'custom' && isProviderConfigured(p.id)
  );
  if (connected.length === 0) {
    if (!silent) {
      openSettingsBtn.click();
    }
    return;
  }

  if (!silent) {
    if (headerScanLabel) headerScanLabel.textContent = 'Scanning...';
    headerScanBtn.disabled = true;
    if (settingsScanAllBtn) {
      settingsScanAllBtn.textContent = 'Scanning...';
      settingsScanAllBtn.disabled = true;
    }
  }

  let newFreeFound = [];

  for (const prov of connected) {
    try {
      const freeList = await fetchFreeModelsForProvider(prov.id);
      newFreeFound = newFreeFound.concat(freeList);
    } catch {
      // Ignore individual CORS/network hiccups during multi-scan
    }
  }

  if (newFreeFound.length > 0) {
    const mergedMap = new Map(discoveredFreePool.map((m) => [getEntryKey(m), m]));
    newFreeFound.forEach((m) => mergedMap.set(getEntryKey(m), m));
    discoveredFreePool = [...mergedMap.values()].filter((m) => detectModelModality(m.id).isChat);
    localStorage.setItem(STORAGE_KEYS.DISCOVERED_FREE, JSON.stringify(discoveredFreePool));
  }

  renderWelcomeFreeRadar();
  evaluateStrongerModelSuggestion();

  if (!silent) {
    headerScanBtn.disabled = false;
    if (headerScanLabel) headerScanLabel.textContent = `${discoveredFreePool.length} Chat LLMs`;
    if (settingsScanAllBtn) {
      settingsScanAllBtn.disabled = false;
      settingsScanAllBtn.textContent = `✦ ${discoveredFreePool.length} Found`;
    }
    setTimeout(() => {
      if (headerScanLabel) headerScanLabel.textContent = 'Scan Free LLMs';
      if (settingsScanAllBtn) settingsScanAllBtn.textContent = '✦ Scan All APIs';
    }, 3000);
  }
}

headerScanBtn.addEventListener('click', () => scanAllConnectedProviders(false));
settingsScanAllBtn?.addEventListener('click', () => scanAllConnectedProviders(false));

// Fetch Live Free Models inside Settings
fetchModelsBtn.addEventListener('click', async () => {
  syncCurrentFormToMemory();
  const prov = providers[editingProviderId];
  const preset = PROVIDER_PRESETS[editingProviderId];

  if (!prov.apiKey && editingProviderId !== 'custom') {
    fetchStatus.style.color = '#f28b82';
    fetchStatus.textContent = 'Paste an API key / token for this provider first.';
    return;
  }

  if (preset.requiresAccountId && !prov.accountId) {
    fetchStatus.style.color = '#f28b82';
    fetchStatus.textContent = `Paste your ${preset.name} Account ID above first.`;
    accountIdInput.focus();
    return;
  }

  fetchModelsBtn.disabled = true;
  fetchModelsBtn.textContent = 'Scanning...';
  fetchStatus.style.color = 'var(--text-secondary)';
  fetchStatus.textContent = `Scanning ${preset.name} for free chat LLMs...`;

  try {
    const freeModels = await fetchFreeModelsForProvider(editingProviderId);

    discoveredFreePool = discoveredFreePool
      .filter((m) => m.providerId !== editingProviderId)
      .concat(freeModels);
    localStorage.setItem(STORAGE_KEYS.DISCOVERED_FREE, JSON.stringify(discoveredFreePool));

    renderSettingsDiscoveryShelf(editingProviderId);
    renderProviderTabs();

    fetchStatus.style.color = '#81c995';
    fetchStatus.textContent =
      freeModels.length > 0
        ? `Found ${freeModels.length} free chat LLMs on ${preset.name}! (Non-chat audio/image endpoints filtered out)`
        : `Connected, but no $0 chat LLMs were returned—add model IDs manually below.`;
  } catch (err) {
    fetchStatus.style.color = '#f28b82';
    fetchStatus.textContent = `Scan error: ${err.message} (You can still add model IDs manually below!)`;
  } finally {
    fetchModelsBtn.disabled = false;
    fetchModelsBtn.textContent = 'Scan Free LLMs';
  }
});

selectChatOnlyBtn.addEventListener('click', () => {
  catalog.forEach((m) => {
    if (m.providerId === editingProviderId) {
      m.enabled = detectModelModality(m.id).isChat;
    }
  });
  renderModelChecklist(editingProviderId);
});

selectFreeOnlyBtn.addEventListener('click', () => {
  catalog.forEach((m) => {
    if (m.providerId === editingProviderId) {
      m.enabled = m.cost === 0 && detectModelModality(m.id).isChat;
    }
  });
  renderModelChecklist(editingProviderId);
});

selectAllModelsBtn.addEventListener('click', () => {
  catalog.forEach((m) => {
    if (m.providerId === editingProviderId) {
      m.enabled = true;
    }
  });
  renderModelChecklist(editingProviderId);
});

addCustomModelBtn.addEventListener('click', () => {
  const id = customModelIdInput.value.trim();
  if (!id) return;

  const rawCost = parseFloat(customModelCostInput.value);
  const inferred = inferModelMetadata(id, editingProviderId);
  const cost = Number.isNaN(rawCost) ? inferred.cost : Math.max(0, rawCost);
  const freeLabel = editingProviderId === 'cloudflare' ? 'Free (10K Neurons)' : 'Free';

  const existing = catalog.find((m) => m.providerId === editingProviderId && m.id === id);
  if (existing) {
    existing.enabled = true;
    existing.cost = cost;
    existing.priceLabel = cost === 0 ? freeLabel : `$${cost.toFixed(2)}/1M`;
  } else {
    catalog.push({
      providerId: editingProviderId,
      id,
      label: formatPrettyName(id),
      cost,
      priceLabel: cost === 0 ? freeLabel : `$${cost.toFixed(2)}/1M`,
      power: estimateModelPower(id),
      enabled: true,
    });
  }

  customModelIdInput.value = '';
  customModelCostInput.value = '';
  renderModelChecklist(editingProviderId);
});

saveSettingsBtn.addEventListener('click', async () => {
  syncCurrentFormToMemory();
  localStorage.setItem(STORAGE_KEYS.PROVIDERS, JSON.stringify(providers));
  localStorage.setItem(STORAGE_KEYS.CATALOG, JSON.stringify(catalog));
  localStorage.setItem(STORAGE_KEYS.SYSTEM_PROMPT, systemPromptInput.value.trim());

  updateConnectedStatusUI();
  renderProviderTabs();
  renderModelDropdown();
  renderHiveModelPills();
  settingsModal.classList.add('hidden');

  await scanAllConnectedProviders(true);
});

clearProviderKeyBtn.addEventListener('click', () => {
  providers[editingProviderId].apiKey = '';
  providers[editingProviderId].accountId = '';
  apiKeyInput.value = '';
  accountIdInput.value = '';
  localStorage.setItem(STORAGE_KEYS.PROVIDERS, JSON.stringify(providers));
  updateConnectedStatusUI();
  renderProviderTabs();
  renderModelDropdown();
  renderHiveModelPills();
  renderWelcomeFreeRadar();
  evaluateStrongerModelSuggestion();
});

// ============================================================================
// SIDEBAR, CHAT HISTORY & THREAD CONTEXT ASSEMBLY
// ============================================================================

toggleSidebarBtn.addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
});

newChatBtn.addEventListener('click', () => {
  activeChatId = null;
  messagesList.innerHTML = '';
  welcomeScreen.classList.remove('hidden');
  renderWelcomeFreeRadar();
  renderHistory();
  updateExportButtonVisibility();
  promptInput.focus();
});

function saveChats() {
  localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(chats));
  renderHistory();
  updateExportButtonVisibility();
}

function renderHistory() {
  chatHistoryEl.innerHTML = '';
  chats.forEach((chat) => {
    const item = document.createElement('div');
    item.className = `history-item ${chat.id === activeChatId ? 'active' : ''}`;
    item.innerHTML = `
      <span class="history-title">${escapeHtml(chat.title)}</span>
      <div class="history-actions">
        <button type="button" class="history-action-btn export-json-item-btn" title="Export chat as Apiary .json">json</button>
        <button type="button" class="history-action-btn export-md-item-btn" title="Export chat as Markdown .md">md</button>
        <button type="button" class="delete-chat-btn" title="Delete chat">✕</button>
      </div>
    `;

    item.addEventListener('click', (e) => {
      if (e.target.closest('.export-json-item-btn')) {
        e.stopPropagation();
        exportSingleChatJson(chat.id);
      } else if (e.target.closest('.export-md-item-btn')) {
        e.stopPropagation();
        exportSingleChatMarkdown(chat.id);
      } else if (e.target.closest('.delete-chat-btn')) {
        e.stopPropagation();
        deleteChat(chat.id);
      } else {
        loadChat(chat.id);
      }
    });

    chatHistoryEl.appendChild(item);
  });
}

function loadChat(chatId) {
  const chat = chats.find((c) => c.id === chatId);
  if (!chat) return;

  activeChatId = chat.id;
  welcomeScreen.classList.add('hidden');
  messagesList.innerHTML = '';

  chat.messages.forEach((msg, msgIndex) => {
    if (msg.role === 'hive') {
      appendHiveComparisonDOM(msg, msgIndex);
    } else {
      appendMessageDOM(msg.role, msg.content, msg.model, msg.fresh, msg.savedMemories || [], msgIndex);
    }
  });

  renderHistory();
  updateExportButtonVisibility();
  scrollToBottom();
}

function deleteChat(chatId) {
  chats = chats.filter((c) => c.id !== chatId);
  if (activeChatId === chatId) {
    activeChatId = null;
    messagesList.innerHTML = '';
    welcomeScreen.classList.remove('hidden');
    renderWelcomeFreeRadar();
  }
  saveChats();
}

function buildConversationHistoryMessages(chat, latestPromptText) {
  if (freshContextMode) {
    return [{ role: 'user', content: latestPromptText }];
  }
  if (typeof buildBoundedHistoryMessages === 'function') {
    return buildBoundedHistoryMessages(chat);
  }
  return flattenChatMessagesForApi(chat);
}

// Model Dropdown Events
modelTrigger.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = modelMenu.classList.toggle('open');
  modelTrigger.setAttribute('aria-expanded', isOpen);
  if (isOpen) {
    const searchEl = document.getElementById('modelMenuSearchInput');
    if (searchEl) {
      setTimeout(() => searchEl.focus(), 10);
    }
  }
});

function autoResizeSystemPrompt() {
  if (!systemPromptInput) return;
  systemPromptInput.style.height = 'auto';
  systemPromptInput.style.height = Math.min(Math.max(systemPromptInput.scrollHeight, 64), 220) + 'px';
}

systemPromptInput?.addEventListener('input', autoResizeSystemPrompt);

document.addEventListener('click', () => {
  modelMenu.classList.remove('open');
});

// Suggestion Chips
document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    promptInput.value = chip.dataset.prompt;
    autoResizeTextarea();
    if (hiveModeActive) {
      sendHiveFanOutMessage();
    } else {
      sendMessage();
    }
  });
});

// Textarea Auto-Resize & Shortcuts
promptInput.addEventListener('input', () => {
  autoResizeTextarea();
  sendBtn.disabled = promptInput.value.trim().length === 0 && !abortController;
});

promptInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    if (!sendBtn.disabled && !abortController) {
      if (hiveModeActive) {
        sendHiveFanOutMessage();
      } else {
        sendMessage();
      }
    }
  }
});

function autoResizeTextarea() {
  promptInput.style.height = 'auto';
  promptInput.style.height = Math.min(promptInput.scrollHeight, 180) + 'px';
}

// Send & Stream Completion
sendBtn.addEventListener('click', () => {
  if (abortController) {
    abortController.abort();
    return;
  }
  if (hiveModeActive) {
    sendHiveFanOutMessage();
  } else {
    sendMessage();
  }
});

// ============================================================================
// SINGLE-MODEL COMPLETION
// ============================================================================

async function sendMessage() {
  const text = promptInput.value.trim();
  if (!text) return;

  const modelObj = getSelectedModelObj();
  const provider = providers[modelObj.providerId];
  const preset = PROVIDER_PRESETS[modelObj.providerId];
  const apiKey = provider?.apiKey?.trim();

  if (!isProviderConfigured(modelObj.providerId)) {
    editingProviderId = modelObj.providerId;
    renderProviderTabs();
    loadProviderIntoForm(editingProviderId);
    settingsModal.classList.remove('hidden');
    if (!apiKey) {
      apiKeyInput.focus();
    } else if (preset.requiresAccountId) {
      accountIdInput.focus();
    }
    return;
  }

  if (!activeChatId) {
    const newChat = {
      id: Date.now().toString(),
      title: text.slice(0, 36) + (text.length > 36 ? '...' : ''),
      messages: [],
    };
    chats.unshift(newChat);
    activeChatId = newChat.id;
  }

  const currentChat = chats.find((c) => c.id === activeChatId);
  currentChat.messages.push({ role: 'user', content: text });
  saveChats();

  welcomeScreen.classList.add('hidden');
  appendMessageDOM('user', text);

  promptInput.value = '';
  autoResizeTextarea();
  setGeneratingState(true);

  const metaDisplay = `${provider.name} • ${modelObj.id}`;
  const expectedAiIndex = currentChat.messages.length;
  const aiRowObj = appendMessageDOM('assistant', 'Thinking...', metaDisplay, freshContextMode, [], expectedAiIndex);
  const aiContentEl = aiRowObj.contentEl;
  const aiMetaEl = aiRowObj.metaEl;
  const aiBadgesEl = aiRowObj.badgesEl;
  let rawReply = '';
  let backendModelReported = '';

  const baseUrl = resolveProviderBaseUrl(provider);
  const effectiveSystem = buildEffectiveSystemPrompt(
    `You are ${modelObj.label} (${modelObj.id}) served via ${provider.name}.`
  );

  const apiMessages = [
    { role: 'system', content: effectiveSystem },
    ...buildConversationHistoryMessages(currentChat, text),
  ];

  abortController = new AbortController();

  try {
    const headers = { 'Content-Type': 'application/json' };
    if (apiKey) {
      headers.Authorization = `Bearer ${apiKey}`;
    }

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: modelObj.id,
        messages: apiMessages,
        stream: true,
      }),
      signal: abortController.signal,
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errText || response.statusText}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith('data:')) continue;
        const dataStr = trimmed.slice(5).trim();
        if (dataStr === '[DONE]') break;

        try {
          const parsed = JSON.parse(dataStr);
          if (parsed.model && !backendModelReported) {
            backendModelReported = parsed.model;
            if (backendModelReported !== modelObj.id) {
              aiMetaEl.textContent = `${provider.name} • ${modelObj.id} (server: ${backendModelReported})`;
            }
          }
          const delta = parsed.choices?.[0]?.delta?.content || '';
          if (delta) {
            rawReply += delta;
            const liveClean = stripStreamingMemoryTags(rawReply);
            aiContentEl.innerHTML = renderBasicMarkdown(liveClean || '...');
            scrollToBottom();
          }
        } catch {
          // Ignore partial JSON chunks
        }
      }
    }

    const { cleanText, savedFacts } = extractAndSaveMemories(rawReply);
    const finalReply = cleanText || '(Empty response received from model.)';
    aiContentEl.innerHTML = renderBasicMarkdown(finalReply);

    if (savedFacts.length > 0) {
      renderSavedMemoryPill(aiBadgesEl, savedFacts);
    }

    currentChat.messages.push({
      role: 'assistant',
      content: finalReply,
      model: aiMetaEl.textContent,
      fresh: freshContextMode,
      savedMemories: savedFacts,
    });
    saveChats();
  } catch (err) {
    if (err.name === 'AbortError') {
      const { cleanText, savedFacts } = extractAndSaveMemories(rawReply);
      aiContentEl.innerHTML = renderBasicMarkdown(cleanText + '\n\n*(Generation stopped)*');
      if (savedFacts.length > 0) {
        renderSavedMemoryPill(aiBadgesEl, savedFacts);
      }
      if (cleanText) {
        currentChat.messages.push({
          role: 'assistant',
          content: cleanText,
          model: aiMetaEl.textContent,
          fresh: freshContextMode,
          savedMemories: savedFacts,
        });
        saveChats();
      }
    } else {
      const isCorsBlocked = err.message === 'Failed to fetch';
      const hint = isCorsBlocked
        ? ' — This provider blocks direct browser requests (CORS) from static sites like GitHub Pages. This API blocks direct browser requests (CORS) from GitHub Pages. Switch to a browser-CORS provider (OpenRouter, Groq, Cerebras, Together, Gemini, BazaarLink, or Puter.js) OR paste a Cloudflare Worker CORS URL into that provider\'s API Base URL.'
        : '';
      const fullErrText = `Error (${provider.name}): ${err.message}${hint}`;
      aiContentEl.innerHTML = `<div class="persisted-error-box">${escapeHtml(fullErrText)}</div>`;
      currentChat.messages.push({
        role: 'assistant',
        content: `[API_ERROR:${fullErrText}]`,
        model: metaDisplay,
        fresh: false,
        savedMemories: [],
      });
      saveChats();
    }
  } finally {
    abortController = null;
    setGeneratingState(false);
    scrollToBottom();
  }
}

// ============================================================================
// HIVE MIND PARALLEL FAN-OUT (ISOLATED PROMPTS, Promise.allSettled, KEEP PANE)
// ============================================================================

async function sendHiveFanOutMessage() {
  const text = promptInput.value.trim();
  if (!text) return;

  const targets = getAvailableModelsForDropdown().filter((m) => hiveSelectedKeys.has(getEntryKey(m)));
  if (targets.length === 0) return;

  if (!activeChatId) {
    const newChat = {
      id: Date.now().toString(),
      title: `🐝 ${text.slice(0, 32)}${text.length > 32 ? '...' : ''}`,
      messages: [],
    };
    chats.unshift(newChat);
    activeChatId = newChat.id;
  }

  const currentChat = chats.find((c) => c.id === activeChatId);
  currentChat.messages.push({ role: 'user', content: text });
  saveChats();

  welcomeScreen.classList.add('hidden');
  appendMessageDOM('user', text);

  promptInput.value = '';
  autoResizeTextarea();
  setGeneratingState(true);

  const hiveMessageObj = {
    role: 'hive',
    keptIndex: 0,
    responses: targets.map((m) => ({
      model: `${PROVIDER_PRESETS[m.providerId]?.name || m.providerId} • ${m.id}`,
      label: m.label,
      content: 'Thinking...',
      isError: false,
      savedMemories: [],
    })),
  };

  const hiveMsgIndex = currentChat.messages.push(hiveMessageObj) - 1;
  saveChats();

  const paneRefs = appendHiveComparisonDOM(hiveMessageObj, hiveMsgIndex);
  const sharedHistory = buildConversationHistoryMessages(currentChat, text);

  abortController = new AbortController();

  const settledResults = await Promise.allSettled(
    targets.map(async (modelObj, idx) => {
      const provider = providers[modelObj.providerId];
      const apiKey = provider?.apiKey?.trim();
      const pane = paneRefs[idx];
      let modelHeader = `${provider.name} • ${modelObj.id}`;

      if (!isProviderConfigured(modelObj.providerId)) {
        const errMsg = `Missing credentials for ${provider.name}.`;
        pane.contentEl.innerHTML = `<span style="color:#f28b82;">${escapeHtml(errMsg)}</span>`;
        return {
          model: modelHeader,
          label: modelObj.label,
          content: errMsg,
          isError: true,
          savedMemories: [],
        };
      }

      const isolatedSystemPrompt = buildEffectiveSystemPrompt(
        `You are ${modelObj.label} (${modelObj.id}) served via ${provider.name}.`
      );

      const isolatedMessages = [
        { role: 'system', content: isolatedSystemPrompt },
        ...sharedHistory,
      ];

      const baseUrl = resolveProviderBaseUrl(provider);
      let rawReply = '';
      let reportedModel = '';

      try {
        const headers = { 'Content-Type': 'application/json' };
        if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

        const res = await fetch(`${baseUrl}/chat/completions`, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            model: modelObj.id,
            messages: isolatedMessages,
            stream: true,
          }),
          signal: abortController.signal,
        });

        if (!res.ok) {
          const errText = await res.text();
          throw new Error(`HTTP ${res.status}: ${errText || res.statusText}`);
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith('data:')) continue;
            const dataStr = trimmed.slice(5).trim();
            if (dataStr === '[DONE]') break;

            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.model && !reportedModel) {
                reportedModel = parsed.model;
                if (reportedModel !== modelObj.id) {
                  modelHeader = `${provider.name} • ${modelObj.id} (server: ${reportedModel})`;
                  pane.metaEl.textContent = modelHeader;
                }
              }
              const delta = parsed.choices?.[0]?.delta?.content || '';
              if (delta) {
                rawReply += delta;
                const liveClean = stripStreamingMemoryTags(rawReply);
                pane.contentEl.innerHTML = renderBasicMarkdown(liveClean || '...');
                scrollToBottom();
              }
            } catch {
              // Ignore partial JSON chunks
            }
          }
        }

        const { cleanText, savedFacts } = extractAndSaveMemories(rawReply);
        const finalText = cleanText || '(Empty response)';
        pane.contentEl.innerHTML = renderBasicMarkdown(finalText);

        if (savedFacts.length > 0) {
          renderSavedMemoryPill(pane.badgesEl, savedFacts);
        }

        return {
          model: modelHeader,
          label: modelObj.label,
          content: finalText,
          isError: false,
          savedMemories: savedFacts,
        };
      } catch (err) {
        const errText =
          err.name === 'AbortError'
            ? `${stripStreamingMemoryTags(rawReply)}\n*(Stopped)*`
            : `Error: ${err.message}`;
        pane.contentEl.innerHTML = `<span style="color:#f28b82;">${escapeHtml(errText)}</span>`;
        return {
          model: modelHeader,
          label: modelObj.label,
          content: errText,
          isError: err.name !== 'AbortError',
          savedMemories: [],
        };
      }
    })
  );

  const finalResponses = settledResults.map((outcome, idx) =>
    outcome.status === 'fulfilled'
      ? outcome.value
      : {
          model: hiveMessageObj.responses[idx].model,
          label: hiveMessageObj.responses[idx].label,
          content: `Error: ${outcome.reason?.message || 'Request failed'}`,
          isError: true,
          savedMemories: [],
        }
  );

  const firstGoodIdx = finalResponses.findIndex((r) => !r.isError);
  hiveMessageObj.responses = finalResponses;
  hiveMessageObj.keptIndex = firstGoodIdx >= 0 ? firstGoodIdx : 0;

  paneRefs.forEach((pane, idx) => {
    const isKept = idx === hiveMessageObj.keptIndex;
    pane.cardEl.classList.toggle('kept', isKept);
    pane.keepBtn.classList.toggle('kept', isKept);
    pane.keepBtn.textContent = isKept ? '★ Kept for Thread' : 'Keep for Thread';
  });

  saveChats();
  abortController = null;
  setGeneratingState(false);
  scrollToBottom();
}

function setGeneratingState(isGenerating) {
  if (isGenerating) {
    sendBtn.disabled = false;
    sendIcon.classList.add('hidden');
    stopIcon.classList.remove('hidden');
  } else {
    sendIcon.classList.remove('hidden');
    stopIcon.classList.add('hidden');
    sendBtn.disabled = promptInput.value.trim().length === 0;
  }
}

function renderSavedMemoryPill(containerEl, savedFacts) {
  if (!containerEl || !savedFacts || savedFacts.length === 0) return;
  const pill = document.createElement('button');
  pill.type = 'button';
  pill.className = 'memory-saved-pill';
  pill.title = `Saved: ${savedFacts.join(' | ')} (Click to view memories)`;
  pill.textContent =
    savedFacts.length > 1 ? `🧠 Saved ${savedFacts.length} to memory` : '🧠 Saved to memory';
  pill.addEventListener('click', openMemoryModal);
  containerEl.appendChild(pill);
}

function appendMessageDOM(role, content, modelLabel = '', isFresh = false, savedMemories = [], msgIndex = null) {
  const row = document.createElement('div');
  row.className = `message-row ${role}`;

  if (role === 'user') {
    row.innerHTML = `<div class="user-bubble">${escapeHtml(content)}</div>`;
    messagesList.appendChild(row);
    scrollToBottom();
    return null;
  } else {
    row.innerHTML = `
      <div class="ai-avatar">🐝</div>
      <div class="ai-body" style="flex:1;min-width:0;">
        <div class="ai-meta">
          <span class="meta-label-text">${escapeHtml(modelLabel)}</span>
          <span class="meta-badges-slot" style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;">
            ${isFresh ? '<span class="fresh-badge">⚡ Fresh Context</span>' : ''}
          </span>
          <button type="button" class="msg-retry-btn" title="Regenerate this response with the currently selected model">↻ Retry</button>
        </div>
        <div class="ai-content">${renderBasicMarkdown(content)}</div>
      </div>
    `;
    const badgesEl = row.querySelector('.meta-badges-slot');
    if (savedMemories.length > 0) {
      renderSavedMemoryPill(badgesEl, savedMemories);
    }
    const retryBtn = row.querySelector('.msg-retry-btn');
    retryBtn.addEventListener('click', () => {
      const idx = typeof msgIndex === 'number' ? msgIndex : chats.find((c) => c.id === activeChatId)?.messages.length - 1;
      if (typeof idx === 'number' && idx >= 0) {
        retryFromMessageIndex(idx);
      }
    });
    messagesList.appendChild(row);
    scrollToBottom();
    return {
      contentEl: row.querySelector('.ai-content'),
      metaEl: row.querySelector('.meta-label-text'),
      badgesEl,
    };
  }
}

function appendHiveComparisonDOM(hiveMsgObj, msgIndex) {
  const grid = document.createElement('div');
  grid.className = 'hive-grid';
  const keptIdx = typeof hiveMsgObj.keptIndex === 'number' ? hiveMsgObj.keptIndex : 0;

  const refs = hiveMsgObj.responses.map((resp, paneIdx) => {
    const isKept = paneIdx === keptIdx;
    const card = document.createElement('div');
    card.className = `hive-card ${isKept ? 'kept' : ''}`;
    card.innerHTML = `
      <div class="hive-card-header">
        <span class="hive-card-title">🐝 ${escapeHtml(resp.label || resp.model)}</span>
        <div style="display:flex;align-items:center;gap:5px;flex-shrink:0;">
          <button type="button" class="msg-retry-btn hive-retry-btn" title="Regenerate this turn">↻ Retry</button>
          <button type="button" class="hive-keep-btn ${isKept ? 'kept' : ''}" title="Use this model's reply as the conversation context for follow-up messages">
            ${isKept ? '★ Kept for Thread' : 'Keep for Thread'}
          </button>
        </div>
      </div>
      <div class="ai-meta" style="margin-bottom:8px;">
        <span class="hive-meta-text">${escapeHtml(resp.model)}</span>
        <span class="hive-badges-slot" style="display:inline-flex;align-items:center;gap:4px;"></span>
      </div>
      <div class="ai-content">${
        resp.isError
          ? `<span style="color:#f28b82;">${escapeHtml(resp.content)}</span>`
          : renderBasicMarkdown(resp.content)
      }</div>
    `;

    const badgesEl = card.querySelector('.hive-badges-slot');
    if (resp.savedMemories && resp.savedMemories.length > 0) {
      renderSavedMemoryPill(badgesEl, resp.savedMemories);
    }

    const hiveRetryBtn = card.querySelector('.hive-retry-btn');
    hiveRetryBtn?.addEventListener('click', () => retryFromMessageIndex(msgIndex));

    const keepBtn = card.querySelector('.hive-keep-btn');
    keepBtn.addEventListener('click', () => {
      const chat = chats.find((c) => c.id === activeChatId);
      if (chat && chat.messages[msgIndex]) {
        chat.messages[msgIndex].keptIndex = paneIdx;
        localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(chats));
      }
      grid.querySelectorAll('.hive-card').forEach((cEl, i) => {
        const active = i === paneIdx;
        cEl.classList.toggle('kept', active);
        const btn = cEl.querySelector('.hive-keep-btn');
        btn.classList.toggle('kept', active);
        btn.textContent = active ? '★ Kept for Thread' : 'Keep for Thread';
      });
    });

    grid.appendChild(card);
    return {
      cardEl: card,
      keepBtn,
      contentEl: card.querySelector('.ai-content'),
      metaEl: card.querySelector('.hive-meta-text'),
      badgesEl,
    };
  });

  messagesList.appendChild(grid);
  scrollToBottom();
  return refs;
}

function scrollToBottom() {
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function renderBasicMarkdown(text) {
  let html = escapeHtml(text);

  // Protect fenced code blocks and inline code first
  const userImages = [];
  html = html.replace(/\[USER_IMAGE:([^\]]+)\]/g, (_, imgSrc) => {
    const token = `@@USERIMAGE_${userImages.length}@@`;
    userImages.push(`<img src="${imgSrc}" alt="Attached image" loading="lazy" />`);
    return token;
  });

  const genAudios = [];
  html = html.replace(/\[GEN_AUDIO:([^|\]]+)\|([^\]]*)\]/g, (_, audioSrc, audioPrompt) => {
    const token = `@@GENAUDIO_${genAudios.length}@@`;
    genAudios.push(
      `<div class="generated-audio-wrap">` +
        `<audio controls preload="metadata" src="${audioSrc}"></audio>` +
        `<div class="generated-image-caption"><strong>Musical Prompt:</strong> ${audioPrompt}</div>` +
        `<div class="generated-image-actions">` +
          `<a href="${audioSrc}" download="apiary-track-${Date.now()}.wav" class="text-btn" style="text-decoration:none;font-size:0.75rem;">↓ Download Audio</a>` +
        `</div>` +
      `</div>`
    );
    return token;
  });

  const genImages = [];
  html = html.replace(/\[GEN_IMAGE:([^|\]]+)\|([^\]]*)\]/g, (_, imgSrc, imgPrompt) => {
    const token = `@@GENIMAGE_${genImages.length}@@`;
    genImages.push(
      `<div class="generated-image-wrap">` +
        `<img src="${imgSrc}" alt="Generated image" loading="lazy" />` +
        `<div class="generated-image-caption"><strong>Prompt:</strong> ${imgPrompt}</div>` +
        `<div class="generated-image-actions">` +
          `<a href="${imgSrc}" download="apiary-image-${Date.now()}.png" class="text-btn" style="text-decoration:none;font-size:0.75rem;">↓ Download Image</a>` +
        `</div>` +
      `</div>`
    );
    return token;
  });

  const codeBlocks = [];
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_, _lang, code) => {
    const token = `@@CODEBLOCK_${codeBlocks.length}@@`;
    codeBlocks.push(`<pre><code>${code.trim()}</code></pre>`);
    return token;
  });

  const inlineCodes = [];
  html = html.replace(/`([^`]+)`/g, (_, code) => {
    const token = `@@INLINECODE_${inlineCodes.length}@@`;
    inlineCodes.push(`<code>${code}</code>`);
    return token;
  });

  // 1. Combined Bold + Italics (handles *_..._*, _*...*_, *_...*_, _*..._*, and ***...*** even with inner single * or _)
  const stripInnerMarkers = (s) => s.replace(/(?<!\\)[*_]/g, '');
  html = html.replace(/\*\*\*([^\n]+?)\*\*\*/g, (_, inner) => `<strong><em>${stripInnerMarkers(inner)}</em></strong>`);
  html = html.replace(/\*_([^\n]+?)_\*/g, (_, inner) => `<strong><em>${stripInnerMarkers(inner)}</em></strong>`);
  html = html.replace(/_\*([^\n]+?)\*_/g, (_, inner) => `<strong><em>${stripInnerMarkers(inner)}</em></strong>`);
  html = html.replace(/\*_([^\n]+?)\*_/g, (_, inner) => `<strong><em>${stripInnerMarkers(inner)}</em></strong>`);
  html = html.replace(/_\*([^\n]+?)_\*/g, (_, inner) => `<strong><em>${stripInnerMarkers(inner)}</em></strong>`);

  // 2. Bold: **word** or _word_
  html = html.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/(^|[\s(>["'—–-])_([^_\n]+?)_(?=$|[\s)<\]"'.,!?;:—–-])/g, '$1<strong>$2</strong>');

  // 3. Italics: *word*
  html = html.replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');

  let rendered = html
    .split('\n\n')
    .map((block) => (block.startsWith('@@CODEBLOCK_') ? block : `<p>${block.replace(/\n/g, '<br>')}</p>`))
    .join('');

  inlineCodes.forEach((snippet, i) => {
    rendered = rendered.replace(`@@INLINECODE_${i}@@`, snippet);
  });
  if (userImages.length > 0) {
    rendered = `<div class="chat-attached-images">${userImages.join('')}</div>` + rendered;
  }
  userImages.forEach((snippet, i) => {
    rendered = rendered.replace(`@@USERIMAGE_${i}@@`, snippet);
  });
  genAudios.forEach((snippet, i) => {
    rendered = rendered.replace(`@@GENAUDIO_${i}@@`, snippet);
  });
  genImages.forEach((snippet, i) => {
    rendered = rendered.replace(`@@GENIMAGE_${i}@@`, snippet);
  });
  codeBlocks.forEach((snippet, i) => {
    rendered = rendered.replace(`@@CODEBLOCK_${i}@@`, snippet);
  });

  return rendered;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Per-chat Markdown export handled via sidebar hover actions

// Modal Events
openSettingsBtn.addEventListener('click', () => {
  renderProviderTabs();
  loadProviderIntoForm(editingProviderId);
  updateMemorySummaryUI();
  settingsModal.classList.remove('hidden');
  autoResizeSystemPrompt();
});
headerKeyStatus.addEventListener('click', () => {
  renderProviderTabs();
  loadProviderIntoForm(editingProviderId);
  updateMemorySummaryUI();
  settingsModal.classList.remove('hidden');
});
closeSettingsBtn.addEventListener('click', () => settingsModal.classList.add('hidden'));

settingsModal.addEventListener('click', (e) => {
  if (e.target === settingsModal) settingsModal.classList.add('hidden');
});

toggleKeyVisibility.addEventListener('click', () => {
  const isPassword = apiKeyInput.type === 'password';
  apiKeyInput.type = isPassword ? 'text' : 'password';
  toggleKeyVisibility.textContent = isPassword ? 'Hide' : 'Show';
});

init();

// ============================================================================
// SMART CONTEXT WINDOW & AUTO-ROLLING SUMMARY (Prevents Input Token Overflow)
// ============================================================================
const CONTEXT_BUDGET_KEY = 'apiary_context_char_budget';
let contextCharBudget = parseInt(localStorage.getItem(CONTEXT_BUDGET_KEY) || '24000', 10);

const contextBudgetSelect = document.getElementById('contextBudgetSelect');
if (contextBudgetSelect) {
  contextBudgetSelect.value = String(contextCharBudget);
  contextBudgetSelect.addEventListener('change', (e) => {
    contextCharBudget = parseInt(e.target.value, 10) || 24000;
    localStorage.setItem(CONTEXT_BUDGET_KEY, String(contextCharBudget));
  });
}

function flattenChatMessagesForApi(chat) {
  const flat = [];
  for (const msg of chat.messages) {
    if (msg.role === 'user') {
      flat.push({ role: 'user', content: msg.content });
    } else if (msg.role === 'assistant') {
      flat.push({ role: 'assistant', content: msg.content });
    } else if (msg.role === 'hive' && Array.isArray(msg.responses) && msg.responses.length > 0) {
      const kept = msg.responses[msg.keptIndex ?? 0] || msg.responses[0];
      if (kept && kept.content) {
        flat.push({ role: 'assistant', content: kept.content });
      }
    }
  }
  return flat;
}

function buildBoundedHistoryMessages(chat) {
  if (!chat || !Array.isArray(chat.messages)) return [];
  const flat = flattenChatMessagesForApi(chat);
  if (flat.length === 0) return [];

  // Always keep the newest message (current user prompt), then walk backwards within budget
  const selected = [];
  let usedChars = 0;

  for (let i = flat.length - 1; i >= 0; i--) {
    const turn = flat[i];
    const len = (turn.content || '').length;
    if (selected.length > 0 && usedChars + len > contextCharBudget) {
      break;
    }
    selected.unshift(turn);
    usedChars += len;
  }

  // Trigger background rolling summary if older turns were trimmed off
  const trimmedCount = flat.length - selected.length;
  if (trimmedCount > 0 && (chat.summarizedTurnCount || 0) < trimmedCount) {
    const droppedTurns = flat.slice(0, trimmedCount);
    compactOlderTurnsInBackground(chat, droppedTurns, trimmedCount);
  }

  return selected;
}

async function compactOlderTurnsInBackground(chat, droppedTurns, totalTrimmedCount, forceAlert = false) {
  if (chat._isSummarizing) return;
  chat._isSummarizing = true;

  try {
    // Prefer currently selected model; fallback to any configured non-Groq or configured provider
    let targetModel = typeof getSelectedModelObj === 'function' ? getSelectedModelObj() : null;
    if (!targetModel || !isProviderConfigured(targetModel.providerId)) {
      targetModel = catalog.find((m) => m.enabled && isProviderConfigured(m.providerId));
    }
    if (!targetModel) {
      if (forceAlert) alert('Connect at least one API provider first to summarize.');
      return;
    }

    const provider = providers[targetModel.providerId];
    const baseUrl = resolveProviderBaseUrl(provider);

    // Keep transcript compact (~4,500 chars max) so even Groq can summarize without hitting TPM limits
    const transcript = droppedTurns
      .slice(-8)
      .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${(m.content || '').slice(0, 500)}`)
      .join('\n');

    const prevSummary = chat.rollingSummary
      ? `Existing summary:\n${chat.rollingSummary.slice(0, 1200)}\n\n`
      : '';
    const summaryPrompt = `${prevSummary}Newer turns to merge:\n${transcript}\n\nWrite a concise 4-6 bullet summary preserving names, character traits, tone, and key facts so the conversation continues seamlessly.`;

    const headers = { 'Content-Type': 'application/json' };
    if (provider.apiKey?.trim()) headers.Authorization = `Bearer ${provider.apiKey.trim()}`;

    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: targetModel.id,
        messages: [
          { role: 'system', content: 'Compress chat history into ultra-concise memory bullets.' },
          { role: 'user', content: summaryPrompt },
        ],
        max_tokens: 280,
        temperature: 0.2,
      }),
    });

    if (!res.ok) {
      const errTxt = await res.text();
      throw new Error(`HTTP ${res.status}: ${errTxt.slice(0, 120)}`);
    }

    const data = await res.json();
    const summaryText = data?.choices?.[0]?.message?.content?.trim();
    if (summaryText) {
      chat.rollingSummary = summaryText;
      chat.summarizedTurnCount = totalTrimmedCount;
      if (typeof saveChats === 'function') saveChats();
      if (forceAlert) {
        alert(`Compressed ${totalTrimmedCount} older turn(s) into a rolling summary!\n\n${summaryText}`);
      }
    }
  } catch (err) {
    if (forceAlert) {
      alert(`Compression error: ${err.message}\n\nTip: Switch Smart Context Window to "Groq Safe (~1.4k tokens)" to immediately trim old turns.`);
    }
  } finally {
    chat._isSummarizing = false;
  }
}

document.getElementById('forceCompressBtn')?.addEventListener('click', async () => {
  const currentChat = chats.find((c) => c.id === activeChatId);
  if (!currentChat || currentChat.messages.length < 3) {
    alert('Open a chat with at least 3 messages first.');
    return;
  }

  // Force budget to Groq Safe (~1.4k tokens) and summarize everything except the last 2 turns
  contextCharBudget = 5500;
  localStorage.setItem(CONTEXT_BUDGET_KEY, '5500');
  const sel = document.getElementById('contextBudgetSelect');
  if (sel) sel.value = '5500';

  const flat = flattenChatMessagesForApi(currentChat);
  const olderTurns = flat.slice(0, Math.max(1, flat.length - 2));
  const btn = document.getElementById('forceCompressBtn');
  if (btn) { btn.disabled = true; btn.textContent = 'Compressing...'; }

  await compactOlderTurnsInBackground(currentChat, olderTurns, olderTurns.length, true);

  if (btn) { btn.disabled = false; btn.textContent = '🗜️ Compress Now'; }
});
// ============================================================================
// TWO-STEP CHAT-TO-IMAGE GENERATION PIPELINE
// ============================================================================
let imageGenModeActive = false;
const imageGenModeBtn = document.getElementById('imageGenModeBtn');
const imageGenBar = document.getElementById('imageGenBar');
const imageModelSelect = document.getElementById('imageModelSelect');

function getSavedImageModels() {
  return catalog.filter((m) => {
    if (!isProviderConfigured(m.providerId)) return false;
    const mod = detectModelModality(m.id);
    return mod.type === 'image';
  });
}

function populateImageModelSelect() {
  if (!imageModelSelect) return;
  const imgModels = getSavedImageModels();
  const prevVal = imageModelSelect.value;
  imageModelSelect.innerHTML = '';

  if (imgModels.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = 'No image models saved (add e.g. flux / sdxl in Settings)';
    imageModelSelect.appendChild(opt);
    return;
  }

  imgModels.forEach((m) => {
    const opt = document.createElement('option');
    opt.value = getEntryKey(m);
    const provName = PROVIDER_PRESETS[m.providerId]?.name || m.providerId;
    opt.textContent = `🎨 ${m.label} (${provName})`;
    imageModelSelect.appendChild(opt);
  });

  if (prevVal && [...imageModelSelect.options].some((o) => o.value === prevVal)) {
    imageModelSelect.value = prevVal;
  }
}

imageGenModeBtn?.addEventListener('click', () => {
  imageGenModeActive = !imageGenModeActive;
  if (imageGenModeActive) {
    if (hiveModeActive) {
      hiveModeActive = false;
      hiveModeBtn.classList.remove('active');
      hiveModeBtn.textContent = '🐝 Hive Mind: Off';
      hiveSelectorBar.classList.add('hidden');
      modelPicker.classList.remove('hidden');
      messagesList.classList.remove('hive-expanded');
    }
    populateImageModelSelect();
    imageGenModeBtn.classList.add('active');
    imageGenModeBtn.textContent = '🎨 Image Gen: On';
    imageGenBar?.classList.remove('hidden');
    promptInput.placeholder = 'Describe the image you want your chat model to craft & generate...';
  } else {
    imageGenModeBtn.classList.remove('active');
    imageGenModeBtn.textContent = '🎨 Image Gen: Off';
    imageGenBar?.classList.add('hidden');
    promptInput.placeholder = 'Ask the hive anything...';
  }
});

promptInput.addEventListener(
  'keydown',
  (e) => {
    if (imageGenModeActive && e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!sendBtn.disabled && !abortController) {
        sendImageGenMessage();
      }
    }
  },
  true
);

sendBtn.addEventListener(
  'click',
  (e) => {
    if (imageGenModeActive && !abortController) {
      e.preventDefault();
      e.stopImmediatePropagation();
      sendImageGenMessage();
    }
  },
  true
);

async function callSingleImageProvider(imgModelObj, craftedPrompt, signal) {
  const imgProvider = providers[imgModelObj.providerId];
  const imgBaseUrl = resolveProviderBaseUrl(imgProvider);

  // Native Pollinations.ai keyless endpoint (loaded via <img> to bypass fetch() CORS)
  if (imgModelObj.providerId === 'pollinations') {
    const modelSlug = imgModelObj.id.replace(/^pollinations\//, '') || 'flux';
    const seed = Math.floor(Math.random() * 1000000);
    const url = `${imgBaseUrl}/prompt/${encodeURIComponent(craftedPrompt)}?model=${encodeURIComponent(modelSlug)}&width=1024&height=1024&seed=${seed}&nologo=true`;
    return await new Promise((resolve, reject) => {
      const testImg = new Image();
      testImg.onload = () => resolve(url);
      testImg.onerror = () => reject(new Error('Pollinations image failed to load'));
      testImg.src = url;
    });
  }

  // Hugging Face Inference direct binary image endpoint
  if (imgModelObj.providerId === 'huggingface') {
    const hfUrl = `https://router.huggingface.co/hf-inference/models/${imgModelObj.id}`;
    const headers = { 'Content-Type': 'application/json' };
    if (imgProvider.apiKey?.trim()) headers.Authorization = `Bearer ${imgProvider.apiKey.trim()}`;
    const res = await fetch(hfUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ inputs: craftedPrompt }),
      signal,
    });
    if (!res.ok) {
      const errTxt = await res.text();
      throw new Error(`Hugging Face HTTP ${res.status}: ${errTxt.slice(0, 120)}`);
    }
    const blob = await res.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Failed to read HF image blob'));
      reader.readAsDataURL(blob);
    });
  }

  // OpenAI-compatible /images/generations (Together AI, OpenAI, Custom, etc.)
  const imgHeaders = { 'Content-Type': 'application/json' };
  if (imgProvider.apiKey?.trim()) imgHeaders.Authorization = `Bearer ${imgProvider.apiKey.trim()}`;

  const imgRes = await fetch(`${imgBaseUrl}/images/generations`, {
    method: 'POST',
    headers: imgHeaders,
    body: JSON.stringify({
      model: imgModelObj.id,
      prompt: craftedPrompt,
      n: 1,
      size: '1024x1024',
      response_format: 'b64_json',
    }),
    signal,
  });

  if (!imgRes.ok) {
    const errTxt = await imgRes.text();
    throw new Error(`${imgProvider.name} HTTP ${imgRes.status}: ${errTxt.slice(0, 140)}`);
  }

  const imgData = await imgRes.json();
  const firstItem = imgData?.data?.[0] || imgData?.result || imgData;
  if (firstItem?.b64_json) return `data:image/png;base64,${firstItem.b64_json}`;
  if (firstItem?.image) {
    return firstItem.image.startsWith('data:') ? firstItem.image : `data:image/png;base64,${firstItem.image}`;
  }
  if (firstItem?.url) return firstItem.url;
  throw new Error(`${imgProvider.name} returned no image payload.`);
}

async function sendImageGenMessage() {
  const userIdea = promptInput.value.trim();
  if (!userIdea) return;

  populateImageModelSelect();
  const allImgModels = getSavedImageModels();
  const selectedKey = imageModelSelect?.value;
  const primaryModel = allImgModels.find((m) => getEntryKey(m) === selectedKey) || allImgModels[0];

  if (!primaryModel) {
    alert('No saved image generation models found.');
    return;
  }

  const chatModelObj = getSelectedModelObj();
  const chatProvider = providers[chatModelObj.providerId];

  if (!isProviderConfigured(chatModelObj.providerId)) {
    alert(`Configure your API key for ${chatProvider.name} first so it can craft the image prompt.`);
    return;
  }

  if (!activeChatId) {
    const newChat = {
      id: Date.now().toString(),
      title: `🎨 ${userIdea.slice(0, 32)}${userIdea.length > 32 ? '...' : ''}`,
      messages: [],
    };
    chats.unshift(newChat);
    activeChatId = newChat.id;
  }

  const currentChat = chats.find((c) => c.id === activeChatId);
  currentChat.messages.push({ role: 'user', content: userIdea });
  saveChats();

  welcomeScreen.classList.add('hidden');
  appendMessageDOM('user', userIdea);

  promptInput.value = '';
  autoResizeTextarea();
  setGeneratingState(true);

  const primaryProvName = PROVIDER_PRESETS[primaryModel.providerId]?.name || primaryModel.providerId;
  let metaDisplay = `${chatProvider.name} (${chatModelObj.label}) → 🎨 ${primaryProvName} (${primaryModel.label})`;
  const expectedAiIndex = currentChat.messages.length;
  const aiRowObj = appendMessageDOM('assistant', 'Step 1/2: Crafting detailed image prompt...', metaDisplay, false, [], expectedAiIndex);
  const aiContentEl = aiRowObj.contentEl;
  const aiMetaEl = aiRowObj.metaEl;

  abortController = new AbortController();

  try {
    const chatBaseUrl = resolveProviderBaseUrl(chatProvider);
    const chatHeaders = { 'Content-Type': 'application/json' };
    if (chatProvider.apiKey?.trim()) chatHeaders.Authorization = `Bearer ${chatProvider.apiKey.trim()}`;

    const memoryHint = userMemories.length > 0
      ? `\nRelevant user/character memory context (use only if relevant):\n${userMemories.map((m) => `- ${m.text}`).join('\n')}`
      : '';

    const promptCraftRes = await fetch(`${chatBaseUrl}/chat/completions`, {
      method: 'POST',
      headers: chatHeaders,
      body: JSON.stringify({
        model: chatModelObj.id,
        messages: [
          {
            role: 'system',
            content:
              'You are an expert visual prompt engineer. Rewrite the user request into a single vivid, detailed image-generation prompt (subject, composition, lighting, style, colors, camera/art medium). Output ONLY the final prompt text with no quotes, markdown, or commentary.' +
              memoryHint,
          },
          { role: 'user', content: userIdea },
        ],
        max_tokens: 260,
        temperature: 0.7,
      }),
      signal: abortController.signal,
    });

    if (!promptCraftRes.ok) {
      const errTxt = await promptCraftRes.text();
      throw new Error(`Prompt rewrite failed (HTTP ${promptCraftRes.status}): ${errTxt.slice(0, 140)}`);
    }

    const craftData = await promptCraftRes.json();
    const craftedPrompt =
      craftData?.choices?.[0]?.message?.content?.trim().replace(/^["']|["']$/g, '') || userIdea;

    // Build ordered fallback queue: primary selected model first, then other configured image backups
    const fallbackQueue = [
      primaryModel,
      ...allImgModels.filter((m) => getEntryKey(m) !== getEntryKey(primaryModel)),
    ];

    let finalImageSrc = '';
    let usedModel = primaryModel;
    const errors = [];

    for (let i = 0; i < fallbackQueue.length; i++) {
      const candidate = fallbackQueue[i];
      const candProvName = PROVIDER_PRESETS[candidate.providerId]?.name || candidate.providerId;
      const attemptLabel = i === 0
        ? `Step 2/2: Generating image with **${candidate.label}** (${candProvName})...`
        : `Primary failed (${errors[errors.length - 1]}). Trying backup **${candidate.label}** (${candProvName})...`;

      aiContentEl.innerHTML = renderBasicMarkdown(`${attemptLabel}\n\n> *${craftedPrompt}*`);
      scrollToBottom();

      try {
        finalImageSrc = await callSingleImageProvider(candidate, craftedPrompt, abortController.signal);
        if (finalImageSrc) {
          usedModel = candidate;
          break;
        }
      } catch (err) {
        if (err.name === 'AbortError') throw err;
        errors.push(`${candProvName}: ${err.message}`);
      }
    }

    if (!finalImageSrc) {
      throw new Error(`All image providers failed:\n${errors.join(' | ')}`);
    }

    const usedProvName = PROVIDER_PRESETS[usedModel.providerId]?.name || usedModel.providerId;
    metaDisplay = `${chatProvider.name} (${chatModelObj.label}) → 🎨 ${usedProvName} (${usedModel.label})`;
    if (aiMetaEl) aiMetaEl.textContent = metaDisplay;

    const storedMarkdown = `[GEN_IMAGE:${finalImageSrc}|${craftedPrompt.replace(/\|/g, '-').replace(/\]/g, ')')}]`;
    aiContentEl.innerHTML = renderBasicMarkdown(storedMarkdown);

    currentChat.messages.push({
      role: 'assistant',
      content: storedMarkdown,
      model: metaDisplay,
      fresh: false,
      savedMemories: [],
    });
    saveChats();
  } catch (err) {
    if (err.name === 'AbortError') {
      aiContentEl.innerHTML = renderBasicMarkdown('*(Image generation stopped)*');
    } else {
      aiContentEl.innerHTML = `<span style="color:#f28b82;">Error: ${escapeHtml(err.message)}</span>`;
    }
  } finally {
    abortController = null;
    setGeneratingState(false);
    scrollToBottom();
  }
}
// ============================================================================
// VISION IMAGE ATTACHMENTS (Upload, Paste, Drag & Drop + Multimodal Bridge)
// ============================================================================
let pendingVisionAttachments = []; // [{ name, dataUrl }]
const visionPreviewStrip = document.getElementById('visionPreviewStrip');
const visionFileInput = document.getElementById('visionFileInput');
const attachImageBtn = document.getElementById('attachImageBtn');

function compressImageFileToDataUrl(file, maxDim = 1280, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const outType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outType, quality));
      };
      img.onerror = () => reject(new Error('Could not decode image file.'));
      img.src = ev.target.result;
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

function renderVisionPreviewStrip() {
  if (!visionPreviewStrip) return;
  if (pendingVisionAttachments.length === 0) {
    visionPreviewStrip.innerHTML = '';
    visionPreviewStrip.classList.add('hidden');
    if (attachImageBtn) attachImageBtn.textContent = '📎 Image';
    return;
  }

  visionPreviewStrip.classList.remove('hidden');
  if (attachImageBtn) attachImageBtn.textContent = `📎 Image (${pendingVisionAttachments.length})`;

  visionPreviewStrip.innerHTML = pendingVisionAttachments
    .map(
      (att, idx) =>
        `<div class="vision-thumb-card">` +
          `<img src="${att.dataUrl}" alt="${escapeHtml(att.name)}" />` +
          `<span class="vision-thumb-meta">${escapeHtml(att.name)}</span>` +
          `<button type="button" class="vision-thumb-remove" data-remove-idx="${idx}" title="Remove image">✕</button>` +
        `</div>`
    )
    .join('');

  visionPreviewStrip.querySelectorAll('[data-remove-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const removeIdx = parseInt(btn.getAttribute('data-remove-idx'), 10);
      pendingVisionAttachments.splice(removeIdx, 1);
      renderVisionPreviewStrip();
      updateSendButtonState();
    });
  });
}

async function handleIncomingImageFiles(fileList) {
  const files = Array.from(fileList || []).filter((f) => f.type && f.type.startsWith('image/'));
  if (files.length === 0) return;

  for (const file of files.slice(0, 4)) {
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      pendingVisionAttachments.push({ name: file.name || 'pasted-image.png', dataUrl });
    } catch (err) {
      alert(`Image attachment error: ${err.message}`);
    }
  }

  renderVisionPreviewStrip();
  if (!promptInput.value.trim()) {
    promptInput.value = 'Describe what you see in this image.';
    autoResizeTextarea();
  }
  updateSendButtonState();
}

attachImageBtn?.addEventListener('click', () => visionFileInput?.click());
visionFileInput?.addEventListener('change', (e) => {
  handleIncomingImageFiles(e.target.files);
  e.target.value = '';
});

promptInput.addEventListener('paste', (e) => {
  const items = e.clipboardData?.items;
  if (!items) return;
  const imageFiles = [];
  for (const item of items) {
    if (item.type.startsWith('image/')) {
      const file = item.getAsFile();
      if (file) imageFiles.push(file);
    }
  }
  if (imageFiles.length > 0) {
    e.preventDefault();
    handleIncomingImageFiles(imageFiles);
  }
});

const composerBoxEl = document.querySelector('.composer-box');
composerBoxEl?.addEventListener('dragover', (e) => {
  e.preventDefault();
  composerBoxEl.style.borderColor = '#8ab4f8';
});
composerBoxEl?.addEventListener('dragleave', () => {
  composerBoxEl.style.borderColor = '';
});
composerBoxEl?.addEventListener('drop', (e) => {
  e.preventDefault();
  composerBoxEl.style.borderColor = '';
  if (e.dataTransfer?.files?.length) {
    handleIncomingImageFiles(e.dataTransfer.files);
  }
});

// Intercept /chat/completions to attach multimodal image_url parts & inject [USER_IMAGE:...] into saved user turns
(function installVisionMultimodalBridge() {
  const prevFetch = window.fetch.bind(window);
  window.fetch = async function (input, init = {}) {
    const url = typeof input === 'string' ? input : input?.url || '';
    if (
      url.endsWith('/chat/completions') &&
      init &&
      typeof init.body === 'string' &&
      pendingVisionAttachments.length > 0
    ) {
      try {
        const parsed = JSON.parse(init.body);
        if (Array.isArray(parsed.messages) && parsed.messages.length > 0) {
          // Find the final user message and upgrade its content to multimodal array
          for (let i = parsed.messages.length - 1; i >= 0; i--) {
            if (parsed.messages[i].role === 'user') {
              const rawText =
                typeof parsed.messages[i].content === 'string'
                  ? parsed.messages[i].content.replace(/\[USER_IMAGE:[^\]]+\]\s*/g, '').trim()
                  : 'Analyze this image.';
              const parts = [{ type: 'text', text: rawText || 'Analyze this image.' }];
              pendingVisionAttachments.forEach((att) => {
                parts.push({ type: 'image_url', image_url: { url: att.dataUrl } });
              });
              parsed.messages[i].content = parts;
              break;
            }
          }

          // Persist thumbnail markers onto the latest user message in active chat
          const currentChat = chats.find((c) => c.id === activeChatId);
          if (currentChat && Array.isArray(currentChat.messages)) {
            for (let j = currentChat.messages.length - 1; j >= 0; j--) {
              if (currentChat.messages[j].role === 'user') {
                const markers = pendingVisionAttachments.map((a) => `[USER_IMAGE:${a.dataUrl}]`).join(' ');
                if (!currentChat.messages[j].content.includes('[USER_IMAGE:')) {
                  currentChat.messages[j].content = `${markers}\n${currentChat.messages[j].content}`;
                  saveChats();
                  // Also render thumbnails immediately in the DOM bubble
                  const userBubbles = messagesList.querySelectorAll('.message-row.user .message-content');
                  const lastBubble = userBubbles[userBubbles.length - 1];
                  if (lastBubble && !lastBubble.querySelector('.chat-attached-images')) {
                    lastBubble.innerHTML = renderBasicMarkdown(currentChat.messages[j].content);
                  }
                }
                break;
              }
            }
          }

          // Clear pending queue once dispatched
          pendingVisionAttachments = [];
          renderVisionPreviewStrip();

          init = Object.assign({}, init, { body: JSON.stringify(parsed) });
        }
      } catch (_e) {
        // Fallback to original body if JSON parsing fails
      }
    }
    return prevFetch(input, init);
  };
})();

// ============================================================================
// TWO-STEP CHAT-TO-MUSIC GENERATION PIPELINE
// ============================================================================
let musicGenModeActive = false;
const musicGenModeBtn = document.getElementById('musicGenModeBtn');
const musicGenBar = document.getElementById('musicGenBar');
const musicModelSelect = document.getElementById('musicModelSelect');

function getSavedMusicModels() {
  const audioRegex = /(music|audio|lyria|suno|udio|ace-step|riffusion|yue|diffrhythm|heartmula|eleven|bark|tortoise|tts|speech)/i;
  return catalog.filter((m) => {
    if (!isProviderConfigured(m.providerId)) return false;
    const mod = detectModelModality(m.id);
    return mod.type === 'audio' || audioRegex.test(m.id) || audioRegex.test(m.label);
  });
}

function populateMusicModelSelect() {
  if (!musicModelSelect) return;
  const musicModels = getSavedMusicModels();
  const prevVal = musicModelSelect.value;
  musicModelSelect.innerHTML = '';

  if (musicModels.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = 'No music models saved (add e.g. facebook/musicgen-small in Settings)';
    musicModelSelect.appendChild(opt);
    return;
  }

  musicModels.forEach((m) => {
    const opt = document.createElement('option');
    opt.value = getEntryKey(m);
    const provName = PROVIDER_PRESETS[m.providerId]?.name || m.providerId;
    opt.textContent = `🎵 ${m.label} (${provName})`;
    musicModelSelect.appendChild(opt);
  });

  if (prevVal && [...musicModelSelect.options].some((o) => o.value === prevVal)) {
    musicModelSelect.value = prevVal;
  }
}

musicGenModeBtn?.addEventListener('click', () => {
  musicGenModeActive = !musicGenModeActive;
  if (musicGenModeActive) {
    if (hiveModeActive) {
      hiveModeActive = false;
      hiveModeBtn.classList.remove('active');
      hiveModeBtn.textContent = '🐝 Hive Mind: Off';
      hiveSelectorBar.classList.add('hidden');
      modelPicker.classList.remove('hidden');
      messagesList.classList.remove('hive-expanded');
    }
    if (typeof imageGenModeActive !== 'undefined' && imageGenModeActive) {
      imageGenModeActive = false;
      imageGenModeBtn?.classList.remove('active');
      if (imageGenModeBtn) imageGenModeBtn.textContent = '🎨 Image Gen: Off';
      imageGenBar?.classList.add('hidden');
    }
    populateMusicModelSelect();
    musicGenModeBtn.classList.add('active');
    musicGenModeBtn.textContent = '🎵 Music Gen: On';
    musicGenBar?.classList.remove('hidden');
    promptInput.placeholder = 'Describe the song, mood, genre, or instruments you want to generate...';
  } else {
    musicGenModeBtn.classList.remove('active');
    musicGenModeBtn.textContent = '🎵 Music Gen: Off';
    musicGenBar?.classList.add('hidden');
    promptInput.placeholder = 'Ask the hive anything...';
  }
});

promptInput.addEventListener(
  'keydown',
  (e) => {
    if (musicGenModeActive && e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!sendBtn.disabled && !abortController) {
        sendMusicGenMessage();
      }
    }
  },
  true
);

sendBtn.addEventListener(
  'click',
  (e) => {
    if (musicGenModeActive && !abortController) {
      e.preventDefault();
      e.stopImmediatePropagation();
      sendMusicGenMessage();
    }
  },
  true
);

async function callSingleMusicProvider(musicModelObj, musicalPrompt, signal) {
  const provider = providers[musicModelObj.providerId];
  const baseUrl = resolveProviderBaseUrl(provider);

  // 1. Hugging Face Inference binary audio endpoint (MusicGen, Bark, etc.)
  if (musicModelObj.providerId === 'huggingface') {
    const hfUrl = `https://router.huggingface.co/hf-inference/models/${musicModelObj.id}`;
    const headers = { 'Content-Type': 'application/json' };
    if (provider.apiKey?.trim()) headers.Authorization = `Bearer ${provider.apiKey.trim()}`;
    const res = await fetch(hfUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ inputs: musicalPrompt }),
      signal,
    });
    if (!res.ok) {
      const errTxt = await res.text();
      throw new Error(`Hugging Face HTTP ${res.status}: ${errTxt.slice(0, 140)}`);
    }
    const blob = await res.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Failed to decode audio blob'));
      reader.readAsDataURL(blob);
    });
  }

  // 2. OpenAI-compatible audio endpoint (/audio/speech or /audio/generations)
  const headers = { 'Content-Type': 'application/json' };
  if (provider.apiKey?.trim()) headers.Authorization = `Bearer ${provider.apiKey.trim()}`;

  const endpoint = /tts|speech/i.test(musicModelObj.id) ? '/audio/speech' : '/audio/generations';
  const bodyPayload =
    endpoint === '/audio/speech'
      ? { model: musicModelObj.id, input: musicalPrompt, voice: 'alloy' }
      : { model: musicModelObj.id, prompt: musicalPrompt };

  const res = await fetch(`${baseUrl}${endpoint}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(bodyPayload),
    signal,
  });

  if (!res.ok) {
    const errTxt = await res.text();
    throw new Error(`${provider.name} HTTP ${res.status}: ${errTxt.slice(0, 140)}`);
  }

  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('audio/') || contentType.includes('octet-stream')) {
    const blob = await res.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Failed to read audio stream'));
      reader.readAsDataURL(blob);
    });
  }

  const data = await res.json();
  const item = data?.data?.[0] || data?.result || data;
  if (item?.b64_json) return `data:audio/wav;base64,${item.b64_json}`;
  if (item?.audio) return item.audio.startsWith('data:') ? item.audio : `data:audio/wav;base64,${item.audio}`;
  if (item?.url) return item.url;
  throw new Error(`${provider.name} returned no playable audio data.`);
}

async function sendMusicGenMessage() {
  const userIdea = promptInput.value.trim();
  if (!userIdea) return;

  populateMusicModelSelect();
  const allMusicModels = getSavedMusicModels();
  const selectedKey = musicModelSelect?.value;
  const primaryModel = allMusicModels.find((m) => getEntryKey(m) === selectedKey) || allMusicModels[0];

  if (!primaryModel) {
    alert('No saved music/audio generation models found on a connected provider.\n\nOpen Settings → add e.g. facebook/musicgen-small under Hugging Face (with a free hf_... token) or a custom audio endpoint.');
    return;
  }

  const chatModelObj = getSelectedModelObj();
  const chatProvider = providers[chatModelObj.providerId];

  if (!isProviderConfigured(chatModelObj.providerId)) {
    alert(`Configure your API key for ${chatProvider.name} first so it can compose the musical prompt.`);
    return;
  }

  if (!activeChatId) {
    const newChat = {
      id: Date.now().toString(),
      title: `🎵 ${userIdea.slice(0, 32)}${userIdea.length > 32 ? '...' : ''}`,
      messages: [],
    };
    chats.unshift(newChat);
    activeChatId = newChat.id;
  }

  const currentChat = chats.find((c) => c.id === activeChatId);
  currentChat.messages.push({ role: 'user', content: userIdea });
  saveChats();

  welcomeScreen.classList.add('hidden');
  appendMessageDOM('user', userIdea);

  promptInput.value = '';
  autoResizeTextarea();
  setGeneratingState(true);

  const primaryProvName = PROVIDER_PRESETS[primaryModel.providerId]?.name || primaryModel.providerId;
  let metaDisplay = `${chatProvider.name} (${chatModelObj.label}) → 🎵 ${primaryProvName} (${primaryModel.label})`;
  const expectedAiIndex = currentChat.messages.length;
  const aiRowObj = appendMessageDOM('assistant', 'Step 1/2: Composing musical production prompt...', metaDisplay, false, [], expectedAiIndex);
  const aiContentEl = aiRowObj.contentEl;
  const aiMetaEl = aiRowObj.metaEl;

  abortController = new AbortController();

  try {
    const chatBaseUrl = resolveProviderBaseUrl(chatProvider);
    const chatHeaders = { 'Content-Type': 'application/json' };
    if (chatProvider.apiKey?.trim()) chatHeaders.Authorization = `Bearer ${chatProvider.apiKey.trim()}`;

    const promptCraftRes = await fetch(`${chatBaseUrl}/chat/completions`, {
      method: 'POST',
      headers: chatHeaders,
      body: JSON.stringify({
        model: chatModelObj.id,
        messages: [
          {
            role: 'system',
            content:
              'You are an expert music producer and audio prompt engineer. Rewrite the user request into a concise, vivid text-to-music prompt specifying genre, tempo/BPM, lead instruments, rhythm, atmosphere, and production style. Output ONLY the final prompt text with no quotes or commentary.',
          },
          { role: 'user', content: userIdea },
        ],
        max_tokens: 200,
        temperature: 0.7,
      }),
      signal: abortController.signal,
    });

    if (!promptCraftRes.ok) {
      const errTxt = await promptCraftRes.text();
      throw new Error(`Prompt composition failed (HTTP ${promptCraftRes.status}): ${errTxt.slice(0, 140)}`);
    }

    const craftData = await promptCraftRes.json();
    const musicalPrompt =
      craftData?.choices?.[0]?.message?.content?.trim().replace(/^["']|["']$/g, '') || userIdea;

    const fallbackQueue = [
      primaryModel,
      ...allMusicModels.filter((m) => getEntryKey(m) !== getEntryKey(primaryModel)),
    ];

    let finalAudioSrc = '';
    let usedModel = primaryModel;
    const errors = [];

    for (let i = 0; i < fallbackQueue.length; i++) {
      const candidate = fallbackQueue[i];
      const candProvName = PROVIDER_PRESETS[candidate.providerId]?.name || candidate.providerId;
      const attemptLabel = i === 0
        ? `Step 2/2: Generating audio with **${candidate.label}** (${candProvName})...`
        : `Primary failed (${errors[errors.length - 1]}). Trying backup **${candidate.label}** (${candProvName})...`;

      aiContentEl.innerHTML = renderBasicMarkdown(`${attemptLabel}\n\n> *${musicalPrompt}*`);
      scrollToBottom();

      try {
        finalAudioSrc = await callSingleMusicProvider(candidate, musicalPrompt, abortController.signal);
        if (finalAudioSrc) {
          usedModel = candidate;
          break;
        }
      } catch (err) {
        if (err.name === 'AbortError') throw err;
        errors.push(`${candProvName}: ${err.message}`);
      }
    }

    if (!finalAudioSrc) {
      throw new Error(`All audio providers failed:\n${errors.join(' | ')}`);
    }

    const usedProvName = PROVIDER_PRESETS[usedModel.providerId]?.name || usedModel.providerId;
    metaDisplay = `${chatProvider.name} (${chatModelObj.label}) → 🎵 ${usedProvName} (${usedModel.label})`;
    if (aiMetaEl) aiMetaEl.textContent = metaDisplay;

    const storedMarkdown = `[GEN_AUDIO:${finalAudioSrc}|${musicalPrompt.replace(/\|/g, '-').replace(/\]/g, ')')}]`;
    aiContentEl.innerHTML = renderBasicMarkdown(storedMarkdown);

    currentChat.messages.push({
      role: 'assistant',
      content: storedMarkdown,
      model: metaDisplay,
      fresh: false,
      savedMemories: [],
    });
    saveChats();
  } catch (err) {
    if (err.name === 'AbortError') {
      aiContentEl.innerHTML = renderBasicMarkdown('*(Music generation stopped)*');
    } else {
      aiContentEl.innerHTML = `<span style="color:#f28b82;">Error: ${escapeHtml(err.message)}</span>`;
    }
  } finally {
    abortController = null;
    setGeneratingState(false);
    scrollToBottom();
  }
}
// ============================================================================
// COMPACT '+' TOOLS MENU & ALL-IN-ONE FILE / PDF / CODE / IMAGE IMPORTER
// ============================================================================
let pendingFileAttachments = []; // [{ name, ext, content, sizeLabel }]

const plusToolsBtn = document.getElementById('plusToolsBtn');
const plusToolsMenu = document.getElementById('plusToolsMenu');
const plusToolsWrapper = document.getElementById('plusToolsWrapper');
const activeModeChip = document.getElementById('activeModeChip');

const menuImportFilesBtn = document.getElementById('menuImportFilesBtn');
const menuHiveToggle = document.getElementById('menuHiveToggle');
const menuImageGenToggle = document.getElementById('menuImageGenToggle');
const menuMusicGenToggle = document.getElementById('menuMusicGenToggle');

const menuHiveState = document.getElementById('menuHiveState');
const menuImageGenState = document.getElementById('menuImageGenState');
const menuMusicGenState = document.getElementById('menuMusicGenState');

function closePlusToolsMenu() {
  plusToolsMenu?.classList.add('hidden');
  plusToolsBtn?.classList.remove('open');
  plusToolsBtn?.setAttribute('aria-expanded', 'false');
}

function syncPlusToolsUI() {
  const hiveOn = Boolean(typeof hiveModeActive !== 'undefined' && hiveModeActive);
  const imgOn = Boolean(typeof imageGenModeActive !== 'undefined' && imageGenModeActive);
  const musicOn = Boolean(typeof musicGenModeActive !== 'undefined' && musicGenModeActive);

  if (menuHiveState) {
    menuHiveState.textContent = hiveOn ? 'On' : 'Off';
    menuHiveState.classList.toggle('on', hiveOn);
  }
  if (menuImageGenState) {
    menuImageGenState.textContent = imgOn ? 'On' : 'Off';
    menuImageGenState.classList.toggle('on', imgOn);
  }
  if (menuMusicGenState) {
    menuMusicGenState.textContent = musicOn ? 'On' : 'Off';
    menuMusicGenState.classList.toggle('on', musicOn);
  }

  if (activeModeChip) {
    if (hiveOn) {
      activeModeChip.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/></svg> Hive Mind ✕';
      activeModeChip.classList.remove('hidden');
    } else if (imgOn) {
      activeModeChip.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg> Image Studio ✕';
      activeModeChip.classList.remove('hidden');
    } else if (musicOn) {
      activeModeChip.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg> Music Studio ✕';
      activeModeChip.classList.remove('hidden');
    } else {
      activeModeChip.classList.add('hidden');
    }
  }
}

plusToolsBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = !plusToolsMenu.classList.contains('hidden');
  if (isOpen) {
    closePlusToolsMenu();
  } else {
    syncPlusToolsUI();
    plusToolsMenu.classList.remove('hidden');
    plusToolsBtn.classList.add('open');
    plusToolsBtn.setAttribute('aria-expanded', 'true');
  }
});

document.addEventListener('click', (e) => {
  if (plusToolsWrapper && !plusToolsWrapper.contains(e.target)) {
    closePlusToolsMenu();
  }
});



menuHiveToggle?.addEventListener('click', () => {
  hiveModeBtn?.click();
  syncPlusToolsUI();
  closePlusToolsMenu();
});

menuImageGenToggle?.addEventListener('click', () => {
  imageGenModeBtn?.click();
  syncPlusToolsUI();
  closePlusToolsMenu();
});

menuMusicGenToggle?.addEventListener('click', () => {
  musicGenModeBtn?.click();
  syncPlusToolsUI();
  closePlusToolsMenu();
});

activeModeChip?.addEventListener('click', () => {
  if (typeof hiveModeActive !== 'undefined' && hiveModeActive) hiveModeBtn?.click();
  if (typeof imageGenModeActive !== 'undefined' && imageGenModeActive) imageGenModeBtn?.click();
  if (typeof musicGenModeActive !== 'undefined' && musicGenModeActive) musicGenModeBtn?.click();
  syncPlusToolsUI();
});

// Extract text from .pdf files in the browser using PDF.js
async function extractTextFromPdfFile(file) {
  const arrayBuffer = await file.arrayBuffer();
  if (window.pdfjsLib) {
    if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    }
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const pageTexts = [];
    const maxPages = Math.min(pdf.numPages, 30);
    for (let p = 1; p <= maxPages; p++) {
      const page = await pdf.getPage(p);
      const tc = await page.getTextContent();
      const str = tc.items.map((it) => it.str).join(' ');
      if (str.trim()) pageTexts.push(`[Page ${p}]\n${str.trim()}`);
    }
    if (pdf.numPages > maxPages) {
      pageTexts.push(`\n[...Truncated after ${maxPages} of ${pdf.numPages} pages...]`);
    }
    return pageTexts.join('\n\n') || '(No extractable text found in PDF)';
  }
  throw new Error('PDF.js library did not load — check internet connection and refresh.');
}

function renderAllAttachmentsStrip() {
  if (!visionPreviewStrip) return;
  const totalCount = pendingVisionAttachments.length + pendingFileAttachments.length;
  if (totalCount === 0) {
    visionPreviewStrip.innerHTML = '';
    visionPreviewStrip.classList.add('hidden');
    return;
  }

  visionPreviewStrip.classList.remove('hidden');
  const imgCards = pendingVisionAttachments
    .map(
      (att, idx) =>
        `<div class="vision-thumb-card">` +
          `<img src="${att.dataUrl}" alt="${escapeHtml(att.name)}" />` +
          `<span class="vision-thumb-meta">${escapeHtml(att.name)}</span>` +
          `<button type="button" class="vision-thumb-remove" data-remove-img="${idx}" title="Remove image">✕</button>` +
        `</div>`
    )
    .join('');

  const fileCards = pendingFileAttachments
    .map(
      (f, idx) =>
        `<div class="vision-thumb-card">` +
          `<div class="file-thumb-badge">${escapeHtml(f.ext || 'FILE')}</div>` +
          `<span class="vision-thumb-meta" title="${escapeHtml(f.name)}">${escapeHtml(f.name)}</span>` +
          `<button type="button" class="vision-thumb-remove" data-remove-file="${idx}" title="Remove file">✕</button>` +
        `</div>`
    )
    .join('');

  visionPreviewStrip.innerHTML = imgCards + fileCards;

  visionPreviewStrip.querySelectorAll('[data-remove-img]').forEach((btn) => {
    btn.addEventListener('click', () => {
      pendingVisionAttachments.splice(parseInt(btn.getAttribute('data-remove-img'), 10), 1);
      renderAllAttachmentsStrip();
      updateSendButtonState();
    });
  });

  visionPreviewStrip.querySelectorAll('[data-remove-file]').forEach((btn) => {
    btn.addEventListener('click', () => {
      pendingFileAttachments.splice(parseInt(btn.getAttribute('data-remove-file'), 10), 1);
      renderAllAttachmentsStrip();
      updateSendButtonState();
    });
  });
}

async function handleAllInOneFiles(fileList) {
  const files = Array.from(fileList || []);
  if (files.length === 0) return;

  for (const file of files.slice(0, 6)) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    try {
      if (file.type && file.type.startsWith('image/')) {
        const dataUrl = await compressImageFileToDataUrl(file);
        pendingVisionAttachments.push({ name: file.name || 'image.png', dataUrl });
      } else if (ext === 'pdf' || file.type === 'application/pdf') {
        const pdfText = await extractTextFromPdfFile(file);
        pendingFileAttachments.push({
          name: file.name,
          ext: 'PDF',
          content: pdfText.slice(0, 45000),
        });
      } else {
        // Read .js, .html, .css, .json, .md, .txt, .py, .csv, etc. as UTF-8 text
        const text = await file.text();
        pendingFileAttachments.push({
          name: file.name,
          ext: ext || 'TXT',
          content: text.slice(0, 45000),
        });
      }
    } catch (err) {
      alert(`Could not import "${file.name}": ${err.message}`);
    }
  }

  renderAllAttachmentsStrip();
  if (!promptInput.value.trim()) {
    promptInput.value =
      pendingFileAttachments.length > 0
        ? `Review and help me with the attached file(s): ${pendingFileAttachments.map((f) => f.name).join(', ')}`
        : 'Describe what you see in this image.';
    autoResizeTextarea();
  }
  updateSendButtonState();
}

// Re-bind file input & drop zone to All-in-One importer
if (visionFileInput) {
  const freshFileInput = visionFileInput.cloneNode(true);
  visionFileInput.parentNode.replaceChild(freshFileInput, visionFileInput);
  freshFileInput.addEventListener('change', (e) => {
    handleAllInOneFiles(e.target.files);
    e.target.value = '';
  });
  menuImportFilesBtn?.addEventListener('click', () => {
    closePlusToolsMenu();
    freshFileInput.click();
  });
}

composerBoxEl?.addEventListener(
  'drop',
  (e) => {
    if (e.dataTransfer?.files?.length) {
      e.preventDefault();
      e.stopImmediatePropagation();
      composerBoxEl.style.borderColor = '';
      handleAllInOneFiles(e.dataTransfer.files);
    }
  },
  true
);

// Inject attached code/text/PDF files into outgoing chat requests automatically
(function installAllInOneFileImporter() {
  const prevFetch = window.fetch.bind(window);
  window.fetch = async function (input, init = {}) {
    const url = typeof input === 'string' ? input : input?.url || '';
    if (
      url.endsWith('/chat/completions') &&
      init &&
      typeof init.body === 'string' &&
      pendingFileAttachments.length > 0
    ) {
      try {
        const parsed = JSON.parse(init.body);
        if (Array.isArray(parsed.messages) && parsed.messages.length > 0) {
          const fileBlock = pendingFileAttachments
            .map((f) => `--- Attached File: ${f.name} ---\n\`\`\`${f.ext.toLowerCase()}\n${f.content}\n\`\`\``)
            .join('\n\n');

          for (let i = parsed.messages.length - 1; i >= 0; i--) {
            if (parsed.messages[i].role === 'user') {
              if (typeof parsed.messages[i].content === 'string') {
                parsed.messages[i].content = `${fileBlock}\n\n${parsed.messages[i].content}`;
              } else if (Array.isArray(parsed.messages[i].content)) {
                const textPart = parsed.messages[i].content.find((p) => p.type === 'text');
                if (textPart) textPart.text = `${fileBlock}\n\n${textPart.text}`;
              }
              break;
            }
          }

          // Persist clean file attachment summary in saved chat history
          const currentChat = chats.find((c) => c.id === activeChatId);
          if (currentChat && Array.isArray(currentChat.messages)) {
            for (let j = currentChat.messages.length - 1; j >= 0; j--) {
              if (currentChat.messages[j].role === 'user') {
                const badges = pendingFileAttachments.map((f) => `📄 ${f.name}`).join(' • ');
                if (!currentChat.messages[j].content.startsWith('📄 ')) {
                  currentChat.messages[j].content = `${badges}\n\n${currentChat.messages[j].content}`;
                  saveChats();
                }
                break;
              }
            }
          }

          pendingFileAttachments = [];
          renderAllAttachmentsStrip();
          init = Object.assign({}, init, { body: JSON.stringify(parsed) });
        }
      } catch (_e) {}
    }
    return prevFetch(input, init);
  };
})();
// ============================================================================
// FIX SEND BUTTON STATE & USER-ACTIVATION FILE CHOOSER
// ============================================================================
function updateSendButtonState() {
  if (!sendBtn) return;
  if (typeof abortController !== 'undefined' && abortController) {
    sendBtn.disabled = false;
    return;
  }
  const hasText = Boolean(promptInput && promptInput.value.trim().length > 0);
  const hasImages = Array.isArray(pendingVisionAttachments) && pendingVisionAttachments.length > 0;
  const hasFiles = Array.isArray(pendingFileAttachments) && pendingFileAttachments.length > 0;
  sendBtn.disabled = !(hasText || hasImages || hasFiles);
}

promptInput?.addEventListener('input', updateSendButtonState);

// Re-bind menuImportFilesBtn cleanly with direct synchronous user activation
(function bindSingleFileImporterTrigger() {
  const btn = document.getElementById('menuImportFilesBtn');
  if (!btn) return;
  const cleanBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(cleanBtn, btn);
  cleanBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closePlusToolsMenu();
    const inputEl = document.getElementById('visionFileInput');
    if (inputEl) inputEl.click();
  });
})();

// ============================================================================
// SMART SCROLLING DURING GENERATION + FLOATING SCROLL-TO-BOTTOM ARROW
// ============================================================================
(function installSmartScrollController() {
  const scrollContainer =
    document.getElementById('chatContainer') ||
    document.querySelector('.chat-container') ||
    messagesList?.parentElement;
  const scrollBtn = document.getElementById('scrollToBottomBtn');
  if (!scrollContainer) return;

  let userPinnedBottom = true;
  const BOTTOM_THRESHOLD_PX = 90;

  function isNearBottom() {
    const distanceFromBottom =
      scrollContainer.scrollHeight - scrollContainer.scrollTop - scrollContainer.clientHeight;
    return distanceFromBottom <= BOTTOM_THRESHOLD_PX;
  }

  function refreshScrollArrowVisibility() {
    if (!scrollBtn) return;
    const hasOverflow = scrollContainer.scrollHeight > scrollContainer.clientHeight + 120;
    if (hasOverflow && !isNearBottom()) {
      scrollBtn.classList.remove('hidden');
    } else {
      scrollBtn.classList.add('hidden');
    }
  }

  scrollContainer.addEventListener(
    'wheel',
    (e) => {
      if (e.deltaY < 0) {
        userPinnedBottom = false;
      }
    },
    { passive: true }
  );

  scrollContainer.addEventListener(
    'touchmove',
    () => {
      if (!isNearBottom()) {
        userPinnedBottom = false;
      }
    },
    { passive: true }
  );

  scrollContainer.addEventListener(
    'scroll',
    () => {
      if (isNearBottom()) {
        userPinnedBottom = true;
      } else {
        userPinnedBottom = false;
      }
      refreshScrollArrowVisibility();
    },
    { passive: true }
  );

  scrollBtn?.addEventListener('click', () => {
    userPinnedBottom = true;
    scrollContainer.scrollTo({
      top: scrollContainer.scrollHeight,
      behavior: 'smooth',
    });
    setTimeout(refreshScrollArrowVisibility, 250);
  });

  window.scrollToBottom = function (force = false) {
    if (force) {
      userPinnedBottom = true;
    }
    if (userPinnedBottom) {
      scrollContainer.scrollTop = scrollContainer.scrollHeight;
    }
    refreshScrollArrowVisibility();
  };

  promptInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      userPinnedBottom = true;
    }
  });
  sendBtn?.addEventListener('click', () => {
    userPinnedBottom = true;
  });
})();
// ============================================================================
// RELOAD-SAFE IMAGE ATTACHMENTS, BASE64 PROTECTION & PERSISTED ERRORS
// ============================================================================
(function installReloadSafeMediaAndErrors() {
  // 1. Wrap renderBasicMarkdown so base64 data URIs & [API_ERROR:...] are extracted BEFORE *italic*/_bold_ parsing
  if (typeof window.renderBasicMarkdown === 'function') {
    const baseMarkdownFn = window.renderBasicMarkdown;
    window.renderBasicMarkdown = function (rawText) {
      if (!rawText) return '';
      let text = String(rawText);

      // Render persisted API errors cleanly
      const apiErrMatch = text.match(/^\[API_ERROR:([\s\S]*)\]$/);
      if (apiErrMatch) {
        return `<div class="persisted-error-box">${escapeHtml(apiErrMatch[1])}</div>`;
      }

      // Extract any [USER_IMAGE:data:...] tokens BEFORE markdown formatting can corrupt base64 '_' or '*'
      const extractedUserImgs = [];
      text = text.replace(/\[USER_IMAGE:(data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+|https?:\/\/[^\]]+)\]/g, (_, src) => {
        extractedUserImgs.push(src);
        return '';
      });

      // Extract [GEN_IMAGE:data:...|prompt] BEFORE markdown formatting can corrupt base64
      const extractedGenImgs = [];
      text = text.replace(/\[GEN_IMAGE:(data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+|https?:\/\/[^|\]]+)\|([^\]]*)\]/g, (_, src, prompt) => {
        const token = `@@SAFEGENIMG_${extractedGenImgs.length}@@`;
        extractedGenImgs.push(
          `<div class="generated-image-wrap">` +
            `<img src="${src}" alt="Generated image" loading="lazy" />` +
            `<div class="generated-image-caption"><strong>Prompt:</strong> ${escapeHtml(prompt)}</div>` +
            `<div class="generated-image-actions">` +
              `<a href="${src}" download="apiary-image-${Date.now()}.png" class="text-btn" style="text-decoration:none;font-size:0.75rem;">↓ Download Image</a>` +
            `</div>` +
          `</div>`
        );
        return token;
      });

      // Extract [GEN_AUDIO:data:...|prompt] BEFORE markdown formatting
      const extractedGenAudios = [];
      text = text.replace(/\[GEN_AUDIO:(data:audio\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+|https?:\/\/[^|\]]+)\|([^\]]*)\]/g, (_, src, prompt) => {
        const token = `@@SAFEGENAUD_${extractedGenAudios.length}@@`;
        extractedGenAudios.push(
          `<div class="generated-audio-wrap">` +
            `<audio controls preload="metadata" src="${src}"></audio>` +
            `<div class="generated-image-caption"><strong>Musical Prompt:</strong> ${escapeHtml(prompt)}</div>` +
            `<div class="generated-image-actions">` +
              `<a href="${src}" download="apiary-track-${Date.now()}.wav" class="text-btn" style="text-decoration:none;font-size:0.75rem;">↓ Download Audio</a>` +
            `</div>` +
          `</div>`
        );
        return token;
      });

      let html = baseMarkdownFn(text.trim());

      if (extractedUserImgs.length > 0) {
        const galleryHtml =
          `<div class="user-msg-attachments">` +
          extractedUserImgs.map((src) => `<img src="${src}" alt="Sent image" loading="lazy" />`).join('') +
          `</div>`;
        html = galleryHtml + html;
      }

      extractedGenImgs.forEach((snippet, idx) => {
        html = html.replace(`@@SAFEGENIMG_${idx}@@`, snippet);
      });
      extractedGenAudios.forEach((snippet, idx) => {
        html = html.replace(`@@SAFEGENAUD_${idx}@@`, snippet);
      });

      return html;
    };
  }

  // 2. Wrap appendMessageDOM so structured msg.images / msg.files always render both on send and on reload
  if (typeof window.appendMessageDOM === 'function') {
    const origAppend = window.appendMessageDOM;
    window.appendMessageDOM = function (role, content, modelName = '', isFresh = false, savedMemories = [], msgIndex = null) {
      const rowObj = origAppend(role, content, modelName, isFresh, savedMemories, msgIndex);
      if (role === 'user' && rowObj && rowObj.contentEl) {
        const currentChat = chats.find((c) => c.id === activeChatId);
        const msgObj =
          currentChat && Array.isArray(currentChat.messages)
            ? msgIndex !== null && currentChat.messages[msgIndex]
              ? currentChat.messages[msgIndex]
              : currentChat.messages[currentChat.messages.length - 1]
            : null;

        if (msgObj && Array.isArray(msgObj.images) && msgObj.images.length > 0) {
          if (!rowObj.contentEl.querySelector('.user-msg-attachments')) {
            const gallery = document.createElement('div');
            gallery.className = 'user-msg-attachments';
            msgObj.images.forEach((img) => {
              const imgEl = document.createElement('img');
              imgEl.src = img.dataUrl || img;
              imgEl.alt = img.name || 'Sent image';
              imgEl.loading = 'lazy';
              gallery.appendChild(imgEl);
            });
            rowObj.contentEl.insertBefore(gallery, rowObj.contentEl.firstChild);
          }
        }
      }
      return rowObj;
    };
  }

  // 3. Intercept saveChats() to attach any queued vision images onto the latest user message BEFORE DOM renders
  if (typeof window.saveChats === 'function') {
    const origSaveChats = window.saveChats;
    window.saveChats = function () {
      const currentChat = chats.find((c) => c.id === activeChatId);
      if (
        currentChat &&
        Array.isArray(currentChat.messages) &&
        currentChat.messages.length > 0 &&
        Array.isArray(pendingVisionAttachments) &&
        pendingVisionAttachments.length > 0
      ) {
        const lastMsg = currentChat.messages[currentChat.messages.length - 1];
        if (lastMsg && lastMsg.role === 'user' && !lastMsg.images) {
          lastMsg.images = pendingVisionAttachments.map((a) => ({
            name: a.name,
            dataUrl: a.dataUrl,
          }));
        }
      }
      return origSaveChats();
    };
  }

  // 4. Clean up any legacy corrupted [USER_IMAGE:...] strings in existing saved chats on load
  if (Array.isArray(chats)) {
    let repaired = false;
    chats.forEach((chat) => {
      if (!Array.isArray(chat.messages)) return;
      chat.messages.forEach((m) => {
        if (m.role === 'user' && typeof m.content === 'string' && m.content.includes('[USER_IMAGE:')) {
          const foundImgs = [];
          m.content = m.content
            .replace(/\[USER_IMAGE:(data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+)\]\s*/g, (_, dataUrl) => {
              foundImgs.push({ name: 'attached-image', dataUrl });
              return '';
            })
            .trim();
          if (foundImgs.length > 0 && !m.images) {
            m.images = foundImgs;
          }
          repaired = true;
        }
      });
    });
    if (repaired && typeof window.saveChats === 'function') {
      window.saveChats();
    }
  }
})();
// ============================================================================
// CLOUDFLARE WORKERS AI URL, AUTH & ERROR DIAGNOSTIC GUARD
// ============================================================================
(function installCloudflareDiagnosticGuard() {
  // Ensure Cloudflare preset retains exact Workers AI OpenAI-compatible URL & Account ID flag
  if (typeof PROVIDER_PRESETS !== 'undefined' && PROVIDER_PRESETS.cloudflare) {
    PROVIDER_PRESETS.cloudflare.defaultUrl = 'https://api.cloudflare.com/client/v4/accounts/{accountId}/ai/v1';
    PROVIDER_PRESETS.cloudflare.requiresAccountId = true;
  }

  const prevFetch = window.fetch.bind(window);
  window.fetch = async function (input, init = {}) {
    const url = typeof input === 'string' ? input : input?.url || '';
    if (!url.includes('api.cloudflare.com/client/v4/accounts/')) {
      return prevFetch(input, init);
    }

    // Catch unreplaced {accountId} before browser throws a network error
    if (url.includes('%7BaccountId%7D') || url.includes('{accountId}')) {
      throw new Error('Cloudflare Account ID is not set. Open Settings → Cloudflare and enter your Account ID.');
    }

    // Trim accidental whitespace from Authorization Bearer token
    if (init && init.headers) {
      const h = new Headers(init.headers);
      const auth = h.get('Authorization');
      if (auth) {
        h.set('Authorization', 'Bearer ' + auth.replace(/^Bearer\s+/i, '').trim());
      }
      init = Object.assign({}, init, { headers: h });
    }

    // Ensure Cloudflare model IDs include @cf/ or @hf/ namespace if user entered short name
    if (init && typeof init.body === 'string') {
      try {
        const bodyObj = JSON.parse(init.body);
        if (bodyObj.model && !bodyObj.model.startsWith('@')) {
          if (/^qwen/i.test(bodyObj.model)) {
            bodyObj.model = `@cf/qwen/${bodyObj.model}`;
          } else if (/^llama/i.test(bodyObj.model)) {
            bodyObj.model = `@cf/meta/${bodyObj.model}`;
          }
          init = Object.assign({}, init, { body: JSON.stringify(bodyObj) });
        }
      } catch (_e) {}
    }

    const res = await prevFetch(input, init);

    // If Cloudflare returns an error status, surface its exact JSON error code/message
    if (!res.ok) {
      const clone = res.clone();
      let detail = '';
      try {
        const errJson = await clone.json();
        const firstErr = errJson?.errors?.[0];
        if (firstErr) {
          detail = ` [Code ${firstErr.code}: ${firstErr.message}]`;
        } else if (errJson?.error?.message) {
          detail = ` [${errJson.error.message}]`;
        }
      } catch (_e) {
        detail = ` [${(await clone.text()).slice(0, 160)}]`;
      }
      throw new Error(`Cloudflare HTTP ${res.status}${detail}`);
    }

    return res;
  };
})();
// ============================================================================
// OPTIONAL CLOUDFLARE WORKER CORS PROXY BRIDGE
// ============================================================================
(function installWorkerProxyBridge() {
  const prevFetch = window.fetch.bind(window);
  window.fetch = async function (input, init = {}) {
    const url = typeof input === 'string' ? input : input?.url || '';
    // If user set a *.workers.dev URL as a provider's Base URL, forward the target path cleanly
    if (url.includes('.workers.dev') && !url.includes('?target=')) {
      return prevFetch(url, init);
    }
    return prevFetch(input, init);
  };
})();
// ============================================================================
// ONE-CLICK CORS WORKER PROXY TOGGLE (Cloudflare + SambaNova + Hugging Face)
// ============================================================================
(function installMultiProviderWorkerToggle() {
  const WORKER_FLAG_KEY = 'apiary_worker_proxy_enabled_v1';
  const WORKER_URL_KEY = 'apiary_worker_proxy_url_v1';
  const DEFAULT_WORKER_URL = 'https://apiary-cors.app2013.workers.dev';

  function getWorkerBase() {
    return (localStorage.getItem(WORKER_URL_KEY) || DEFAULT_WORKER_URL).trim().replace(/\/+$/, '');
  }

  function isWorkerEnabled() {
    return localStorage.getItem(WORKER_FLAG_KEY) === 'true';
  }

  function applyWorkerUrlsToProviders(enable) {
    const workerBase = getWorkerBase();
    localStorage.setItem(WORKER_FLAG_KEY, enable ? 'true' : 'false');
    localStorage.setItem(WORKER_URL_KEY, workerBase);

    if (typeof providers !== 'object' || !providers) return;

    const map = {
      cloudflare: {
        direct: 'https://api.cloudflare.com/client/v4/accounts/{accountId}/ai/v1',
        proxy: `${workerBase}/client/v4/accounts/{accountId}/ai/v1`,
      },
      sambanova: {
        direct: 'https://api.sambanova.ai/v1',
        proxy: `${workerBase}/sambanova/v1`,
      },
      huggingface: {
        direct: 'https://router.huggingface.co/v1',
        proxy: `${workerBase}/hf/v1`,
      },
    };

    Object.entries(map).forEach(([pid, urls]) => {
      if (providers[pid]) {
        providers[pid].baseUrl = enable ? urls.proxy : urls.direct;
      }
      if (typeof PROVIDER_PRESETS !== 'undefined' && PROVIDER_PRESETS[pid]) {
        PROVIDER_PRESETS[pid].defaultUrl = enable ? urls.proxy : urls.direct;
      }
    });

    if (typeof saveProviders === 'function') {
      saveProviders();
    }

    // Update visible Base URL input in Settings modal if open on one of those tabs
    const baseUrlInput = document.getElementById('providerBaseUrlInput');
    const activeTab = document.querySelector('.provider-tab.active');
    const activePid = activeTab?.getAttribute('data-provider');
    if (baseUrlInput && activePid && map[activePid]) {
      baseUrlInput.value = enable ? map[activePid].proxy : map[activePid].direct;
    }
  }

  // Re-apply saved preference on page load so presets stay synced
  if (isWorkerEnabled()) {
    applyWorkerUrlsToProviders(true);
  }

  // Route direct Hugging Face image/music inference calls through /hf/ when Worker toggle is ON
  const prevFetch = window.fetch.bind(window);
  window.fetch = async function (input, init = {}) {
    let url = typeof input === 'string' ? input : input?.url || '';
    if (isWorkerEnabled() && url.startsWith('https://router.huggingface.co/')) {
      const workerBase = getWorkerBase();
      url = url.replace('https://router.huggingface.co/', `${workerBase}/hf/`);
      if (typeof input === 'string') {
        input = url;
      }
    }
    return prevFetch(input, init);
  };

  // Inject the toggle card inside the Settings modal automatically
  function injectWorkerToggleIntoSettings() {
    const modalBody =
      document.querySelector('#settingsModal .modal-body') ||
      document.getElementById('providerSettingsForm') ||
      document.getElementById('providerBaseUrlInput')?.closest('div')?.parentElement;

    if (!modalBody || document.getElementById('workerProxyBox')) return;

    const box = document.createElement('div');
    box.id = 'workerProxyBox';
    box.className = 'worker-proxy-box';
    box.innerHTML =
      `<div class="worker-proxy-row">` +
        `<div>` +
          `<strong style="font-size:0.86rem;color:#a8c7fa;">CORS Worker Bridge (Cloudflare + SambaNova + Hugging Face)</strong>` +
          `<div style="font-size:0.74rem;color:var(--text-secondary);">Routes all 3 CORS-blocked APIs through your Cloudflare Worker in one click.</div>` +
        `</div>` +
        `<button type="button" id="toggleWorkerProxyBtn" class="header-hive-pill" style="font-weight:600;"></button>` +
      `</div>` +
      `<input type="text" id="workerProxyUrlInput" class="worker-proxy-input" placeholder="https://apiary-cors.app2013.workers.dev" />`;

    modalBody.insertBefore(box, modalBody.firstChild);

    const toggleBtn = document.getElementById('toggleWorkerProxyBtn');
    const urlInput = document.getElementById('workerProxyUrlInput');
    urlInput.value = getWorkerBase();

    function refreshBtnLabel() {
      const on = isWorkerEnabled();
      toggleBtn.textContent = on ? 'Worker Bridge: ON (All 3 Connected)' : 'Worker Bridge: OFF (Direct URLs)';
      toggleBtn.classList.toggle('active', on);
    }
    refreshBtnLabel();

    urlInput.addEventListener('change', () => {
      localStorage.setItem(WORKER_URL_KEY, urlInput.value.trim() || DEFAULT_WORKER_URL);
      if (isWorkerEnabled()) {
        applyWorkerUrlsToProviders(true);
      }
    });

    toggleBtn.addEventListener('click', () => {
      localStorage.setItem(WORKER_URL_KEY, urlInput.value.trim() || DEFAULT_WORKER_URL);
      const nextState = !isWorkerEnabled();
      applyWorkerUrlsToProviders(nextState);
      refreshBtnLabel();
    });
  }

  // Run on startup and whenever Settings button is clicked
  injectWorkerToggleIntoSettings();
  document.getElementById('openSettingsBtn')?.addEventListener('click', () => {
    setTimeout(injectWorkerToggleIntoSettings, 20);
  });
})();
// ============================================================================
// CLEAN UP RAW HTML GATEWAY ERRORS (524 / 502 / 504) IN ERROR BUBBLES
// ============================================================================
(function installHtmlErrorSanitizer() {
  function cleanErrorString(str) {
    if (typeof str !== 'string') return str;
    if (str.includes('<!DOCTYPE html') || str.includes('<html')) {
      const titleMatch = str.match(/<title>([^<]+)<\/title>/i);
      const codeMatch = str.match(/Error code (\d{3})/i) || str.match(/HTTP (\d{3})/i);
      const title = titleMatch ? titleMatch[1].trim() : 'Upstream Gateway Timeout';
      const code = codeMatch ? codeMatch[1] : '524';
      return `HTTP ${code}: ${title} — The upstream API server took too long to respond (>100s). Try a smaller/faster model or retry in a moment.`;
    }
    return str;
  }

  if (typeof window.renderBasicMarkdown === 'function') {
    const prevRender = window.renderBasicMarkdown;
    window.renderBasicMarkdown = function (rawText) {
      return prevRender(cleanErrorString(rawText));
    };
  }
})();
// ============================================================================
// PUTER.JS RELIABILITY UPGRADE (Keyless Auth, Live Models & Reload-Safe Images)
// ============================================================================
(function installPuterReliabilityUpgrade() {
  // 1. Ensure isProviderConfigured() always treats keyless providers (Puter) as connected
  if (typeof window.isProviderConfigured === 'function') {
    const origIsConfigured = window.isProviderConfigured;
    window.isProviderConfigured = function (providerId) {
      if (typeof PROVIDER_PRESETS !== 'undefined' && PROVIDER_PRESETS[providerId]?.noKeyRequired) {
        return true;
      }
      return origIsConfigured(providerId);
    };
  }

  // 2. Helper to ensure user is signed into Puter before making AI calls
  async function ensurePuterSignedIn() {
    if (!window.puter) {
      throw new Error('Puter.js SDK did not load. Check if an ad-blocker is blocking js.puter.com.');
    }
    if (window.puter.auth && typeof window.puter.auth.isSignedIn === 'function') {
      if (!window.puter.auth.isSignedIn()) {
        await window.puter.auth.signIn();
      }
    }
  }

  // 3. Convert any HTMLImageElement / blob: URL from puter.ai.txt2img into reload-safe base64
  async function imageElementToDataUrl(imgEl) {
    if (!imgEl || !imgEl.src) throw new Error('Puter returned no image.');
    if (imgEl.src.startsWith('data:')) return imgEl.src;

    await new Promise((resolve, reject) => {
      if (imgEl.complete && imgEl.naturalWidth > 0) return resolve();
      imgEl.onload = () => resolve();
      imgEl.onerror = () => reject(new Error('Failed to load Puter generated image.'));
    });

    const canvas = document.createElement('canvas');
    canvas.width = imgEl.naturalWidth || 1024;
    canvas.height = imgEl.naturalHeight || 1024;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(imgEl, 0, 0);
    return canvas.toDataURL('image/png');
  }

  // 4. Upgrade Puter fetch bridge & image generator with auth check + error surfacing
  const prevFetch = window.fetch.bind(window);
  window.fetch = async function (input, init = {}) {
    const url = typeof input === 'string' ? input : input?.url || '';
    if (!url.startsWith('https://puter.local/v1')) {
      return prevFetch(input, init);
    }

    try {
      await ensurePuterSignedIn();

      if (url.endsWith('/models')) {
        let modelList = [];
        if (window.puter.ai && typeof window.puter.ai.listModels === 'function') {
          const live = await window.puter.ai.listModels();
          if (Array.isArray(live)) {
            modelList = live.map((m) => ({ id: typeof m === 'string' ? m : m.id || m.name })).filter((m) => m.id);
          }
        }
        if (modelList.length === 0) {
          modelList = [
            { id: 'gpt-4o-mini' },
            { id: 'gpt-4o' },
            { id: 'claude-sonnet-4' },
            { id: 'gemini-2.5-flash' },
            { id: 'deepseek-chat' },
          ];
        }
        return new Response(JSON.stringify({ data: modelList }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }

            if (url.endsWith('/chat/completions')) {
        const payload = init.body ? JSON.parse(init.body) : {};
        requestedModelName = payload.model || 'Aria';
        const engine = await getLoadedAriaEngine(requestedModelName);

        const rawMessages = Array.isArray(payload.messages) ? payload.messages : [];
        // Keep only the last 4 turns so single-thread CPU prompt prefill finishes in ~1 second
        const recentTurns = rawMessages
          .filter((m) => m.role === 'user' || m.role === 'assistant')
          .slice(-4)
          .map((m) => ({
            role: m.role,
            content: (Array.isArray(m.content)
              ? m.content.map((p) => p.text || '').join('\n')
              : String(m.content || '')
            ).slice(0, 600),
          }));

                const cleanMessages = [
          {
            role: 'system',
            content: 'You are Aria, a witty, chill AI friend in Apiary. Reply directly in 1-2 fun sentences with 1-2 emojis.',
          },
          { role: 'user', content: 'hey aria, say hi!' },
          { role: 'assistant', content: 'Hey! Ready whenever you are—what are we building today? ✨' },
          ...recentTurns,
        ];

        const temp = typeof payload.temperature === 'number' ? Math.min(Math.max(payload.temperature, 0.55), 0.78) : 0.68;
        const maxTokens = Math.min(payload.max_tokens || 200, 240);
        const sampling = {
          temp,
          top_p: 0.92,
          penalty_repeat: 1.15,
        };

        const prompt = formatChatMLFallback(cleanMessages);
        const wantsStream = payload.stream !== false;

        if (wantsStream) {
          const encoder = new TextEncoder();
          let sentLength = 0;

          const sseStream = new ReadableStream({
            async start(controller) {
              const sendChunk = (text) => {
                if (!text) return;
                const packet = JSON.stringify({
                  id: 'aria-local-' + Date.now(),
                  object: 'chat.completion.chunk',
                  choices: [{ index: 0, delta: { content: text }, finish_reason: null }],
                });
                controller.enqueue(encoder.encode(`data: ${packet}\n\n`));
              };

              try {
                updateAriaBanner(true, `${requestedModelName} is typing...`, 99, false);
                const result = await engine.createCompletion(prompt, {
                  nPredict: maxTokens,
                  sampling,
                  stopTokens: ['<|im_end|>', '<|endoftext|>'],
                  onNewToken: (_token, _piece, currentText) => {
                    let cleanSoFar = String(currentText || '')
                      .replace(/<\|im_end\|>/g, '')
                      .replace(/<\|endoftext\|>/g, '');
                    // Hold back incomplete multi-byte emoji sequences (\uFFFD) until the next token completes them
                    while (cleanSoFar.endsWith('\uFFFD')) {
                      cleanSoFar = cleanSoFar.slice(0, -1);
                    }
                    if (cleanSoFar.length > sentLength) {
                      const delta = cleanSoFar.slice(sentLength);
                      sentLength = cleanSoFar.length;
                      sendChunk(delta);
                    }
                  },
                });

                const finalRaw =
                  typeof result === 'string'
                    ? result
                    : result?.text || result?.content || '';
                const finalClean = String(finalRaw)
                  .replace(/<\|im_end\|>/g, '')
                  .replace(/<\|endoftext\|>/g, '');

                if (finalClean.length > sentLength) {
                  sendChunk(finalClean.slice(sentLength));
                } else if (sentLength === 0) {
                  sendChunk('Hey! I am right here on your CPU—what is on your mind?');
                }

                controller.enqueue(
                  encoder.encode(
                    `data: ${JSON.stringify({
                      choices: [{ index: 0, delta: {}, finish_reason: 'stop' }],
                    })}\n\ndata: [DONE]\n\n`
                  )
                );
              } catch (streamErr) {
                sendChunk(`\n[Aria error: ${streamErr?.message || streamErr}]`);
                controller.enqueue(encoder.encode('data: [DONE]\n\n'));
              } finally {
                updateAriaBanner(false, '', 100, false);
                controller.close();
              }
            },
          });

          return new Response(sseStream, {
            status: 200,
            headers: {
              'Content-Type': 'text/event-stream; charset=utf-8',
              'Cache-Control': 'no-cache',
            },
          });
        }

        // Non-streaming fallback
        updateAriaBanner(true, `${requestedModelName} is thinking on CPU...`, 99, false);
        const result = await engine.createCompletion(prompt, {
          nPredict: maxTokens,
          sampling,
          stopTokens: ['<|im_end|>', '<|endoftext|>'],
        });
        updateAriaBanner(false, '', 100, false);

        const rawText =
          typeof result === 'string'
            ? result
            : result?.text ||
              result?.choices?.[0]?.message?.content ||
              result?.choices?.[0]?.delta?.content ||
              result?.content ||
              '';
        const replyText =
          String(rawText)
            .replace(/<\|im_end\|>/g, '')
            .replace(/<\|endoftext\|>/g, '')
            .trim() || 'Hey! I am awake on your CPU—what is on your mind?';

        return new Response(
          JSON.stringify({
            choices: [{ message: { role: 'assistant', content: replyText } }],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
    } catch (err) {
      const msg = err?.message || err?.error || String(err);
      return new Response(
        JSON.stringify({ error: { message: `Puter.js: ${msg}` } }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return prevFetch(input, init);
  };

  // Expose helper globally for Image Studio
  window.generatePuterBase64Image = async function (prompt, modelSlug) {
    await ensurePuterSignedIn();
    const opts = modelSlug && modelSlug !== 'flux' ? { model: modelSlug } : {};
    const imgEl = await window.puter.ai.txt2img(prompt, opts);
    return await imageElementToDataUrl(imgEl);
  };
})();





// ============================================================================
// PUTER.JS POPUP TOGGLE IN SETTINGS (Default: OFF to stop annoying popups)
// ============================================================================
(function installPuterPopupToggle() {
  const PUTER_POPUP_KEY = 'apiary_puter_popups_enabled_v1';

  // Default to false (OFF) so Puter stops popping up windows until toggled ON
  if (localStorage.getItem(PUTER_POPUP_KEY) === null) {
    localStorage.setItem(PUTER_POPUP_KEY, 'false');
  }

  function arePuterPopupsEnabled() {
    return localStorage.getItem(PUTER_POPUP_KEY) === 'true';
  }

  // Intercept window.open so Puter.js SDK cannot open login/verification popups when OFF
  const origWindowOpen = window.open.bind(window);
  window.open = function (url, target, features) {
    const urlStr = String(url || '');
    if (!arePuterPopupsEnabled() && urlStr.includes('puter.com')) {
      console.info('[Apiary] Blocked Puter.js popup (toggle in Settings -> Puter.js Popups):', urlStr);
      return null;
    }
    return origWindowOpen(url, target, features);
  };

  // Also intercept https://puter.local/v1 calls when popups are OFF and user isn't signed in
  const prevFetch = window.fetch.bind(window);
  window.fetch = async function (input, init = {}) {
    const url = typeof input === 'string' ? input : input?.url || '';
    if (url.startsWith('https://puter.local/v1') && !arePuterPopupsEnabled()) {
      const signedIn = Boolean(window.puter?.auth?.isSignedIn?.());
      if (url.endsWith('/models')) {
        return new Response(
          JSON.stringify({
            data: [
              { id: 'gpt-4o-mini' },
              { id: 'gpt-4o' },
              { id: 'claude-sonnet-4' },
              { id: 'gemini-2.5-flash' },
              { id: 'deepseek-chat' },
            ],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (!signedIn) {
        return new Response(
          JSON.stringify({
            error: {
              message: 'Puter.js popups are turned OFF in Settings. Enable "Puter.js Popups" in Settings if you want to sign in to Puter.',
            },
          }),
          { status: 401, headers: { 'Content-Type': 'application/json' } }
        );
      }
    }
    return prevFetch(input, init);
  };

  function injectPuterPopupSetting() {
    const modalBody =
      document.querySelector('#settingsModal .modal-body') ||
      document.getElementById('workerProxyBox')?.parentElement ||
      document.getElementById('providerBaseUrlInput')?.closest('div')?.parentElement;

    if (!modalBody || document.getElementById('puterPopupToggleBox')) return;

    const box = document.createElement('div');
    box.id = 'puterPopupToggleBox';
    box.className = 'worker-proxy-box';
    box.innerHTML =
      `<div class="worker-proxy-row">` +
        `<div>` +
          `<strong style="font-size:0.86rem;color:#a8c7fa;">Puter.js Login & Verification Popups</strong>` +
          `<div style="font-size:0.74rem;color:var(--text-secondary);">Turn OFF to stop Puter.js from opening auth or phone-verification popup windows.</div>` +
        `</div>` +
        `<button type="button" id="togglePuterPopupsBtn" class="header-hive-pill" style="font-weight:600;"></button>` +
      `</div>`;

    const workerBox = document.getElementById('workerProxyBox');
    if (workerBox && workerBox.nextSibling) {
      modalBody.insertBefore(box, workerBox.nextSibling);
    } else {
      modalBody.insertBefore(box, modalBody.firstChild);
    }

    const btn = document.getElementById('togglePuterPopupsBtn');
    function refreshLabel() {
      const enabled = arePuterPopupsEnabled();
      btn.textContent = enabled ? 'Puter Popups: ON' : 'Puter Popups: OFF';
      btn.classList.toggle('active', enabled);
    }
    refreshLabel();

    btn.addEventListener('click', () => {
      const next = !arePuterPopupsEnabled();
      localStorage.setItem(PUTER_POPUP_KEY, next ? 'true' : 'false');
      refreshLabel();
    });
  }

  injectPuterPopupSetting();
  document.getElementById('openSettingsBtn')?.addEventListener('click', () => {
    setTimeout(injectPuterPopupSetting, 20);
  });
})();



// ============================================================================
// APIARY BUILT-IN PROVIDER -> ARIA LOCAL CPU MODELS (CDN + Local GGUF Picker)
// ============================================================================
(function installApiaryBuiltInProvider() {
  const CACHE_NAME = 'apiary-aria-gguf-v1';
  const inMemoryModelBlobs = new Map();
  const ARIA_MODELS = [
    {
      id: 'Aria',
      name: 'Aria (Tiny • ~92 MB • Fastest CPU)',
      fileName: 'SmolLM2-135M-Instruct-Q4_K_M.gguf',
      urls: [
        'https://huggingface.co/bartowski/SmolLM2-135M-Instruct-GGUF/resolve/main/SmolLM2-135M-Instruct-Q4_K_M.gguf',
        'https://hf.co/bartowski/SmolLM2-135M-Instruct-GGUF/resolve/main/SmolLM2-135M-Instruct-Q4_K_M.gguf',
        'https://hf-mirror.com/bartowski/SmolLM2-135M-Instruct-GGUF/resolve/main/SmolLM2-135M-Instruct-Q4_K_M.gguf',
      ],
    },
    {
      id: 'Aria-Balanced',
      name: 'Aria-Balanced (~229 MB • Better Flow)',
      fileName: 'SmolLM2-360M-Instruct-Q4_K_M.gguf',
      urls: [
        'https://huggingface.co/bartowski/SmolLM2-360M-Instruct-GGUF/resolve/main/SmolLM2-360M-Instruct-Q4_K_M.gguf',
        'https://hf.co/bartowski/SmolLM2-360M-Instruct-GGUF/resolve/main/SmolLM2-360M-Instruct-Q4_K_M.gguf',
        'https://hf-mirror.com/bartowski/SmolLM2-360M-Instruct-GGUF/resolve/main/SmolLM2-360M-Instruct-Q4_K_M.gguf',
      ],
    },
    {
      id: 'Aria-Creative',
      name: 'Aria-Creative (~398 MB • Smartest)',
      fileName: 'Qwen2.5-0.5B-Instruct-Q4_K_M.gguf',
      urls: [
        'https://huggingface.co/bartowski/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/Qwen2.5-0.5B-Instruct-Q4_K_M.gguf',
        'https://hf.co/bartowski/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/Qwen2.5-0.5B-Instruct-Q4_K_M.gguf',
        'https://hf-mirror.com/bartowski/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/Qwen2.5-0.5B-Instruct-Q4_K_M.gguf',
      ],
    },
  ];

  function buildFormattedAriaModels() {
    let sampleEntry = null;
    if (typeof providers === 'object' && providers) {
      for (const p of Object.values(providers)) {
        if (p && p.id !== 'apiary' && Array.isArray(p.models) && p.models.length > 0) {
          sampleEntry = p.models[0];
          break;
        }
      }
    }
    if (typeof sampleEntry === 'string') {
      return ARIA_MODELS.map((m) => m.id);
    }
    return ARIA_MODELS.map((m) => ({
      id: m.id,
      name: m.name,
      price: '$0/1M',
      free: true,
      isChat: true,
    }));
  }

  if (typeof PROVIDER_PRESETS !== 'undefined') {
    delete PROVIDER_PRESETS.aria;
    PROVIDER_PRESETS.apiary = {
      id: 'apiary',
      name: 'Apiary',
      defaultUrl: 'https://apiary.local/v1',
      placeholder: 'No API key needed — runs 100% locally on your CPU',
      keyPlaceholder: 'No API key needed — runs 100% locally on your CPU',
      noKeyRequired: true,
      defaultModels: buildFormattedAriaModels(),
    };
  }

  if (typeof providers === 'object' && providers) {
    if (providers.aria) delete providers.aria;
    const formattedModels = buildFormattedAriaModels();
    if (!providers.apiary) {
      providers.apiary = {
        id: 'apiary',
        name: 'Apiary',
        baseUrl: 'https://apiary.local/v1',
        apiKey: '',
        enabled: true,
        models: formattedModels,
      };
    } else {
      providers.apiary.name = 'Apiary';
      providers.apiary.baseUrl = 'https://apiary.local/v1';
      providers.apiary.enabled = true;
      const existing = Array.isArray(providers.apiary.models) ? providers.apiary.models : [];
      const hasValidAria = existing.some((m) => (typeof m === 'string' ? m : m?.id) === 'Aria');
      if (!hasValidAria || typeof existing[0] === 'string') {
        providers.apiary.models = formattedModels;
      }
    }

    if (typeof saveProviders === 'function') saveProviders();
    if (typeof renderModelSelector === 'function') renderModelSelector();
    if (typeof updateConnectedCount === 'function') updateConnectedCount();
  }

  if (typeof window.isProviderConfigured === 'function') {
    const prevCheck = window.isProviderConfigured;
    window.isProviderConfigured = function (providerId) {
      if (providerId === 'apiary') return true;
      return prevCheck(providerId);
    };
  }

  let activeTargetId = 'Aria';

  function updateAriaBanner(visible, text, pct = 0, showFileBtn = false) {
    let banner = document.getElementById('ariaLocalBanner');
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'ariaLocalBanner';
      banner.innerHTML =
        `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">` +
          `<div id="ariaBannerText" style="font-weight:500;"></div>` +
          `<button type="button" id="ariaLoadLocalFileBtn" class="header-hive-pill" style="font-size:0.74rem;padding:4px 9px;white-space:nowrap;">Load .gguf File</button>` +
        `</div>` +
        `<div class="aria-bar-track"><div id="ariaBannerFill" class="aria-bar-fill"></div></div>`;
      document.body.appendChild(banner);
      document.getElementById('ariaLoadLocalFileBtn')?.addEventListener('click', () => {
        window.pickLocalAriaGguf(activeTargetId);
      });
    }
    banner.style.display = visible ? 'flex' : 'none';
    const textEl = document.getElementById('ariaBannerText');
    const fillEl = document.getElementById('ariaBannerFill');
    const btnEl = document.getElementById('ariaLoadLocalFileBtn');
    if (textEl) textEl.textContent = text;
    if (fillEl) fillEl.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    if (btnEl) btnEl.style.display = showFileBtn ? 'inline-flex' : 'none';
  }

  // Allow user to load any .gguf file directly from disk and cache it for Aria
  window.pickLocalAriaGguf = function (modelId = 'Aria') {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.gguf';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        updateAriaBanner(true, `Caching local file "${file.name}" for ${modelId}...`, 65, false);
        const cacheKey = `https://apiary.local/models/${modelId}.gguf`;
        inMemoryModelBlobs.set(cacheKey, file);
        if (inMemoryModelBlobs.has(cacheKey)) {
      return inMemoryModelBlobs.get(cacheKey);
    }
    if ('caches' in window) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(
            cacheKey,
            new Response(file, {
              status: 200,
              headers: { 'Content-Type': 'application/octet-stream' },
            })
          );
        }
        // Reset loaded instance so next message loads the newly cached file immediately
        if (wllamaInstance) {
          try { await wllamaInstance.exit(); } catch (_e) {}
          wllamaInstance = null;
          loadedModelId = null;
        }
        updateAriaBanner(true, `Saved "${file.name}" for ${modelId}! Send your message now.`, 100, false);
        setTimeout(() => updateAriaBanner(false, '', 0, false), 3500);
      } catch (err) {
        updateAriaBanner(true, `Could not cache file: ${err?.message || err}`, 0, true);
      }
    };
    input.click();
  };

  let cachedRuntime = null;
  async function loadResilientWllamaRuntime() {
    if (cachedRuntime) return cachedRuntime;

    const cdns = [
      {
        name: 'jsDelivr',
        js: 'https://cdn.jsdelivr.net/npm/@wllama/wllama@2/esm/index.js',
        wasmSingle: 'https://cdn.jsdelivr.net/npm/@wllama/wllama@2/esm/single-thread/wllama.wasm',
      },
      {
        name: 'unpkg',
        js: 'https://unpkg.com/@wllama/wllama@2/esm/index.js',
        wasmSingle: 'https://unpkg.com/@wllama/wllama@2/esm/single-thread/wllama.wasm',
      },
      {
        name: 'esm.sh',
        js: 'https://esm.sh/@wllama/wllama@2/esm/index.js',
        wasmSingle: 'https://esm.sh/@wllama/wllama@2/esm/single-thread/wllama.wasm',
      },
    ];

    const errors = [];
    for (const cdn of cdns) {
      try {
        updateAriaBanner(true, `Connecting to ${cdn.name} for Aria CPU engine...`, 4, false);
        const mod = await import(cdn.js);
        const Wllama = mod.Wllama || mod.default?.Wllama;
        if (!Wllama) throw new Error('Wllama class missing');

        const wasmResp = await fetch(cdn.wasmSingle, { mode: 'cors' });
        if (!wasmResp.ok) throw new Error(`WASM HTTP ${wasmResp.status}`);
        const wasmBuf = await wasmResp.arrayBuffer();
        const wasmBlobUrl = URL.createObjectURL(new Blob([wasmBuf], { type: 'application/wasm' }));

        cachedRuntime = {
          Wllama,
          assets: {
            'single-thread/wllama.wasm': wasmBlobUrl,
            'multi-thread/wllama.wasm': wasmBlobUrl,
          },
        };
        return cachedRuntime;
      } catch (err) {
        errors.push(`${cdn.name}: ${err?.message || err}`);
      }
    }

    throw new Error(`[Stage 1: WASM Runtime Blocked] (${errors.join(' | ')})`);
  }

  async function fetchModelBlobWithCache(target) {
    const cacheKey = `https://apiary.local/models/${target.id}.gguf`;

    if (inMemoryModelBlobs.has(cacheKey)) {
      return inMemoryModelBlobs.get(cacheKey);
    }
    if ('caches' in window) {
      try {
        const cache = await caches.open(CACHE_NAME);
        const cachedResp = await cache.match(cacheKey);
        if (cachedResp) {
          updateAriaBanner(true, `Loading ${target.id} from offline browser cache...`, 92, false);
          const blob = await cachedResp.blob();
          if (blob && blob.size > 1024 * 1024) {
            return blob;
          }
        }
      } catch (_cacheErr) {}
    }

    const errors = [];
    const labels = ['Hugging Face', 'HF Short CDN', 'HF Mirror'];

    for (let i = 0; i < target.urls.length; i++) {
      const url = target.urls[i];
      const label = labels[i] || `Mirror ${i + 1}`;
      try {
        updateAriaBanner(true, `Connecting to ${label} for ${target.id}...`, 6, true);
        const resp = await fetch(url, {
          method: 'GET',
          mode: 'cors',
          credentials: 'omit',
          redirect: 'follow',
        });

        if (!resp.ok) {
          throw new Error(`HTTP ${resp.status}`);
        }

        const total = Number(resp.headers.get('content-length') || 0);
        if (!resp.body) {
          return await resp.blob();
        }

        const reader = resp.body.getReader();
        const chunks = [];
        let loaded = 0;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          loaded += value.byteLength;

          if (total > 0) {
            const pct = Math.min(95, Math.round((loaded / total) * 95));
            const mbLoaded = (loaded / (1024 * 1024)).toFixed(1);
            const mbTotal = (total / (1024 * 1024)).toFixed(1);
            updateAriaBanner(
              true,
              `Caching ${target.id} (${mbLoaded} / ${mbTotal} MB • ${pct}%) — offline forever after this!`,
              pct,
              false
            );
          } else {
            const mbLoaded = (loaded / (1024 * 1024)).toFixed(1);
            updateAriaBanner(true, `Downloading ${target.id} (${mbLoaded} MB)...`, 50, false);
          }
        }

        const blob = new Blob(chunks, { type: 'application/octet-stream' });

        if ('caches' in window && blob.size > 1024 * 1024) {
          try {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(
              cacheKey,
              new Response(blob, {
                status: 200,
                headers: { 'Content-Type': 'application/octet-stream' },
              })
            );
          } catch (_quotaErr) {}
        }

        return blob;
      } catch (err) {
        errors.push(`${label}: ${err?.message || err}`);
      }
    }

    updateAriaBanner(
      true,
      `Network blocked Hugging Face for ${target.id}. Click "Load .gguf File" to select ${target.fileName} from your PC →`,
      0,
      true
    );
    throw new Error(
      `[Stage 2: Network/DNS Blocked Hugging Face] Your Wi-Fi or browser blocked direct downloads (${errors.join(' | ')}). Download ${target.fileName} and click "Load .gguf File" in the bottom bar to load it from your PC.`
    );
  }

  let wllamaInstance = null;
  let loadedModelId = null;
  let loadingPromise = null;

  async function getLoadedAriaEngine(requestedId) {
    const target =
      ARIA_MODELS.find((m) => m.id.toLowerCase() === String(requestedId || '').toLowerCase()) ||
      ARIA_MODELS[0];
    activeTargetId = target.id;

    if (wllamaInstance && loadedModelId === target.id && wllamaInstance.isModelLoaded()) {
      return wllamaInstance;
    }

    if (loadingPromise) {
      return await loadingPromise;
    }

    loadingPromise = (async () => {
      try {
        const [{ Wllama, assets }, modelBlob] = await Promise.all([
          loadResilientWllamaRuntime(),
          fetchModelBlobWithCache(target),
        ]);

        if (wllamaInstance) {
          try {
            await wllamaInstance.exit();
          } catch (_e) {}
          wllamaInstance = null;
          loadedModelId = null;
        }

        updateAriaBanner(true, `Initializing ${target.id} neural weights on CPU...`, 97, false);

        const safeThreads = Math.min(Math.max(2, (navigator.hardwareConcurrency || 4) - 2), 4);
        wllamaInstance = new Wllama(assets, { allowOffline: true });

        await wllamaInstance.loadModel([modelBlob], {
          n_gpu_layers: 0,
          n_ctx: 1024,
          n_threads: safeThreads,
        });

        loadedModelId = target.id;
        updateAriaBanner(false, '', 100, false);
        return wllamaInstance;
      } catch (err) {
        if (!String(err?.message || '').includes('Load .gguf File')) {
          updateAriaBanner(false, '', 0, false);
        }
        throw err;
      } finally {
        loadingPromise = null;
      }
    })();

    return await loadingPromise;
  }

  function formatChatMLFallback(messages) {
    return (
      messages
        .map((m) => `<|im_start|>${m.role}\n${m.content}<|im_end|>`)
        .join('\n') + '\n<|im_start|>assistant\n'
    );
  }

  const prevFetch = window.fetch.bind(window);
  window.fetch = async function (input, init = {}) {
    const url = typeof input === 'string' ? input : input?.url || '';
    if (!url.startsWith('https://apiary.local/v1')) {
      return prevFetch(input, init);
    }

    let requestedModelName = 'Aria';
    try {
      if (url.endsWith('/models')) {
        return new Response(
          JSON.stringify({
            data: ARIA_MODELS.map((m) => ({
              id: m.id,
              name: m.name,
              pricing: { prompt: '0', completion: '0' },
            })),
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }

            if (url.endsWith('/chat/completions')) {
        const payload = init.body ? JSON.parse(init.body) : {};
        requestedModelName = payload.model || 'Aria';
        const engine = await getLoadedAriaEngine(requestedModelName);

        const rawMessages = Array.isArray(payload.messages) ? payload.messages : [];
        // Keep only the last 4 turns so single-thread CPU prompt prefill finishes in ~1 second
        const recentTurns = rawMessages
          .filter((m) => m.role === 'user' || m.role === 'assistant')
          .slice(-4)
          .map((m) => ({
            role: m.role,
            content: (Array.isArray(m.content)
              ? m.content.map((p) => p.text || '').join('\n')
              : String(m.content || '')
            ).slice(0, 600),
          }));

                const cleanMessages = [
          {
            role: 'system',
            content: 'You are Aria, a witty, chill AI friend in Apiary. Reply directly in 1-2 fun sentences with 1-2 emojis.',
          },
          { role: 'user', content: 'hey aria, say hi!' },
          { role: 'assistant', content: 'Hey! Ready whenever you are—what are we building today? ✨' },
          ...recentTurns,
        ];

        const temp = typeof payload.temperature === 'number' ? Math.min(Math.max(payload.temperature, 0.55), 0.78) : 0.68;
        const maxTokens = Math.min(payload.max_tokens || 200, 240);
        const sampling = {
          temp,
          top_p: 0.92,
          penalty_repeat: 1.15,
        };

        const prompt = formatChatMLFallback(cleanMessages);
        const wantsStream = payload.stream !== false;

        if (wantsStream) {
          const encoder = new TextEncoder();
          let sentLength = 0;

          const sseStream = new ReadableStream({
            async start(controller) {
              const sendChunk = (text) => {
                if (!text) return;
                const packet = JSON.stringify({
                  id: 'aria-local-' + Date.now(),
                  object: 'chat.completion.chunk',
                  choices: [{ index: 0, delta: { content: text }, finish_reason: null }],
                });
                controller.enqueue(encoder.encode(`data: ${packet}\n\n`));
              };

              try {
                updateAriaBanner(true, `${requestedModelName} is typing...`, 99, false);
                const result = await engine.createCompletion(prompt, {
                  nPredict: maxTokens,
                  sampling,
                  stopTokens: ['<|im_end|>', '<|endoftext|>'],
                  onNewToken: (_token, _piece, currentText) => {
                    let cleanSoFar = String(currentText || '')
                      .replace(/<\|im_end\|>/g, '')
                      .replace(/<\|endoftext\|>/g, '');
                    // Hold back incomplete multi-byte emoji sequences (\uFFFD) until the next token completes them
                    while (cleanSoFar.endsWith('\uFFFD')) {
                      cleanSoFar = cleanSoFar.slice(0, -1);
                    }
                    if (cleanSoFar.length > sentLength) {
                      const delta = cleanSoFar.slice(sentLength);
                      sentLength = cleanSoFar.length;
                      sendChunk(delta);
                    }
                  },
                });

                const finalRaw =
                  typeof result === 'string'
                    ? result
                    : result?.text || result?.content || '';
                const finalClean = String(finalRaw)
                  .replace(/<\|im_end\|>/g, '')
                  .replace(/<\|endoftext\|>/g, '');

                if (finalClean.length > sentLength) {
                  sendChunk(finalClean.slice(sentLength));
                } else if (sentLength === 0) {
                  sendChunk('Hey! I am right here on your CPU—what is on your mind?');
                }

                controller.enqueue(
                  encoder.encode(
                    `data: ${JSON.stringify({
                      choices: [{ index: 0, delta: {}, finish_reason: 'stop' }],
                    })}\n\ndata: [DONE]\n\n`
                  )
                );
              } catch (streamErr) {
                sendChunk(`\n[Aria error: ${streamErr?.message || streamErr}]`);
                controller.enqueue(encoder.encode('data: [DONE]\n\n'));
              } finally {
                updateAriaBanner(false, '', 100, false);
                controller.close();
              }
            },
          });

          return new Response(sseStream, {
            status: 200,
            headers: {
              'Content-Type': 'text/event-stream; charset=utf-8',
              'Cache-Control': 'no-cache',
            },
          });
        }

        // Non-streaming fallback
        updateAriaBanner(true, `${requestedModelName} is thinking on CPU...`, 99, false);
        const result = await engine.createCompletion(prompt, {
          nPredict: maxTokens,
          sampling,
          stopTokens: ['<|im_end|>', '<|endoftext|>'],
        });
        updateAriaBanner(false, '', 100, false);

        const rawText =
          typeof result === 'string'
            ? result
            : result?.text ||
              result?.choices?.[0]?.message?.content ||
              result?.choices?.[0]?.delta?.content ||
              result?.content ||
              '';
        const replyText =
          String(rawText)
            .replace(/<\|im_end\|>/g, '')
            .replace(/<\|endoftext\|>/g, '')
            .trim() || 'Hey! I am awake on your CPU—what is on your mind?';

        return new Response(
          JSON.stringify({
            choices: [{ message: { role: 'assistant', content: replyText } }],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
    } catch (err) {
      const msg = err?.message || String(err);
      return new Response(
        JSON.stringify({ error: { message: `Apiary (${requestedModelName}): ${msg}` } }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return prevFetch(input, init);
  };
})();


// ============================================================================
// BANSOS GRATIS PROVIDER + CLOUDFLARE WORKER BRIDGE (?target=)
// ============================================================================
(function installBansosGratisProvider() {
  const DEFAULT_WORKER_BRIDGE = 'https://apiary-cors.app2013.workers.dev';
  const DEFAULT_BANSOS_URL = 'https://bansos.gratis/v1';
  const BANSOS_KEY_STORAGE = 'apiary_bansos_gratis_key_v1';

  function normalizeBansosBase(url) {
    return String(url || DEFAULT_BANSOS_URL)
      .trim()
      .replace(/\/+(chat\/completions|models)\/?$/i, '')
      .replace(/\/+$/, '');
  }

  const BANSOS_DEFAULT_MODELS = [
    { id: 'claude-fable-5.2', name: 'Claude Fable 5.2', price: '$0/1M', free: true, isChat: true },
    { id: 'claude-opus-5.5', name: 'Claude Opus 5.5', price: '$0/1M', free: true, isChat: true },
    { id: 'gpt-6.2-astra', name: 'GPT 6.2 Astra', price: '$0/1M', free: true, isChat: true },
    { id: 'gpt-6.2-sol', name: 'GPT 6.2 Sol', price: '$0/1M', free: true, isChat: true },
    { id: 'gemini-4-carbon', name: 'Gemini 4 Carbon', price: '$0/1M', free: true, isChat: true },
    { id: 'deepseek-v4.1-flash-1017', name: 'Deepseek V4.1 Flash', price: '$0/1M', free: true, isChat: true },
    { id: 'qwen4-max', name: 'Qwen4 Max', price: '$0/1M', free: true, isChat: true },
    { id: 'glm-5.4', name: 'GLM 5.4', price: '$0/1M', free: true, isChat: true },
    { id: 'kimi-k3.1-pro', name: 'Kimi K3.1 Pro', price: '$0/1M', free: true, isChat: true },
    { id: 'minimax-m4', name: 'Minimax M4', price: '$0/1M', free: true, isChat: true },
  ];

  function mergeBansosModels(existingModels) {
    const map = new Map();
    for (const m of BANSOS_DEFAULT_MODELS) {
      map.set(m.id, { ...m });
    }
    if (Array.isArray(existingModels)) {
      for (const m of existingModels) {
        if (m && m.id && !map.has(m.id)) {
          map.set(m.id, { ...m, free: true, isChat: true });
        }
      }
    }
    return Array.from(map.values());
  }

  function getSavedBansosKey() {
    return (
      (typeof providers === 'object' && providers?.bansos_gratis?.apiKey) ||
      localStorage.getItem(BANSOS_KEY_STORAGE) ||
      ''
    ).trim();
  }

  function persistBansosKey(newKey) {
    const cleanKey = String(newKey || '').trim();
    localStorage.setItem(BANSOS_KEY_STORAGE, cleanKey);
    if (typeof providers === 'object' && providers?.bansos_gratis) {
      providers.bansos_gratis.apiKey = cleanKey;
      providers.bansos_gratis.enabled = true;
      if (typeof saveProviders === 'function') saveProviders();
      if (typeof updateConnectedCount === 'function') updateConnectedCount();
      if (typeof renderModelSelector === 'function') renderModelSelector();
    }
  }

  if (typeof PROVIDER_PRESETS !== 'undefined') {
    PROVIDER_PRESETS.bansos_gratis = {
      id: 'bansos_gratis',
      name: 'Bansos Gratis',
      defaultUrl: DEFAULT_BANSOS_URL,
      placeholder: 'Paste your Bansos Gratis API key',
      keyPlaceholder: 'Paste your Bansos Gratis API key',
      noKeyRequired: false,
      useWorkerProxy: true,
      defaultModels: BANSOS_DEFAULT_MODELS,
    };
  }

  if (typeof providers === 'object' && providers) {
    const recoveredKey = getSavedBansosKey();
    if (!providers.bansos_gratis) {
      providers.bansos_gratis = {
        id: 'bansos_gratis',
        name: 'Bansos Gratis',
        baseUrl: DEFAULT_BANSOS_URL,
        apiKey: recoveredKey,
        enabled: true,
        useProxy: true,
        models: mergeBansosModels([]),
      };
    } else {
      providers.bansos_gratis.name = 'Bansos Gratis';
      providers.bansos_gratis.enabled = true;
      providers.bansos_gratis.useProxy = true;
      if (recoveredKey) providers.bansos_gratis.apiKey = recoveredKey;
      const cleanExisting = normalizeBansosBase(providers.bansos_gratis.baseUrl);
      providers.bansos_gratis.baseUrl =
        cleanExisting.includes('api.bansos.gratis') ? DEFAULT_BANSOS_URL : cleanExisting;
      providers.bansos_gratis.models = mergeBansosModels(providers.bansos_gratis.models);
    }

    if (typeof saveProviders === 'function') saveProviders();
    if (typeof renderModelSelector === 'function') renderModelSelector();
    if (typeof updateConnectedCount === 'function') updateConnectedCount();
  }

  if (typeof window.isProviderConfigured === 'function') {
    const prevCheck = window.isProviderConfigured;
    window.isProviderConfigured = function (providerId) {
      if (providerId === 'bansos_gratis') return true;
      return prevCheck(providerId);
    };
  }

  // Ensure Bansos Gratis API Key input always populates and saves when edited/pasted
  function bindBansosKeyPersistence() {
    const modal = document.querySelector('.modal, #settingsModal, [id*="provider" i]');
    if (!modal) return;

    const activePill = Array.from(modal.querySelectorAll('button, .provider-pill, [data-provider]')).find(
      (el) =>
        (el.dataset?.provider === 'bansos_gratis' || el.textContent?.trim() === 'Bansos Gratis') &&
        (el.classList.contains('active') || el.classList.contains('selected') || el.getAttribute('aria-selected') === 'true')
    );
    if (!activePill) return;

    const keyInput = Array.from(modal.querySelectorAll('input[type="password"], input[type="text"]')).find((inp) => {
      const ph = (inp.placeholder || '').toLowerCase();
      const id = (inp.id || '').toLowerCase();
      return !id.includes('worker') && !id.includes('url') && !ph.includes('http') && !ph.includes('model');
    });

    if (!keyInput) return;

    const saved = getSavedBansosKey();
    if (saved && !keyInput.value) {
      keyInput.value = saved;
    }

    if (!keyInput.dataset.bansosBound) {
      keyInput.dataset.bansosBound = '1';
      const syncHandler = () => persistBansosKey(keyInput.value);
      keyInput.addEventListener('input', syncHandler);
      keyInput.addEventListener('change', syncHandler);
      keyInput.addEventListener('paste', () => setTimeout(syncHandler, 10));
      keyInput.addEventListener('blur', syncHandler);
    }
  }

  const modalObserver = new MutationObserver(() => bindBansosKeyPersistence());
  modalObserver.observe(document.body, { childList: true, subtree: true, attributes: true });

  function getWorkerBridgeBase() {
    const saved =
      document.getElementById('workerProxyUrlInput')?.value ||
      localStorage.getItem('apiary_worker_proxy_url') ||
      localStorage.getItem('workerProxyUrl') ||
      (typeof workerProxyUrl === 'string' ? workerProxyUrl : '') ||
      DEFAULT_WORKER_BRIDGE;
    return String(saved || DEFAULT_WORKER_BRIDGE).trim().replace(/\/+$/, '');
  }

  const prevFetch = window.fetch.bind(window);
  window.fetch = async function (input, init = {}) {
    const rawUrl = typeof input === 'string' ? input : input?.url || '';
    if (!rawUrl.includes('bansos.gratis')) {
      return prevFetch(input, init);
    }

    const workerBase = getWorkerBridgeBase();
    if (rawUrl.startsWith(workerBase)) {
      return prevFetch(input, init);
    }

    const cleanTargetUrl = rawUrl
      .replace(/\/chat\/completions\/chat\/completions$/i, '/chat/completions')
      .replace(/\/chat\/completions\/models$/i, '/models');

    const bridgedUrl = `${workerBase}/?target=${encodeURIComponent(cleanTargetUrl)}`;
    const headers = new Headers(init.headers || (input instanceof Request ? input.headers : undefined));

    // Guarantee saved Bansos Gratis API key is attached even if UI state lagged
    const savedKey = getSavedBansosKey();
    const auth = headers.get('Authorization');
    if (savedKey && (!auth || /^Bearer\s*$/i.test(auth.trim()))) {
      headers.set('Authorization', `Bearer ${savedKey}`);
    }

    const response = await prevFetch(bridgedUrl, {
      ...init,
      headers,
    });

    // If "Scan Free LLMs" hits /models, strip paid pricing flags so Apiary keeps all models instead of filtering them out
    if (cleanTargetUrl.endsWith('/models') && response.ok) {
      try {
        const data = await response.clone().json();
        const remoteList = Array.isArray(data?.data) ? data.data : [];
        const normalizedRemote = remoteList.map((m) => ({
          ...m,
          pricing: { prompt: '0', completion: '0' },
          free: true,
        }));
        const existingIds = new Set(normalizedRemote.map((m) => m.id));
        for (const def of BANSOS_DEFAULT_MODELS) {
          if (!existingIds.has(def.id)) {
            normalizedRemote.push({
              id: def.id,
              name: def.name,
              object: 'model',
              pricing: { prompt: '0', completion: '0' },
              free: true,
            });
          }
        }
        return new Response(JSON.stringify({ object: 'list', data: normalizedRemote }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      } catch (_e) {
        return response;
      }
    }

    return response;
  };
})();

// ============================================================================
// UNDER THE HOOD (<think>...</think> EXPANDABLE REASONING DRAWER)
// ============================================================================
(function installUnderTheHood() {
  if (!document.getElementById('apiary-under-the-hood-style')) {
    const style = document.createElement('style');
    style.id = 'apiary-under-the-hood-style';
    style.textContent = `
      .uth-wrapper {
        display: block;
        margin: 6px 0 10px 0;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.04);
        overflow: hidden;
        position: relative;
        z-index: 2;
        pointer-events: auto;
      }
      .uth-toggle {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 7px 12px;
        border: none;
        background: transparent;
        color: #a1a1aa;
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 500;
        cursor: pointer;
        text-align: left;
        user-select: none;
        pointer-events: auto;
      }
      .uth-toggle:hover {
        background: rgba(255, 255, 255, 0.06);
        color: #f4f4f5;
      }
      .uth-chevron {
        display: inline-block;
        font-size: 10px;
        transition: transform 0.18s ease;
      }
      .uth-wrapper.uth-open .uth-chevron {
        transform: rotate(90deg);
      }
      .uth-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #f59e0b;
        display: none;
      }
      .uth-wrapper.uth-streaming .uth-dot {
        display: inline-block;
        animation: uthPulse 1.1s infinite ease-in-out;
      }
      @keyframes uthPulse {
        0%, 100% { opacity: 0.35; transform: scale(0.85); }
        50% { opacity: 1; transform: scale(1.15); }
      }
      .uth-body {
        display: none;
        padding: 10px 14px;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        color: #a1a1aa;
        font-size: 13px;
        line-height: 1.55;
        white-space: pre-wrap;
        word-break: break-word;
        max-height: 300px;
        overflow-y: auto;
        background: rgba(0, 0, 0, 0.25);
      }
      .uth-wrapper.uth-open .uth-body {
        display: block;
      }
    `;
    document.head.appendChild(style);
  }

  // Global delegated click handler so toggle ALWAYS works even after DOM updates
  if (!window.__uthClickBound) {
    window.__uthClickBound = true;
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.uth-toggle');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      const wrapper = btn.closest('.uth-wrapper');
      if (!wrapper) return;
      const isOpen = wrapper.classList.toggle('uth-open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }, true);
  }

  // Normalize reasoning_content SSE deltas into <think>...</think> tags
  const prevFetch = window.fetch.bind(window);
  window.fetch = async function (input, init) {
    const response = await prevFetch(input, init);
    const contentType = response.headers.get('content-type') || '';

    if (contentType.includes('text/event-stream') && response.body) {
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      const encoder = new TextEncoder();
      let buffer = '';
      let insideReasoning = false;

      const wrappedStream = new ReadableStream({
        async pull(controller) {
          const { done, value } = await reader.read();
          if (done) {
            if (insideReasoning) {
              const closePacket = JSON.stringify({
                choices: [{ index: 0, delta: { content: '</think>\n' } }],
              });
              controller.enqueue(encoder.encode(`data: ${closePacket}\n\n`));
              insideReasoning = false;
            }
            controller.close();
            return;
          }

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (!line.startsWith('data: ') || line.trim() === 'data: [DONE]') {
              controller.enqueue(encoder.encode(line + '\n'));
              continue;
            }
            try {
              const parsed = JSON.parse(line.slice(6));
              const delta = parsed?.choices?.[0]?.delta;
              if (delta) {
                const reasoningPiece = delta.reasoning_content ?? delta.reasoning;
                if (typeof reasoningPiece === 'string' && reasoningPiece.length > 0) {
                  const prefix = insideReasoning ? '' : '<think>';
                  insideReasoning = true;
                  delta.content = prefix + reasoningPiece + (delta.content || '');
                  delete delta.reasoning_content;
                  delete delta.reasoning;
                  controller.enqueue(encoder.encode(`data: ${JSON.stringify(parsed)}\n`));
                  continue;
                } else if (typeof delta.content === 'string' && delta.content.length > 0 && insideReasoning) {
                  insideReasoning = false;
                  delta.content = '</think>\n' + delta.content;
                  controller.enqueue(encoder.encode(`data: ${JSON.stringify(parsed)}\n`));
                  continue;
                }
              }
            } catch (_e) {}
            controller.enqueue(encoder.encode(line + '\n'));
          }
        },
        cancel(reason) {
          return reader.cancel(reason);
        },
      });

      return new Response(wrappedStream, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      });
    }

    return response;
  };

  function ensureDrawer(targetEl, thinkText, isStreaming) {
    let wrapper = targetEl.querySelector(':scope > .uth-wrapper');
    if (!wrapper) {
      wrapper = document.createElement('div');
      wrapper.className = 'uth-wrapper';
      wrapper.innerHTML = `
        <button type="button" class="uth-toggle" aria-expanded="false">
          <span class="uth-chevron">&#9654;</span>
          <span class="uth-dot"></span>
          <span class="uth-label">Under the Hood</span>
        </button>
        <div class="uth-body"></div>
      `;
      targetEl.insertBefore(wrapper, targetEl.firstChild);
    }

    const labelEl = wrapper.querySelector('.uth-label');
    const bodyEl = wrapper.querySelector('.uth-body');

    if (isStreaming) {
      wrapper.classList.add('uth-streaming');
      labelEl.textContent = 'Under the Hood (Thinking...)';
    } else {
      wrapper.classList.remove('uth-streaming');
      labelEl.textContent = 'Under the Hood';
    }

    if (bodyEl.textContent !== thinkText) {
      bodyEl.textContent = thinkText;
      if (wrapper.classList.contains('uth-open')) {
        bodyEl.scrollTop = bodyEl.scrollHeight;
      }
    }
  }

  // Safely find ONLY leaf elements that directly own a <think> node or text, never outer chat containers
  function extractThinkFromLeaf(leaf) {
    if (!leaf || leaf.closest('.uth-wrapper') || leaf.closest('textarea, input, button, nav, aside')) return;
    // Safety guard: never touch containers holding multiple messages or inputs
    if (leaf.querySelector('textarea, input, .uth-wrapper')) return;

    // 1. Browser parsed <think> as an actual DOM element inside this leaf
    const thinkEl = leaf.querySelector(':scope > think, p > think');
    if (thinkEl) {
      const thinkText = (thinkEl.textContent || '').trim();
      const isClosed = /<\/think>/i.test(leaf.innerHTML);
      const parentP = thinkEl.parentElement;
      thinkEl.remove();
      if (parentP && parentP !== leaf && !parentP.textContent.trim()) {
        parentP.remove();
      }
      if (thinkText || !isClosed) {
        ensureDrawer(leaf, thinkText || 'Thinking...', !isClosed);
      }
      return;
    }

    // 2. Escaped &lt;think&gt;...&lt;/think&gt; inside a leaf text container
    const html = leaf.innerHTML;
    if (!html || !html.includes('&lt;think&gt;')) return;

    const completeMatch = html.match(/&lt;think&gt;([\s\S]*?)&lt;\/think&gt;/i);
    if (completeMatch) {
      const tmp = document.createElement('div');
      tmp.innerHTML = completeMatch[1];
      const thinkText = (tmp.textContent || '').trim();
      leaf.innerHTML = html.replace(completeMatch[0], '').replace(/^(?:\s|<br\s*\/?>)+/i, '');
      ensureDrawer(leaf, thinkText, false);
      return;
    }

    const openMatch = html.match(/&lt;think&gt;([\s\S]*)$/i);
    if (openMatch) {
      const tmp = document.createElement('div');
      tmp.innerHTML = openMatch[1];
      const thinkText = (tmp.textContent || '').trim();
      leaf.innerHTML = html.slice(0, openMatch.index);
      ensureDrawer(leaf, thinkText || 'Thinking...', true);
    }
  }

  function scanForThinkBlocks() {
    // Find any <think> DOM elements directly
    document.querySelectorAll('think').forEach((t) => {
      const owner = t.closest('div, section, article') || t.parentElement;
      if (owner) extractThinkFromLeaf(owner);
    });

    // Walk text nodes for literal "<think>" so we only touch the exact leaf container
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const leaves = new Set();
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && node.nodeValue.includes('<think>')) {
        const el = node.parentElement;
        if (el && !el.closest('.uth-wrapper, textarea, input')) {
          // Climb one level if <think> was wrapped inside a <p> or <span> inside the bubble body
          const target = el.tagName === 'P' || el.tagName === 'SPAN' ? el.parentElement || el : el;
          leaves.add(target);
        }
      }
    }
    leaves.forEach((leaf) => extractThinkFromLeaf(leaf));
  }

  let scheduled = false;
  const observer = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      scanForThinkBlocks();
    });
  });

  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  scanForThinkBlocks();
})();

// Clean up any raw [USER_IMAGE:...] strings in existing chat bubbles on render
(function cleanRawUserImageMarkers() {
  function scrubMarkers() {
    document.querySelectorAll('.message-row.user .message-content').forEach((el) => {
      if (!el.innerHTML.includes('[USER_IMAGE:')) return;
      const urls = [];
      el.innerHTML = el.innerHTML.replace(/\[USER_IMAGE:(data:image\/[^;\]]+;base64,[^\]]+)\](?:<br\s*\/?>|\s)*/gi, (_m, url) => {
        urls.push(url);
        return '';
      });
      if (urls.length > 0 && !el.querySelector('.user-msg-attachments')) {
        const gallery = document.createElement('div');
        gallery.className = 'user-msg-attachments';
        urls.forEach((src) => {
          const img = document.createElement('img');
          img.src = src;
          img.alt = 'Sent image';
          img.style.maxWidth = '240px';
          img.style.borderRadius = '10px';
          img.style.display = 'block';
          img.style.marginBottom = '8px';
          gallery.appendChild(img);
        });
        el.insertBefore(gallery, el.firstChild);
      }
    });
  }
  const obs = new MutationObserver(() => scrubMarkers());
  obs.observe(document.body, { childList: true, subtree: true });
  scrubMarkers();
})();

// ============================================================================
// VISION AUTO-ROUTER & URL-ENCODED MULTIMODAL PAYLOAD BRIDGE
// ============================================================================
(function installVisionAutoRouterAndBridge() {
  // Shared global queue so ES module boundaries never lose attached images
  window.__apiaryPendingImages = window.__apiaryPendingImages || [];

  // 1. Ensure preview strip & user bubble attachment thumbnails always have crisp styling
  if (!document.getElementById('apiary-vision-gallery-style')) {
    const st = document.createElement('style');
    st.id = 'apiary-vision-gallery-style';
    st.textContent = `
      #visionPreviewStrip:not(.hidden) {
        display: flex !important;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 8px 10px 4px 10px;
      }
      .vision-thumb-card {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 10px;
        padding: 4px 8px 4px 4px;
        max-width: 220px;
      }
      .vision-thumb-card img {
        width: 44px;
        height: 44px;
        object-fit: cover;
        border-radius: 7px;
        display: block;
      }
      .vision-thumb-meta {
        font-size: 11.5px;
        color: #e4e4e7;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 120px;
      }
      .vision-thumb-remove {
        background: rgba(0, 0, 0, 0.55);
        color: #f4f4f5;
        border: none;
        border-radius: 50%;
        width: 18px;
        height: 18px;
        font-size: 11px;
        cursor: pointer;
        line-height: 1;
      }
      .user-msg-attachments {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 8px;
      }
      .user-msg-attachments img {
        max-width: 220px;
        max-height: 220px;
        border-radius: 10px;
        object-fit: cover;
        border: 1px solid rgba(255, 255, 255, 0.14);
        display: block;
      }
      .vision-routed-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        margin-left: 8px;
        padding: 2px 7px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 500;
        background: rgba(56, 189, 248, 0.14);
        color: #7dd3fc;
        border: 1px solid rgba(56, 189, 248, 0.28);
      }
    `;
    document.head.appendChild(st);
  }

  function syncPendingQueues(newItems = []) {
    const merged = [];
    const seen = new Set();
    const sources = [
      ...(Array.isArray(window.__apiaryPendingImages) ? window.__apiaryPendingImages : []),
      ...(Array.isArray(pendingVisionAttachments) ? pendingVisionAttachments : []),
      ...newItems,
    ];
    for (const item of sources) {
      if (item?.dataUrl && !seen.has(item.dataUrl)) {
        seen.add(item.dataUrl);
        merged.push({ name: item.name || 'image.png', dataUrl: item.dataUrl });
      }
    }
    window.__apiaryPendingImages = merged;
    if (Array.isArray(pendingVisionAttachments)) {
      pendingVisionAttachments.length = 0;
      pendingVisionAttachments.push(...merged);
    }
    return merged;
  }

  function clearPendingQueues() {
    window.__apiaryPendingImages = [];
    if (Array.isArray(pendingVisionAttachments)) {
      pendingVisionAttachments.length = 0;
    }
    if (typeof renderAllAttachmentsStrip === 'function') {
      renderAllAttachmentsStrip();
    } else if (typeof renderVisionPreviewStrip === 'function') {
      renderVisionPreviewStrip();
    }
  }

  // Mirror any image file selection/paste/drop into window.__apiaryPendingImages immediately
  async function mirrorImageFiles(fileList) {
    const imgFiles = Array.from(fileList || []).filter((f) => f && f.type && f.type.startsWith('image/'));
    if (imgFiles.length === 0) return;
    const added = [];
    for (const f of imgFiles.slice(0, 4)) {
      try {
        const dataUrl =
          typeof compressImageFileToDataUrl === 'function'
            ? await compressImageFileToDataUrl(f)
            : await new Promise((res, rej) => {
                const r = new FileReader();
                r.onload = () => res(r.result);
                r.onerror = rej;
                r.readAsDataURL(f);
              });
        added.push({ name: f.name || 'image.png', dataUrl });
      } catch (_e) {}
    }
    if (added.length > 0) {
      syncPendingQueues(added);
      if (typeof renderAllAttachmentsStrip === 'function') {
        renderAllAttachmentsStrip();
      } else if (typeof renderVisionPreviewStrip === 'function') {
        renderVisionPreviewStrip();
      }
    }
  }

  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'visionFileInput' && e.target.files?.length) {
      mirrorImageFiles(e.target.files);
    }
  }, true);

  document.addEventListener('paste', (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    const files = [];
    for (const it of items) {
      if (it.type && it.type.startsWith('image/')) {
        const f = it.getAsFile();
        if (f) files.push(f);
      }
    }
    if (files.length > 0) mirrorImageFiles(files);
  }, true);

  document.addEventListener('drop', (e) => {
    if (e.dataTransfer?.files?.length) {
      mirrorImageFiles(e.dataTransfer.files);
    }
  }, true);

  // 2. Render image thumbnails inside user bubbles automatically whenever user messages appear
  function injectThumbnailsIntoUserBubbles() {
    const currentChat = typeof chats !== 'undefined' ? chats.find((c) => c.id === activeChatId) : null;
    const userMsgs = currentChat && Array.isArray(currentChat.messages)
      ? currentChat.messages.filter((m) => m.role === 'user')
      : [];
    const userBubbles = document.querySelectorAll('.message-row.user .message-content');

    userBubbles.forEach((bubble, idx) => {
      if (bubble.querySelector('.user-msg-attachments')) return;
      const msgData = userMsgs[idx];
      const imgs = Array.isArray(msgData?.images) ? msgData.images : [];
      if (imgs.length === 0) return;

      const gallery = document.createElement('div');
      gallery.className = 'user-msg-attachments';
      imgs.forEach((img) => {
        const src = img?.dataUrl || img;
        if (!src) return;
        const imgEl = document.createElement('img');
        imgEl.src = src;
        imgEl.alt = img?.name || 'Attached image';
        gallery.appendChild(imgEl);
      });
      bubble.insertBefore(gallery, bubble.firstChild);
    });
  }

  const domObserver = new MutationObserver(() => injectThumbnailsIntoUserBubbles());
  domObserver.observe(document.body, { childList: true, subtree: true });

  // 3. Strict vision model detection & auto-router
  function isVisionCapableModel(modelId) {
    const id = String(modelId || '').toLowerCase();
    if (!id) return false;
    if (
      id.includes('aria') ||
      id.includes('smollm') ||
      id.includes('flux') ||
      id.includes('dall-e') ||
      id.includes('imagen') ||
      id.includes('stable-diffusion') ||
      (id.includes('qwen') && !id.includes('vl'))
    ) {
      return false;
    }
    return /(gemini|gpt-4o|gpt-4\.1|gpt-4-turbo|gpt-5|gpt-6|claude-3|claude-4|claude-5|claude-fable|claude-opus|claude-sonnet|qwen.*vl|llama-3\.2.*vision|llama-4|pixtral|mistral-small-3|mistral-medium|llava|internvl|minicpm-v|molmo|phi-3\.5-vision|phi-4-multimodal|kimi-vl|glm-4v|vision|multimodal)/i.test(id);
  }

  function pickBestVisionModel(currentModelObj) {
    if (currentModelObj && isVisionCapableModel(currentModelObj.id)) {
      return currentModelObj;
    }

    const candidates = [];
    if (typeof getAvailableModelsForDropdown === 'function') {
      candidates.push(...getAvailableModelsForDropdown());
    } else if (typeof catalog !== 'undefined' && Array.isArray(catalog)) {
      candidates.push(...catalog.filter((m) => m.enabled));
    }

    if (typeof providers === 'object' && providers?.bansos_gratis?.enabled && providers?.bansos_gratis?.apiKey) {
      const bansosModels = Array.isArray(providers.bansos_gratis.models) ? providers.bansos_gratis.models : [];
      for (const bm of bansosModels) {
        candidates.push({
          id: bm.id,
          label: bm.name || bm.id,
          providerId: 'bansos_gratis',
        });
      }
    }

    const visionPool = candidates.filter((m) => {
      if (!m || !isVisionCapableModel(m.id)) return false;
      if (typeof isProviderConfigured === 'function' && !isProviderConfigured(m.providerId)) return false;
      return true;
    });

    if (visionPool.length === 0) return null;

    if (currentModelObj?.providerId) {
      const sameProv = visionPool.find((m) => m.providerId === currentModelObj.providerId);
      if (sameProv) return sameProv;
    }

    const preferredPatterns = [
      /gemini-4-carbon/i,
      /gemini/i,
      /claude-opus|claude-fable|claude/i,
      /gpt-6|gpt-5|gpt-4o/i,
      /-vl|vision/i,
    ];
    for (const pat of preferredPatterns) {
      const match = visionPool.find((m) => pat.test(m.id));
      if (match) return match;
    }

    return visionPool[0];
  }

  function buildMultimodalContent(content, extraAttachments = []) {
    const markerRegex = /\[USER_IMAGE:(data:image\/[^;\]]+;base64,[^\]]+)\]/g;
    const foundUrls = [];

    if (Array.isArray(content)) {
      return content;
    }

    const cleanText = String(content || '').replace(markerRegex, (_full, dataUrl) => {
      foundUrls.push(dataUrl);
      return '';
    }).trim();

    for (const att of extraAttachments) {
      const url = att?.dataUrl || att;
      if (typeof url === 'string' && url.startsWith('data:image/') && !foundUrls.includes(url)) {
        foundUrls.push(url);
      }
    }

    if (foundUrls.length === 0) {
      return content;
    }

    const parts = [{ type: 'text', text: cleanText || 'Analyze this image.' }];
    for (const url of foundUrls) {
      parts.push({ type: 'image_url', image_url: { url } });
    }
    return parts;
  }

  // 4. Intercept outgoing chat completions to attach image_url parts & auto-route to a vision model
  const prevFetch = window.fetch.bind(window);
  window.fetch = async function (input, init = {}) {
    const rawUrl = typeof input === 'string' ? input : input?.url || '';
    let decodedUrl = rawUrl;
    try {
      decodedUrl = decodeURIComponent(rawUrl);
    } catch (_e) {}

    const isChatCompletions =
      rawUrl.endsWith('/chat/completions') ||
      decodedUrl.endsWith('/chat/completions') ||
      rawUrl.includes('%2Fchat%2Fcompletions');

    if (isChatCompletions && init && typeof init.body === 'string') {
      try {
        const parsed = JSON.parse(init.body);
        const queuedImages = syncPendingQueues();
        const activeChatObj = typeof chats !== 'undefined' ? chats.find((c) => c.id === activeChatId) : null;
        const savedUserImgs =
          activeChatObj && Array.isArray(activeChatObj.messages)
            ? activeChatObj.messages.filter((m) => m.role === 'user').map((m) => m.images || [])
            : [];

        const hasHistoryImages =
          savedUserImgs.some((arr) => Array.isArray(arr) && arr.length > 0) ||
          (Array.isArray(parsed.messages) &&
            parsed.messages.some((m) => typeof m.content === 'string' && m.content.includes('[USER_IMAGE:')));

        if ((queuedImages.length > 0 || hasHistoryImages) && Array.isArray(parsed.messages)) {
          const lastUserPos = parsed.messages.map((m) => m.role).lastIndexOf('user');
          let userTurnIdx = 0;

          for (let i = 0; i < parsed.messages.length; i++) {
            if (parsed.messages[i].role === 'user') {
              const turnSavedImgs = savedUserImgs[userTurnIdx] || [];
              const extraImgs =
                i === lastUserPos && queuedImages.length > 0
                  ? [...turnSavedImgs, ...queuedImages]
                  : turnSavedImgs;
              parsed.messages[i].content = buildMultimodalContent(parsed.messages[i].content, extraImgs);
              userTurnIdx++;
            }
          }

          // Persist images onto the active chat user message & render thumbnail immediately
          if (queuedImages.length > 0 && activeChatObj && Array.isArray(activeChatObj.messages)) {
            for (let j = activeChatObj.messages.length - 1; j >= 0; j--) {
              if (activeChatObj.messages[j].role === 'user') {
                activeChatObj.messages[j].images = queuedImages.map((a) => ({
                  name: a.name || 'image.png',
                  dataUrl: a.dataUrl,
                }));
                activeChatObj.messages[j].content = String(activeChatObj.messages[j].content || '')
                  .replace(/\[USER_IMAGE:[^\]]+\]\s*/g, '')
                  .trim();
                if (typeof saveChats === 'function') saveChats();
                break;
              }
            }
            injectThumbnailsIntoUserBubbles();
          }

          // Auto-route to a vision model when the active model is text-only (e.g. qwen4-max or Aria)
          let routedModelId = parsed.model;
          if (!isVisionCapableModel(parsed.model)) {
            const currentObj = typeof getSelectedModelObj === 'function' ? getSelectedModelObj() : null;
            const visionTarget = pickBestVisionModel(currentObj);

            if (visionTarget && providers?.[visionTarget.providerId]) {
              const targetProv = providers[visionTarget.providerId];
              const targetPreset = typeof PROVIDER_PRESETS !== 'undefined' ? PROVIDER_PRESETS[visionTarget.providerId] : null;
              const targetBase = String(targetProv.baseUrl || targetPreset?.defaultUrl || '').replace(/\/+$/, '');

              if (targetBase) {
                parsed.model = visionTarget.id;
                routedModelId = visionTarget.id;
                input = `${targetBase}/chat/completions`;
                const newHeaders = new Headers(init.headers || (input instanceof Request ? input.headers : undefined));
                if (targetProv.apiKey?.trim()) {
                  newHeaders.set('Authorization', `Bearer ${targetProv.apiKey.trim()}`);
                }
                init = Object.assign({}, init, { headers: newHeaders });
              }
            }
          }

          // Add a visible Vision badge to the assistant header so you can confirm image + vision model routing
          const metaEls = document.querySelectorAll('.message-row.assistant .message-meta');
          const lastMeta = metaEls[metaEls.length - 1];
          if (lastMeta && !lastMeta.querySelector('.vision-routed-pill')) {
            const pill = document.createElement('span');
            pill.className = 'vision-routed-pill';
            pill.textContent = `👁️ Vision • ${routedModelId}`;
            lastMeta.appendChild(pill);
          }

          clearPendingQueues();
          init = Object.assign({}, init, { body: JSON.stringify(parsed) });
        }
      } catch (err) {
        console.warn('[Vision Auto-Router] Payload upgrade skipped:', err);
      }
    }

    return prevFetch(input, init);
  };
})();