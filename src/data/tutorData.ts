import { Subject, StatCounter, WhyChooseMeFeature, Testimonial, PricingPlan, FAQItem, InteractiveCodeSnippet } from '../types';

export const TUTOR_PROFILE = {
  name: "MRM Tutor",
  title: "Ex-Google Staff Engineer & Lead CS Tutor",
  tagline: "Master CS & Engineering Concepts with Personalized 1-on-1 Tutoring",
  subtext: "From first-principles Computer Science fundamentals to high-stakes FAANG system design interviews. Bridge the gap between academic theory and real-world engineering mastery.",
  credentials: [
    "Ex-Senior Staff Engineer at Google & Meta",
    "ACM-ICPC World Finalist & Top 0.1% LeetCode Rating",
    "M.S. in Computer Science from Stanford University",
    "8+ Years of specialized private 1-on-1 mentorship"
  ],
  bio: "My teaching philosophy is simple: never memorize what you can derive from first principles. After spending 8 years building distributed systems at scale and conducting over 300 technical interviews at top tech companies, I noticed brilliant students struggling not because they lacked intelligence, but because standard curricula isolate concepts. In my sessions, we build intuitions—connecting OS kernel mechanics to database indexing, and algorithmic complexity to distributed caching.",
  location: "San Francisco, CA (Remote Globally)",
  email: "contact@mrmtutor.com",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    discord: "https://discord.com"
  }
};

export const STAT_COUNTERS: StatCounter[] = [
  {
    id: "students",
    label: "Students Mentored",
    value: 500,
    suffix: "+",
    description: "From Ivy League undergrads to senior engineers pivoting careers"
  },
  {
    id: "satisfaction",
    label: "Student Satisfaction",
    value: 98,
    suffix: "%",
    description: "Consistently rated 5.0/5 stars across independent reviews"
  },
  {
    id: "offers",
    label: "Top-Tier & FAANG Offers",
    value: 140,
    suffix: "+",
    description: "Offers secured at Google, Meta, Stripe, OpenAI, and Apple"
  },
  {
    id: "experience",
    label: "Years Industry & Teaching",
    value: 12,
    suffix: "+",
    description: "Deep hands-on experience building hyper-scale production systems"
  }
];

