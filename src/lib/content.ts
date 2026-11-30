// Single source of truth for every word and number on the site.
// Numbers come only from the resume or from the projects' committed, re-runnable evals.

export const SITE_URL = 'https://ayush-tikone.vercel.app';

export const profile = {
	name: 'Ayush Tikone',
	role: 'AI Engineer',
	tagline: 'Agentic RAG & Document Intelligence',
	location: 'Mumbai, India',
	availability: 'Open to relocation / remote',
	email: 'tikoneayush@gmail.com',
	linkedin: 'https://www.linkedin.com/in/ayushtikone19',
	github: 'https://github.com/Ayush-191203',
	summary:
		'AI Engineer with production experience designing and deploying agentic RAG systems, multi-tenant LLM applications and multimodal document-intelligence pipelines. I own systems end to end: retrieval architecture, evaluation, latency optimization and deployment, with a focus on reliable, hallucination-resistant LLM systems through structured grounding.'
};

export type Metric = { value: number; decimals?: number; prefix?: string; suffix: string; label: string; detail: string };

// From the resume (IRIS production RAG chatbot)
export const metrics: Metric[] = [
	{ value: 7.6, decimals: 1, suffix: '×', label: 'faster LLM synthesis', detail: '28.09 s → 3.70 s via reasoning-token control & latency-sorted routing' },
	{ value: 43, prefix: '−', suffix: '%', label: 'LLM context per query', detail: '1,621 → 922 evidence tokens at identical recall (adaptive-k)' },
	{ value: 1, decimals: 3, suffix: '', label: 'retrieval recall', detail: '0.938 nDCG on a 24-case labeled gold set (hybrid + RRF + rerank)' },
	{ value: 7, suffix: '/7', label: 'refusal decisions correct', detail: 'citation-grounded refusal: answerable vs unanswerable queries' }
];

// Keywords recruiters screen for, all backed by the resume or the projects below
export const keywords = [
	'Agentic RAG',
	'LangGraph',
	'LangChain',
	'Multi-agent orchestration',
	'Hybrid retrieval',
	'Vector search',
	'Reciprocal Rank Fusion',
	'BM25',
	'Cross-encoder reranking',
	'MMR',
	'Semantic chunking',
	'Embeddings',
	'Prompt engineering',
	'Hallucination mitigation',
	'LLM evaluation',
	'Human-in-the-loop',
	'MCP',
	'Vision-language models',
	'Document intelligence',
	'FastAPI',
	'pgvector',
	'Qdrant',
	'FAISS',
	'Docker',
	'Azure OpenAI',
	'SvelteKit',
	'Python',
	'TypeScript'
];

export type Project = {
	slug: string;
	name: string;
	kicker: string;
	title: string;
	blurb: string;
	points: string[];
	pipeline: string[];
	stats: { k: string; v: string }[];
	stack: string[];
	image: string;
	alt: string;
	live: string;
	code: string;
};

export const projects: Project[] = [
	{
		slug: 'complianceiq',
		name: 'ComplianceIQ',
		kicker: 'Agentic regulatory-gap analyst',
		title: 'Maps every regulatory obligation to the policy clause that satisfies it — or proves the gap.',
		blurb:
			'Extracts obligations from GDPR and the RBI IT-governance directions, then a corrective-RAG agent finds the matching clauses across 8 policy documents, judges covered / partial / gap / conflict, and cites both sides verbatim. If no clause supports an answer, it abstains.',
		points: [
			'CRAG loop in LangGraph: retrieve → assess → rewrite query → verify',
			'Hybrid retrieval (Qdrant dense + BM25, fused with RRF) over table-aware, clause-level chunks',
			'Citation-grounded refusal: every quote is checked verbatim against the source',
			'Knowledge graph (NetworkX) of obligations ↔ clauses; MCP server for agent clients'
		],
		pipeline: ['Extract', 'Retrieve', 'Assess', 'Rewrite', 'Verify', 'Cite'],
		stats: [
			{ k: 'recall@5', v: '0.956' },
			{ k: 'abstention', v: '98%' },
			{ k: 'status accuracy', v: '82%' },
			{ k: 'per obligation', v: '$0.0006' }
		],
		stack: ['LangGraph', 'Qdrant', 'BM25 + RRF', 'MCP', 'NetworkX', 'FastAPI', 'SvelteKit', 'Three.js'],
		image: 'ciq-graph',
		alt: 'ComplianceIQ demo analysis: coverage score and a 3D obligation graph linking regulations to policy clauses',
		live: 'https://complianceiq-fln3.onrender.com',
		code: 'https://github.com/Ayush-191203/complianceiq'
	},
	{
		slug: 'deepresearch',
		name: 'DeepResearch Agent',
		kicker: 'Multi-agent research system',
		title: 'Plans, searches in parallel, verifies every claim against a quote, and writes a cited report.',
		blurb:
			'A planner splits the question, you approve the plan (human-in-the-loop), parallel researchers read the web, and a critic rejects any claim that is not backed by a verbatim quote, sending the work back for a bounded re-research loop before the writer cites everything.',
		points: [
			'LangGraph fan-out with Send, interrupt() for plan approval, SQLite checkpointing',
			'Critic/verifier with a bounded re-research loop; claims without a quote are dropped',
			'Live agent trace over Server-Sent Events, rendered as a 3D mission-control view',
			'SSRF-safe fetching, rate limiting, prompt-injection guards and token budgets'
		],
		pipeline: ['Plan', 'Approve', 'Research ×N', 'Critique', 'Write', 'Cite'],
		stats: [
			{ k: 'faithfulness', v: '95%' },
			{ k: 'sentences cited', v: '89%' },
			{ k: 'cost per report', v: '$0.013' },
			{ k: 'latency p50', v: '45 s' }
		],
		stack: ['LangGraph', 'FastAPI', 'SSE', 'SQLite checkpoints', 'Tavily', 'SvelteKit', 'Three.js', 'Docker'],
		image: 'dr-trace',
		alt: 'DeepResearch Agent live trace: planner, parallel researchers, critic and writer connected in an agent graph',
		live: 'https://deepresearch-agent-3qiy.onrender.com',
		code: 'https://github.com/Ayush-191203/deepresearch-agent'
	}
];