export const SUBJECTS_LIST: Subject[] = [
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    shortDesc: "Master algorithmic intuition, Big-O complexity, trees, graphs, dynamic programming, and advanced patterns without rote memorization.",
    fullDesc: "We deconstruct algorithms visually and mathematically. You will learn to recognize hidden problem patterns (Sliding Window, Monotonic Stacks, Union-Find, Segment Trees) and write bug-free code under strict interview constraints.",
    iconName: "Code2",
    category: "Algorithmic Mastery",
    topics: ["Graph Algorithms (Dijkstra, Tarjan)", "Dynamic Programming & Memoization", "Trees & Tries Optimization", "Sliding Window & Two-Pointer", "Space-Time Complexity Trade-offs"],
    difficulty: "Beginner to Advanced",
    popular: true
  },
  {
    id: "system-design",
    title: "System Design (HLD & LLD)",
    shortDesc: "Architect scalable, fault-tolerant distributed systems. Master caching, sharding, consensus protocols, and API design.",
    fullDesc: "Designed for engineers targeting Senior / Staff roles or technical interviews. We design real-world architectures (e.g., WhatsApp, Uber, Distributed Key-Value Store) from scratch, evaluating CAP theorem trade-offs, consistency models, and bottleneck analysis.",
    iconName: "Server",
    category: "Career & Interviews",
    topics: ["Distributed Caching & Redis", "Database Sharding & Replication", "Load Balancing & Rate Limiting", "Consensus Algorithms (Raft/Paxos)", "Event-Driven Microservices"],
    difficulty: "Intermediate to Expert",
    popular: true
  },
  {
    id: "dbms",
    title: "Database Management Systems",
    shortDesc: "Deep dive into SQL & NoSQL internals, ACID transactions, B+ Tree indexing, concurrency control, and query optimization.",
    fullDesc: "Move beyond simple SELECT queries. Learn how storage engines (InnoDB, Postgres) format pages on disk, how transaction isolation levels prevent phantom reads, and how to optimize slow queries through execution plan analysis.",
    iconName: "Database",
    category: "Core Engineering",
    topics: ["ACID Properties & MVCC", "B+ Tree & Hash Indexing Internals", "Query Execution Plan Optimization", "Normal Forms & Schema Evolution", "SQL vs Distributed NoSQL Trade-offs"],
    difficulty: "Beginner to Advanced"
  },
  {
    id: "os",
    title: "Operating Systems & Concurrency",
    shortDesc: "Unravel kernel architecture, virtual memory, process scheduling, multi-threading, deadlocks, and file system mechanics.",
    fullDesc: "Understand what happens when code executes on bare metal. We explore mutexes, spinlocks, CPU scheduling algorithms, page fault handling, and how modern OS kernels manage hardware resources efficiently.",
    iconName: "Cpu",
    category: "Core Engineering",
    topics: ["Process vs Thread & Context Switching", "Virtual Memory & Page Tables", "Mutexes, Semaphores & Deadlock Prevention", "Linux Kernel System Calls", "Asynchronous I/O & epoll"],
    difficulty: "Intermediate to Expert"
  },
  {
    id: "cn",
    title: "Computer Networks & Protocols",
    shortDesc: "Master OSI layers, TCP/IP handshakes, HTTP/3, WebSockets, TLS encryption, packet routing, and network security.",
    fullDesc: "Demystify network communication from physical sockets to application layer protocols. Build custom packet analyzers, understand TCP congestion control, and learn how modern CDNs and edge routers deliver zero-latency experiences.",
    iconName: "Network",
    category: "Core Engineering",
    topics: ["TCP/IP vs UDP & Congestion Control", "TLS/SSL Cryptographic Handshake", "HTTP/2, HTTP/3 & gRPC Internals", "DNS Resolution & CDN Routing", "WebSocket & Real-Time Streaming"],
    difficulty: "Beginner to Advanced"
  },
  {
    id: "oop",
    title: "Object-Oriented & Clean Design",
    shortDesc: "Write maintainable, decoupled code using SOLID principles, GoF Design Patterns, UML modeling, and domain-driven design.",
    fullDesc: "Transform messy scripts into elegant, enterprise-grade software architectures. We analyze real production codebases to apply Factory, Observer, Strategy, and Decorator patterns where they genuinely add value.",
    iconName: "Boxes",
    category: "Core Engineering",
    topics: ["SOLID & DRY Principles in Practice", "Gang of Four (GoF) Design Patterns", "Domain-Driven Design (DDD) Basics", "Refactoring Legacy Codebases", "API Contract & Interface Design"],
    difficulty: "Beginner to Advanced"
  },
  {
    id: "interview-prep",
    title: "Coding Interview Intensive Prep",
    shortDesc: "End-to-end simulation for top-tier tech interviews. Live mock rounds, behavioral STAR rubrics, and salary negotiation coaching.",
    fullDesc: "Get inside the interviewer's head. You will undergo rigorous mock interviews with real-time grading on communication, code cleanliness, edge-case analysis, and optimal complexity. Includes resume reviews and negotiation strategies.",
    iconName: "Award",
    category: "Career & Interviews",
    topics: ["Live Timed Mock Interview Rounds", "Behavioral Leadership Principles (STAR)", "Resume & GitHub Portfolio Audit", "Edge Case & Test-Driven Verification", "Offer Evaluation & Salary Negotiation"],
    difficulty: "All Levels",
    popular: true
  }
];

export const WHY_CHOOSE_ME: WhyChooseMeFeature[] = [
  {
    id: "personalized",
    title: "Personalized Learning Roadmaps",
    description: "No generic video lectures. After our diagnostic session, I craft a custom syllabus targeting your specific weaknesses, interview timeline, or university curriculum.",
    iconName: "Compass",
    badge: "100% Tailored"
  },
  {
    id: "industry-context",
    title: "Real-World Engineering Context",
    description: "Learn why concepts matter in production. When we study B-Trees, we examine how PostgreSQL implements them. When we study graphs, we analyze Uber's routing engine.",
    iconName: "Briefcase",
    badge: "FAANG Standard"
  },
  {
    id: "mock-interviews",
    title: "High-Fidelity Mock Interviews",
    description: "Experience the exact pressure of a Google or Meta technical screen. Receive candid, actionable feedback rubrics scoring your communication, speed, and optimization.",
    iconName: "Target",
    badge: "Actionable Feedback"
  },
  {
    id: "support",
    title: "24/7 Async Doubt-Clearing Support",
    description: "Don't wait a week when you get stuck. You get direct access to my private Slack/Discord channel for quick code reviews, debugging help, and concept clarifications anytime.",
    iconName: "MessageSquareCode",
    badge: "Direct Access"
  }
];

export const TESTIMONIALS_LIST: Testimonial[] = [
  {
    id: "t1",
    studentName: "David Chen",
    role: "Senior Software Engineer",
    companyOrCollege: "Google (Ex-Amazon)",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
    quote: "MRM completely transformed my approach to System Design. Instead of memorizing architecture diagrams, he taught me how to calculate capacity envelopes and reason through CAP trade-offs from first principles. I cleared L5 screens at Google, Meta, and Stripe within two months.",
    courseTaken: "System Design (HLD & LLD) + Interview Prep",
    rating: 5,
    beforeAfter: "SDE-2 at Amazon → Senior Staff Offer at Google",
    date: "May 2026"
  },
  {
    id: "t2",
    studentName: "Priya Sharma",
    role: "CS Undergraduate & Upcoming SWE",
    companyOrCollege: "Stanford University / OpenAI Intern",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80",
    quote: "Operating Systems and DBMS were killing my GPA until I started working with MRM. He has this uncanny ability to turn complex kernel synchronizations and B+ tree rotations into clear, visual stories. Not only did I ace my finals, but I also secured my dream research internship!",
    courseTaken: "Operating Systems & DBMS Core",
    rating: 5,
    beforeAfter: "Struggling with OS concepts → Top 5% in Class & OpenAI Intern",
    date: "June 2026"
  },
  {
    id: "t3",
    studentName: "Marcus Vance",
    role: "Backend Engineer",
    companyOrCollege: "Stripe",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
    quote: "I had failed 4 LeetCode interview loops before meeting MRM. He taught me to stop memorizing 300 individual problems and instead master 10 core algorithmic patterns. His live debugging feedback during mock sessions built my confidence immensely.",
    courseTaken: "Algorithmic Mastery & Interview Prep",
    rating: 5,
    beforeAfter: "Bootcamp Grad → Full-time SWE at Stripe",
    date: "April 2026"
  },
  {
    id: "t4",
    studentName: "Elena Rostova",
    role: "Engineering Manager",
    companyOrCollege: "Datadog",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80",
    quote: "As an engineering manager transitioning back into deep technical architecture, I needed a tutor who respected my time and went straight to advanced distributed systems. MRM's depth of knowledge in consensus protocols and high-throughput streaming is world-class.",
    courseTaken: "Advanced System Design & Concurrency",
    rating: 5,
    beforeAfter: "Management track → Principal Systems Architect",
    date: "July 2026"
  },
  {
    id: "t5",
    studentName: "Liam O'Connor",
    role: "Computer Science Sophomore",
    companyOrCollege: "University of Illinois Urbana-Champaign",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80",
    quote: "The 24/7 async support on Discord is worth the price alone! Whenever I got stuck on my C++ network socket assignments at 2 AM, MRM would drop a quick voice note or code snippet pointing out my memory leak. Truly the best investment in my CS education.",
    courseTaken: "Computer Networks & OOP in C++",
    rating: 5,
    beforeAfter: "B- Student → Aced CS 440 with 99.4%",
    date: "March 2026"
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "single",
    name: "Single Intensive Session",
    tagline: "Ideal for urgent exam prep, specific homework blockers, or a single mock interview round.",
    price: "$150",
    period: "per 60-min session",
    isPopular: false,
    features: [
      "1x 60-Minute 1-on-1 Video Session",
      "Live Collaborative Whiteboard & Code Editor",
      "Session Recording & Annotated Notes",
      "Custom Post-Session Action Plan",
      "48-Hour Async Follow-up Support"
    ],
    notIncluded: [
      "Custom Long-Term Curriculum Roadmap",
      "24/7 Priority Discord Access",
      "Resume & Portfolio Review"
    ],
    ctaText: "Book Single Session"
  },
  {
    id: "monthly",
    name: "Monthly Mentorship Bootcamp",
    tagline: "Our most popular structure for comprehensive subject mastery and structured career growth.",
    price: "$550",
    period: "per month (4 sessions)",
    isPopular: true,
    badgeText: "MOST POPULAR — SAVE $50",
    features: [
      "4x 75-Minute 1-on-1 Sessions (Weekly)",
      "Custom Diagnostic & Personalized Roadmap",
      "24/7 Priority Async Support via Discord/Slack",
      "Weekly Code Reviews & Homework Exercises",
      "Full Access to Private Study Resource Vault",
      "Free Session Rescheduling (24h notice)"
    ],
    ctaText: "Enroll in Monthly Plan"
  },
  {
    id: "placement",
    name: "FAANG Placement & Interview Shield",
    tagline: "An intensive end-to-end program designed to get you multiple high-paying SWE or Staff offers.",
    price: "$1,350",
    period: "complete 10-session package",
    isPopular: false,
    badgeText: "CAREER ACCELERATOR",
    features: [
      "10x 75-Minute Deep-Dive Sessions",
      "4x Full-Length FAANG Mock Interviews + Rubrics",
      "Comprehensive Resume, LinkedIn & GitHub Overhaul",
      "System Design Portfolio Construction",
      "Salary Negotiation & Offer Evaluation Coaching",
      "Lifetime Access to Alumni Network & Resources",
      "Direct Referral Assistance to Partner Engineers"
    ],
    ctaText: "Secure Placement Prep"
  }
];