export const sideProject = {
	name: 'Screenshot Scene-Description Agent',
	blurb:
		'Python CLI agent that captures a web page or desktop window, has a vision LLM describe the scene, and stamps a logo and caption onto a branded copy. Swappable providers via config, scheduler, typed config and error taxonomy.',
	stack: ['Python', 'Vision LLMs', 'Playwright', 'Pydantic', 'Pillow'],
	code: 'https://github.com/Ayush-191203/Screenshot-Scene-Description-Agent'
};

export type CaseStudy = {
	title: string;
	tag: string;
	summary: string;
	points: string[];
	flow?: string[];
	metrics?: { k: string; v: string }[];
	stack: string[];
};

export type Role = {
	company: string;
	role: string;
	period: string;
	place: string;
	note?: string;
	work: CaseStudy[];
};

export const experience: Role[] = [
	{
		company: 'IRIS RegTech Solutions Ltd.',
		role: 'AI-ML Engineer',
		period: 'Jul 2025 — Present',
		place: 'Mumbai',
		note: 'Client work is confidential: described at a high level, no code or data.',
		work: [
			{
				title: 'Embeddable knowledge-based chatbot',
				tag: 'Production · multi-tenant RAG',
				summary:
					'A config-driven RAG chatbot any customer website can embed with one script tag. It answers from customer-uploaded documentation with inline citations to file, section and page, replacing per-product rebuilds and third-party widgets.',
				flow: ['pgvector HNSW', 'GIN keyword', 'RRF fusion', 'BM25 routing', 'Cross-encoder', 'MMR adaptive-k', 'Cited answer'],
				points: [
					'Owned retrieval end to end: 1024-d NVIDIA Nemotron embeddings, concurrent dense + keyword search, RRF, Llama-Nemotron reranker, MMR with score-driven adaptive-k',
					'Citation-grounded refusal layer verifies inline [[cN]] markers before serving, replacing an uncalibratable confidence threshold',
					'On-premise voice commands with a self-contained faster-whisper (large-v3) container: no audio leaves the deployment',
					'Open-source inference only (GLM-4.7 + Nemotron); model swaps are config changes, not code changes'
				],
				metrics: [
					{ k: 'recall', v: '1.000' },
					{ k: 'nDCG', v: '0.938' },
					{ k: 'faster synthesis', v: '7.6×' },
					{ k: 'context', v: '−43%' }
				],
				stack: ['PostgreSQL pgvector', 'NVIDIA Nemotron', 'GLM-4.7', 'faster-whisper', 'FastAPI', 'SvelteKit']
			},
			{
				title: 'IRIS Co-pilot',
				tag: 'Agentic RAG · document intelligence',
				summary:
					'Conversational, multi-step analysis of enterprise documents through semantic vector search, LLM reasoning and multimodal document understanding.',
				points: [
					'GPT-4.1 mini as the reasoning and planning engine driving agent decisions',
					'Document pipeline: structure extraction, table recognition and semantic chunking',
					'Semantic retrieval with Qdrant and Snowflake Arctic embeddings'
				],
				stack: ['GPT-4.1 mini', 'Qdrant', 'Snowflake Arctic', 'Semantic chunking']
			},
			{
				title: 'AI-powered bill parsing for ESG reporting',
				tag: 'Vision-language extraction',
				summary:
					'A hybrid pipeline that auto-detects digital vs scanned PDFs and routes each to the right AI path, with Azure OpenAI GPT-4.1 as the vision-language model for scanned bills.',
				points: [
					'Served as a FastAPI microservice for real-time invoice analysis and natural-language queries over billing data',
					'Prompt engineering and structured table-grounding to improve financial-data accuracy and reduce hallucinations'
				],
				stack: ['Azure OpenAI GPT-4.1 (VLM)', 'FastAPI', 'Tesseract', 'Table grounding']
			}
		]
	},
	{
		company: 'Boston Consulting Group (BCG X)',
		role: 'Gen-AI Intern',
		period: 'Nov 2024 — Jan 2025',
		place: 'Remote',
		work: [
			{
				title: 'Financial QA chatbot',
				tag: 'GenAI · financial data',
				summary: 'An AI-powered financial chatbot that accurately answered 100+ question types.',
				points: [
					'Built with Python and MySQL for data handling',
					'Analyzed and cleaned financial datasets to extract features for model training',
					'Applied machine-learning techniques to improve response quality across query types'
				],
				stack: ['Python', 'MySQL', 'Pandas', 'Scikit-learn']
			}
		]
	}
];

export const principles = [
	{
		icon: 'quote',
		title: 'Cite or abstain',
		body: 'Every answer carries a verifiable citation. When the evidence is not there, the system refuses instead of guessing.'
	},
	{
		icon: 'gauge',
		title: 'Measure, don’t guess',
		body: 'Gold sets and ablations decide what ships. Rerankers and MMR stay off when the numbers say they hurt.'
	},
	{
		icon: 'zap',
		title: 'Own latency & cost',
		body: 'Context budgets, adaptive-k and provider routing are product features, not afterthoughts.'
	},
	{
		icon: 'layers',
		title: 'Config over code',
		body: 'Models, providers and retrievers swap through configuration, so the system outlives any one model.'
	}
] as const;

export const skills: { group: string; icon: string; items: string[] }[] = [
	{
		group: 'Agentic AI & RAG',
		icon: 'sparkles',
		items: ['LangGraph', 'LangChain', 'Agentic RAG', 'Multi-agent orchestration', 'Hybrid retrieval', 'RRF', 'BM25', 'MMR', 'FlashRank', 'Semantic chunking', 'Structured grounding', 'MCP']
	},
	{
		group: 'LLMs & GenAI',
		icon: 'cpu',
		items: ['GPT-4.1 / 4.1 mini', 'Azure OpenAI VLM', 'Gemini', 'GLM-4.7', 'NVIDIA Nemotron', 'Snowflake Arctic Embeddings', 'Prompt engineering', 'Hallucination mitigation', 'LLM evaluation']
	},
	{
		group: 'Vector search & data',
		icon: 'database',
		items: ['PostgreSQL pgvector', 'Qdrant', 'FAISS', 'MySQL', 'MongoDB', 'Redis', 'SQLite']
	},
	{
		group: 'ML & libraries',
		icon: 'chart',
		items: ['PyTorch', 'TensorFlow', 'Keras', 'Scikit-learn', 'Pandas', 'NumPy', 'NetworkX', 'Tesseract']
	},
	{
		group: 'Backend & full stack',
		icon: 'code',
		items: ['Python', 'TypeScript', 'JavaScript', 'FastAPI', 'Flask', 'Server-Sent Events', 'SvelteKit', 'Node.js', 'Three.js']
	},
	{
		group: 'Cloud & tooling',
		icon: 'cloud',
		items: ['Docker', 'Azure Cloud', 'Render', 'GitHub Actions', 'Git / TFS', 'Postman', 'Claude Code', 'GitHub Copilot']
	}
];

export const education = {
	degree: 'B.Tech, Computer Science & Engineering (AI & ML)',
	school: 'Bharati Vidyapeeth Deemed University, Navi Mumbai',
	period: '2021 — 2025',
	grade: 'CGPA 9.0 / 10',
	certs: [
		'Gen-AI Certified Engineer in NLP — Coursera',
		'Data Visualization — Forage / TCS',
		'Geo-processing using Python — ISRO (IIRS Dehradun)'
	]
};