export const FAQ_LIST: FAQItem[] = [
  {
    id: "faq-1",
    category: "Logistics",
    question: "How are the 1-on-1 tutoring sessions conducted?",
    answer: "Sessions are conducted live via Zoom or Google Meet, integrated with interactive tools. We use Excalidraw for high-level system design architecture and multi-cursor online IDEs (like CodeSandbox or LeetCode live) for coding. Every session is recorded in HD and shared with you alongside all whiteboard notes and code snippets."
  },
  {
    id: "faq-2",
    category: "Pedagogy",
    question: "What makes your teaching approach different from university courses or Udemy?",
    answer: "Most university courses emphasize memorizing proofs without engineering context, while video courses lack interactive feedback. My mentorship is 100% active: I don't lecture at you for an hour. We solve problems together using Socratic dialogue—when your code breaks or your design bottlenecks, I guide you to discover the solution, building deep intuition that sticks."
  },
  {
    id: "faq-3",
    category: "Preparation",
    question: "I have a FAANG interview coming up in 3 weeks. Can you help me prepare in time?",
    answer: "Yes! For imminent timelines, we bypass general theory and immediately conduct a diagnostic mock interview. Based on your exact performance, we construct a high-intensity 'triage roadmap' targeting your highest-leverage areas—typically algorithmic pattern recognition, system design capacity estimation, and behavioral communication."
  },
  {
    id: "faq-4",
    category: "Logistics",
    question: "What is your cancellation and rescheduling policy?",
    answer: "We understand engineering schedules can be unpredictable. You can reschedule or cancel any session free of charge with at least 24 hours advance notice via our booking portal. Cancellations within 24 hours are subject to a 50% session fee."
  },
  {
    id: "faq-5",
    category: "Pedagogy",
    question: "Do you assign homework or coding exercises between sessions?",
    answer: "Absolutely. Mastery happens during solo practice. After each session, I provide 3 to 5 curated problems (from LeetCode, custom GitHub repositories, or system design whitepapers) specifically chosen to reinforce that week's lesson. You submit your solutions to our shared repository for asynchronous code review before our next call."
  },
  {
    id: "faq-6",
    category: "Pricing",
    question: "Can I switch plans or get a refund if my schedule changes?",
    answer: "Yes. If you start with a Single Session and decide within 48 hours to upgrade to the Monthly Bootcamp or Placement Package, I will credit 100% of your initial single session fee toward the package price. Unused sessions in package bundles are valid for 6 months."
  },
  {
    id: "faq-7",
    category: "Preparation",
    question: "Which programming languages do you support for coding sessions?",
    answer: "I am fluent and comfortable teaching in Python, C++, Java, TypeScript/JavaScript, and Go. For algorithmic interviews, I generally recommend Python or C++ due to concise syntax and standard library speed, but you are free to use whatever language you are most comfortable with!"
  },
  {
    id: "faq-8",
    category: "Logistics",
    question: "Do you offer group tutoring or corporate team workshops?",
    answer: "While my primary focus is high-impact 1-on-1 private mentorship, I do conduct small-group bootcamps (2-4 students) for study buddies or university project teams at a discounted per-student rate. Reach out via the contact form with your group details for custom pricing."
  }
];

export const HERO_CODE_SNIPPETS: InteractiveCodeSnippet[] = [
  {
    language: "TypeScript",
    title: "LRUCache.ts — O(1) Eviction",
    code: `class LRUCache<K, V> {
  private capacity: number;
  private cache: Map<K, V>;

  constructor(capacity: number) {
    this.capacity = capacity;
    this.cache = new Map<K, V>(); // Preserves insertion order!
  }

  get(key: K): V | undefined {
    if (!this.cache.has(key)) return undefined;
    const value = this.cache.get(key)!;
    // Refresh item to most recently used
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  put(key: K, value: V): void {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      // Evict least recently used (first item in iterator)
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey !== undefined) this.cache.delete(oldestKey);
    }
    this.cache.set(key, value);
  }
}`,
    output: `[System Log]: LRUCache initialized with capacity = 3.
✅ get("user_session_928") -> Found (Moved to MRU)
⚡ Cache full! Evicted LRU key: "user_session_104"
🎯 Average Lookup & Eviction Time: O(1)`
  },
  {
    language: "Python",
    title: "DistributedLock.py — Redis Redlock",
    code: `import time
import uuid

class DistributedLock:
    def __init__(self, redis_client, lock_key: str, ttl_ms: int = 5000):
        self.redis = redis_client
        self.key = f"lock:{lock_key}"
        self.ttl = ttl_ms
        self.token = str(uuid.uuid4())

    def acquire(self, retry_count: int = 3) -> bool:
        for _ in range(retry_count):
            # NX = Only set if not exists, PX = Expire time in ms
            acquired = self.redis.set(self.key, self.token, nx=True, px=self.ttl)
            if acquired:
                return True
            time.sleep(0.05) # Exponential backoff in production
        return False

    def release(self) -> bool:
        # Lua script guarantees atomicity: only release if token matches!
        lua_script = """
        if redis.call("get", KEYS[1]) == ARGV[1] then
            return redis.call("del", KEYS[1])
        else
            return 0
        end
        """
        return bool(self.redis.eval(lua_script, 1, self.key, self.token))`,
    output: `[Redis Cluster]: Attempting atomic lock acquisition...
🔒 Lock acquired for key 'lock:tx_order_882' (Token: e4b2...9a1)
⚡ Executing critical section: Account balance transfer
🔓 Lock released atomically via Lua script. Zero race conditions!`
  },
  {
    language: "SQL",
    title: "QueryOptimization.sql — B+ Tree Indexing",
    code: `-- SLOW QUERY: Full Table Scan (Execution time: ~1,420ms)
SELECT user_id, email, total_spent
FROM customer_orders
WHERE status = 'DELIVERED' AND created_at >= '2026-01-01'
ORDER BY total_spent DESC;

-- STEP 1: Analyze Execution Plan
EXPLAIN ANALYZE SELECT ...; 
-- -> Seq Scan on customer_orders (cost=0.00..84291.50 rows=140200)

-- STEP 2: Create Composite B+ Tree Index with Covering Included Columns
CREATE INDEX idx_orders_status_date_spent 
ON customer_orders (status, created_at) 
INCLUDE (user_id, email, total_spent);

-- OPTIMIZED QUERY: Index Only Scan (Execution time: ~3.2ms)
-- -> Index Only Scan using idx_orders_status_date_spent! 440x faster!`,
    output: `[Query Optimizer]: Examining B+ Tree traversal...
🚀 Before Optimization: Full Table Scan (1,420.0 ms)
⚡ After Composite Index: Index Only Scan (3.2 ms)
📈 Speedup Factor: 443.7x — Production Database load reduced by 94%!`
  }
];
