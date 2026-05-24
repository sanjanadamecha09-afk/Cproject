/* ============================================
   SMART LIBRARY MANAGEMENT SYSTEM
   JavaScript - Dynamic Functionality
   ============================================ */

// ============================================
// DATASET (Embedded for standalone operation)
// ============================================
const libraryData = {
    books: [],
    students: []
};

// Generate dataset programmatically
function generateDataset() {
    const genres = ["Computer Science", "Mathematics", "Physics", "Chemistry", "Biology", 
        "Engineering", "Literature", "History", "Economics", "Psychology",
        "Philosophy", "Art", "Medicine", "Law", "Management", "Statistics",
        "Electronics", "Mechanical", "Civil", "Electrical", "Data Science",
        "AI/ML", "Cybersecurity", "Networking", "Database", "Web Development",
        "Mobile Development", "Cloud Computing", "Blockchain", "IoT",
        "Robotics", "Quantum Computing", "Bioinformatics", "Nanotechnology",
        "Renewable Energy", "Environmental Science", "Astronomy", "Geology",
        "Sociology", "Political Science", "Anthropology", "Linguistics",
        "Music", "Film Studies", "Theater", "Journalism", "Architecture",
        "Design", "Fashion", "Culinary Arts", "Sports Science", "Nutrition"];

    const firstNames = ["John", "Jane", "Michael", "Sarah", "David", "Emily", "Robert", "Lisa",
        "James", "Mary", "William", "Patricia", "Richard", "Linda", "Thomas", "Barbara",
        "Charles", "Elizabeth", "Daniel", "Jennifer", "Matthew", "Maria", "Anthony", "Susan",
        "Mark", "Margaret", "Donald", "Dorothy", "Steven", "Lisa", "Paul", "Nancy",
        "Andrew", "Karen", "Joshua", "Betty", "Kenneth", "Helen", "Kevin", "Sandra",
        "Brian", "Donna", "George", "Carol", "Edward", "Ruth", "Ronald", "Sharon",
        "Timothy", "Michelle", "Jason", "Laura", "Jeffrey", "Sarah", "Ryan", "Kimberly",
        "Jacob", "Deborah", "Gary", "Jessica", "Nicholas", "Shirley", "Eric", "Cynthia",
        "Jonathan", "Angela", "Stephen", "Melissa", "Larry", "Brenda", "Justin", "Amy",
        "Scott", "Anna", "Brandon", "Rebecca", "Benjamin", "Virginia", "Samuel", "Kathleen",
        "Frank", "Pamela", "Gregory", "Martha", "Raymond", "Debra", "Alexander", "Amanda",
        "Patrick", "Stephanie", "Jack", "Carolyn", "Dennis", "Christine", "Jerry", "Marie",
        "Tyler", "Janet", "Aaron", "Catherine", "Jose", "Frances", "Adam", "Ann",
        "Henry", "Joyce", "Nathan", "Diane", "Douglas", "Alice", "Zachary", "Julie",
        "Peter", "Heather", "Kyle", "Teresa", "Walter", "Doris", "Ethan", "Gloria",
        "Jeremy", "Evelyn", "Harold", "Jean", "Keith", "Cheryl", "Christian", "Mildred",
        "Roger", "Katherine", "Noah", "Joan", "Gerald", "Ashley", "Carl", "Judith",
        "Terry", "Rose", "Sean", "Janice", "Austin", "Kelly", "Arthur", "Nicole",
        "Lawrence", "Judy", "Jesse", "Christina", "Dylan", "Kathy", "Bryan", "Theresa",
        "Joe", "Beverly", "Jordan", "Denise", "Billy", "Tammy", "Bruce", "Irene",
        "Albert", "Jane", "Willie", "Lori", "Gabriel", "Rachel", "Logan", "Marilyn",
        "Alan", "Andrea", "Juan", "Kathryn", "Wayne", "Louise", "Elijah", "Sara",
        "Randy", "Anne", "Roy", "Jacqueline", "Vincent", "Wanda", "Ralph", "Bonnie",
        "Eugene", "Julia", "Russell", "Ruby", "Bobby", "Lois", "Mason", "Tina",
        "Philip", "Phyllis", "Louis", "Norma", "Mary", "Paula", "Johnny", "Diana"];

    const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis",
        "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas",
        "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White",
        "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson", "Walker", "Young",
        "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores",
        "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell",
        "Carter", "Roberts", "Gomez", "Phillips", "Evans", "Turner", "Diaz", "Parker",
        "Cruz", "Edwards", "Collins", "Reyes", "Stewart", "Morris", "Morales", "Murphy",
        "Cook", "Rogers", "Gutierrez", "Ortiz", "Morgan", "Cooper", "Peterson", "Bailey",
        "Reed", "Kelly", "Howard", "Ramos", "Kim", "Cox", "Ward", "Richardson",
        "Watson", "Brooks", "Chavez", "Wood", "James", "Bennett", "Gray", "Mendoza",
        "Ruiz", "Hughes", "Price", "Alvarez", "Castillo", "Sanders", "Patel", "Myers",
        "Long", "Ross", "Foster", "Jimenez", "Powell", "Jenkins", "Perry", "Russell",
        "Sullivan", "Bell", "Coleman", "Butler", "Henderson", "Barnes", "Gonzales", "Fisher",
        "Vasquez", "Simmons", "Romero", "Jordan", "Patterson", "Alexander", "Hamilton", "Graham",
        "Reynolds", "Griffin", "Wallace", "Moreno", "West", "Cole", "Hayes", "Bryant",
        "Herrera", "Gibson", "Ellis", "Tran", "Medina", "Aguilar", "Stevens", "Murray",
        "Ford", "Castro", "Marshall", "Owens", "Harrison", "Fernandez", "Woods", "Washington",
        "Kennedy", "Wells", "Vargas", "Henry", "Chen", "Freeman", "Webb", "Tucker",
        "Guzman", "Burns", "Crawford", "Olson", "Simpson", "Porter", "Hunter", "Gordon",
        "Mendez", "Silva", "Shaw", "Snyder", "Mason", "Dixon", "Munoz", "Hunt",
        "Hicks", "Holmes", "Palmer", "Wagner", "Black", "Robertson", "Boyd", "Rose",
        "Stone", "Salazar", "Fox", "Warren", "Mills", "Meyer", "Rice", "Schmidt",
        "Garza", "Daniels", "Ferguson", "Nichols", "Stephens", "Soto", "Weaver", "Ryan",
        "Gardner", "Payne", "Grant", "Dunn", "Kelley", "Spencer", "Hawkins", "Arnold",
        "Pierce", "Vazquez", "Hansen", "Peters", "Santos", "Hart", "Bradley", "Knight",
        "Elliott", "Cunningham", "Duncan", "Armstrong", "Hudson", "Carroll", "Lane", "Riley",
        "Andrews", "Alvarado", "Ray", "Delgado", "Berry", "Perkins", "Hoffman", "Johnston"];

    const bookTitles = [
        "Introduction to Algorithms", "Data Structures and Algorithms", "Clean Code", "The Pragmatic Programmer",
        "Design Patterns", "Code Complete", "Refactoring", "Head First Java", "JavaScript: The Good Parts",
        "You Don't Know JS", "Eloquent JavaScript", "Python Crash Course", "Automate the Boring Stuff",
        "Fluent Python", "Learning Python", "C Programming Language", "C++ Primer", "Effective C++",
        "The C Programming Language", "Operating System Concepts", "Modern Operating Systems",
        "Computer Networks", "TCP/IP Illustrated", "Network Security Essentials", "Cryptography and Network Security",
        "Introduction to the Theory of Computation", "Compiler Design", "Database System Concepts",
        "Database Management Systems", "SQL Cookbook", "MongoDB: The Definitive Guide", "Redis in Action",
        "Machine Learning", "Deep Learning", "Pattern Recognition and Machine Learning", "Hands-On Machine Learning",
        "Artificial Intelligence: A Modern Approach", "Reinforcement Learning", "Natural Language Processing",
        "Computer Vision: Algorithms and Applications", "Digital Image Processing", "Computer Graphics",
        "Game Development Patterns", "Unity in Action", "Unreal Engine 4", "Web Development with Node.js",
        "Full Stack React", "Vue.js in Action", "Angular Up and Running", "Django for Beginners",
        "Flask Web Development", "Spring in Action", "Ruby on Rails Tutorial", "Laravel: Up and Running",
        "Docker Deep Dive", "Kubernetes in Action", "AWS Certified Solutions Architect", "Azure Fundamentals",
        "Google Cloud Platform", "Terraform: Up and Running", "Ansible for DevOps", "Jenkins: The Definitive Guide",
        "Git Pro", "GitHub Actions", "CI/CD with GitLab", "Microservices Patterns", "Building Microservices",
        "Domain-Driven Design", "Clean Architecture", "The Software Craftsman", "Extreme Programming",
        "Agile Software Development", "Scrum: The Art of Doing", "Kanban", "Lean Software Development",
        "The Phoenix Project", "The DevOps Handbook", "Site Reliability Engineering", "Chaos Engineering",
        "Infrastructure as Code", "Cloud Native Patterns", "Serverless Architecture", "Event-Driven Architecture",
        "CQRS and Event Sourcing", "Reactive Programming", "Functional Programming in Scala",
        "Haskell Programming", "Rust Programming", "Go in Action", "Elixir in Action", "Clojure for the Brave",
        "Programming Erlang", "Erlang and OTP", "Phoenix Web Development", "Crystal Programming",
        "Dart Programming", "Flutter in Action", "Swift Programming", "iOS Development", "Android Development",
        "Kotlin in Action", "Java Concurrency in Practice", "Effective Java", "Java Performance",
        "Spring Boot in Action", "Spring Microservices", "Hibernate Tips", "JPA and Hibernate",
        "ASP.NET Core in Action", ".NET Core in Action", "C# in Depth", "Effective C#", "F# Programming",
        "PowerShell in Depth", "Bash Cookbook", "Linux Command Line", "Unix and Linux System Administration",
        "Windows Internals", "Windows PowerShell", "PowerShell for Sysadmins", "Shell Scripting",
        "Regex Cookbook", "Sed and Awk", "Vim and Vi Tips", "Emacs Manual", "Nano Editor Guide",
        "Git Internals", "Git Workflows", "Git Branching Strategies", "Git Merge Strategies",
        "Subversion Version Control", "Mercurial Guide", "Perforce Handbook", "CVS Manual",
        "Software Engineering", "Software Architecture", "Software Design", "Software Testing",
        "Test-Driven Development", "Behavior-Driven Development", "Acceptance Test-Driven Development",
        "Unit Testing Principles", "Integration Testing", "End-to-End Testing", "Performance Testing",
        "Security Testing", "Penetration Testing", "Ethical Hacking", "Web Application Hacking",
        "Mobile Application Security", "IoT Security", "Cloud Security", "Blockchain Security",
        "Smart Contract Security", "DeFi Security", "NFT Development", "Web3 Development",
        "Ethereum Development", "Solidity Programming", "Truffle Suite", "Hardhat Development",
        "IPFS and Filecoin", "Polkadot Development", "Cardano Development", "Solana Development",
        "Rust Smart Contracts", "Zero Knowledge Proofs", "Cryptographic Protocols", "Quantum Cryptography",
        "Post-Quantum Cryptography", "Lattice-Based Cryptography", "Homomorphic Encryption",
        "Differential Privacy", "Secure Multi-Party Computation", "Trusted Execution Environments",
        "Hardware Security", "Side-Channel Attacks", "Fault Injection Attacks", "Reverse Engineering",
        "Malware Analysis", "Exploit Development", "Buffer Overflow Attacks", "Format String Attacks",
        "Return-Oriented Programming", "Heap Exploitation", "Kernel Exploitation", "Browser Exploitation",
        "Mobile Exploitation", "Wireless Security", "Bluetooth Security", "NFC Security",
        "RFID Security", "GPS Security", "Drone Security", "Autonomous Vehicle Security",
        "Industrial Control Security", "SCADA Security", "ICS Security", "Medical Device Security",
        "Biometric Security", "Physical Security", "Social Engineering", "OSINT Techniques",
        "Digital Forensics", "Incident Response", "Threat Intelligence", "SIEM Implementation",
        "SOC Operations", "Purple Teaming", "Red Teaming", "Blue Teaming", "Cyber Range",
        "Capture The Flag", "Bug Bounty Hunting", "Responsible Disclosure", "CVE Analysis",
        "Vulnerability Management", "Patch Management", "Configuration Management", "Asset Management",
        "Risk Management", "Compliance Management", "Audit Management", "Governance Frameworks",
        "NIST Cybersecurity Framework", "ISO 27001", "SOC 2", "PCI DSS", "HIPAA Security",
        "GDPR Compliance", "CCPA Compliance", "Data Privacy Engineering", "Privacy by Design",
        "Data Protection Impact Assessment", "Privacy Enhancing Technologies", "Anonymization Techniques",
        "Pseudonymization Techniques", "Data Masking", "Tokenization", "Encryption Key Management",
        "PKI Infrastructure", "Certificate Management", "SSL/TLS Implementation", "HTTPS Everywhere",
        "DNS Security", "DNSSEC", "DANE", "Certificate Transparency", "HSTS", "CSP",
        "SRI", "Feature Policy", "Permissions Policy", "Referrer Policy", "COOP",
        "COEP", "CORP", "X-Frame-Options", "XSS Protection", "Content Security",
        "Web Authentication", "WebAuthn", "FIDO2", "Passkeys", "Biometric Authentication",
        "Multi-Factor Authentication", "Passwordless Authentication", "Zero Trust Architecture",
        "BeyondCorp", "SASE", "SSE", "CASB", "DLP", "SWG", "ZTNA", "SDP",
        "Microsegmentation", "Network Access Control", "802.1X", "RADIUS", "TACACS+",
        "LDAP", "Active Directory", "Azure AD", "Okta", "Auth0", "Keycloak",
        "Identity Management", "Access Management", "Privilege Management", "PAM",
        "Session Management", "Token Management", "OAuth 2.0", "OpenID Connect",
        "SAML", "JWT Security", "API Security", "GraphQL Security", "REST API Security",
        "gRPC Security", "WebSocket Security", "SSE Security", "Webhook Security",
        "Message Queue Security", "Kafka Security", "RabbitMQ Security", "Redis Security",
        "Memcached Security", "Elasticsearch Security", "MongoDB Security", "Cassandra Security",
        "DynamoDB Security", "Firebase Security", "Supabase Security", "Prisma Security",
        "ORM Security", "SQL Injection Prevention", "NoSQL Injection Prevention", "Command Injection Prevention",
        "Path Traversal Prevention", "XXE Prevention", "SSRF Prevention", "CSRF Prevention",
        "Clickjacking Prevention", "DOM-based XSS Prevention", "Prototype Pollution Prevention",
        "Dependency Confusion Prevention", "Typosquatting Prevention", "Supply Chain Security",
        "SBOM", "SCA", "SAST", "DAST", "IAST", "RASP", "WAF", "IPS", "IDS",
        "EDR", "XDR", "MDR", "NDR", "NTA", "UEBA", "SOAR", "Threat Hunting",
        "Deception Technology", "Honeypots", "Honeynets", "Canary Tokens", "Decoys",
        "Adversary Simulation", "Breach and Attack Simulation", "Automated Red Teaming",
        "Continuous Security Validation", "Security Posture Management", "Cloud Security Posture Management",
        "Kubernetes Security Posture Management", "Container Security", "Image Scanning",
        "Runtime Protection", "Network Policy", "Pod Security", "RBAC", "ABAC",
        "OPA", "Falco", "Trivy", "Snyk", "Aqua Security", "Sysdig", "Twistlock",
        "Prisma Cloud", "Wiz", "Orca Security", "Lacework", "Datadog Security",
        "Splunk Security", "Elastic Security", "Chronicle", "Sentinel", "Defender",
        "CrowdStrike", "Carbon Black", "Cylance", "SentinelOne", "Palo Alto Networks",
        "Fortinet", "Check Point", "Juniper Networks", "Cisco Security", "Trend Micro",
        "McAfee", "Symantec", "Kaspersky", "Bitdefender", "ESET", "Avast", "AVG",
        "Malwarebytes", "Webroot", "Sophos", "F-Secure", "G Data", "Avira", "Comodo",
        "ZoneAlarm", "Norton", "LifeLock", "Identity Guard", "Experian", "Equifax",
        "TransUnion", "Credit Monitoring", "Dark Web Monitoring", "Breach Notification",
        "Incident Communication", "Crisis Management", "Business Continuity", "Disaster Recovery",
        "Ransomware Response", "Cryptojacking Response", "DDoS Response", "Data Breach Response",
        "Forensic Investigation", "Legal Hold", "eDiscovery", "Digital Evidence",
        "Chain of Custody", "Expert Witness", "Cyber Insurance", "Risk Transfer",
        "Cyber Resilience", "Cyber Hygiene", "Security Awareness", "Phishing Simulation",
        "Security Culture", "Human Risk Management", "Insider Threat Detection",
        "Data Loss Prevention", "Endpoint Protection", "Email Security", "Web Security",
        "Cloud Access Security", "SaaS Security", "IaaS Security", "PaaS Security",
        "FaaS Security", "Serverless Security", "Edge Security", "CDN Security",
        "DDoS Mitigation", "Bot Management", "Fraud Prevention", "Account Takeover Prevention",
        "Credential Stuffing Prevention", "Password Spraying Prevention", "Brute Force Prevention",
        "Rate Limiting", "CAPTCHA", "ReCAPTCHA", "hCaptcha", "Arkose Labs", "PerimeterX",
        "DataDome", "Shape Security", "F5 Silverline", "Cloudflare", "Akamai", "Fastly",
        "AWS Shield", "Azure DDoS Protection", "Google Cloud Armor", "Imperva",
        "Radware", "Arbor Networks", "Corero", "A10 Networks", "F5 BIG-IP", "Citrix ADC",
        "Palo Alto Prisma", "Zscaler", "Netskope", "Forcepoint", "Menlo Security",
        "Island", "Talonic", "LayerX", "Seraphic", "SquareX", "Surf Security",
        "Talon", "Banyan", "Axis Security", "Perimeter 81", "NordLayer", "Twingate",
        "Tailscale", "ZeroTier", "Netbird", "Headscale", "OpenZiti", "OpenVPN",
        "WireGuard", "IPsec", "SSL VPN", "Remote Desktop", "VNC", "TeamViewer",
        "AnyDesk", "Chrome Remote Desktop", "Microsoft Remote Desktop", "Splashtop",
        "LogMeIn", "GoToMyPC", "RemotePC", "Parallels", "VMware Horizon", "Citrix Virtual Apps",
        "Amazon WorkSpaces", "Azure Virtual Desktop", "Google Cloud Workstations",
        "DevBox", "GitHub Codespaces", "Gitpod", "CodeSandbox", "Replit", "StackBlitz",
        "Glitch", "CodePen", "JSFiddle", "JSBin", "Plunker", "Dabblet", "Liveweave",
        "Thimble", "Brackets", "Atom", "Sublime Text", "VS Code", "Vim", "Emacs",
        "Nano", "Micro", "Helix", "Kakoune", "Neovim", "SpaceVim", "Doom Emacs",
        "Spacemacs", "Evil Mode", "Org Mode", "Magit", "Projectile", "Ivy", "Helm",
        "Company", "Yasnippet", "Flycheck", "LSP Mode", "DAP Mode", "Treemacs",
        "Which Key", "Hydra", "General", "Evil Collection", "Evil Surround",
        "Evil Commentary", "Evil Snipe", "Evil Matchit", "Evil Numbers", "Evil Visualstar",
        "Evil Leader", "Evil Nerd Commenter", "Evil Indent Textobject", "Evil Textobj Anyblock",
        "Evil Textobj Line", "Evil Textobj Entire", "Evil Textobj Syntax", "Evil Textobj Python",
        "Evil Textobj XML", "Evil Textobj JSON", "Evil Textobj Markdown", "Evil Textobj LaTeX",
        "Evil Textobj Org", "Evil Textobj Rust", "Evil Textobj Go", "Evil Textobj Ruby",
        "Evil Textobj JavaScript", "Evil Textobj TypeScript", "Evil Textobj CSS",
        "Evil Textobj HTML", "Evil Textobj SQL", "Evil Textobj YAML", "Evil Textobj TOML",
        "Evil Textobj Docker", "Evil Textobj Kubernetes", "Evil Textobj Terraform",
        "Evil Textobj Ansible", "Evil Textobj Puppet", "Evil Textobj Chef",
        "Evil Textobj Salt", "Evil Textobj Vagrant", "Evil Textobj Packer",
        "Evil Textobj Nomad", "Evil Textobj Consul", "Evil Textobj Vault",
        "Evil Textobj Boundary", "Evil Textobj Waypoint", "Evil Textobj Sentinel",
        "Evil Textobj HCL", "Evil Textobj Bazel", "Evil Textobj Buck", "Evil Textobj Pants",
        "Evil Textobj Gradle", "Evil Textobj Maven", "Evil Textobj Ant", "Evil Textobj SBT",
        "Evil Textobj Leiningen", "Evil Textobj Boot", "Evil Textobj Clojure CLI",
        "Evil Textobj deps.edn", "Evil Textobj project.clj", "Evil Textobj build.boot",
        "Evil Textobj shadow-cljs", "Evil Textobj figwheel", "Evil Textobj re-frame",
        "Evil Textobj reagent", "Evil Textobj om", "Evil Textobj rum", "Evil Textobj hoplon",
        "Evil Textobj fulcro", "Evil Textobj pathom", "Evil Textobj crux", "Evil Textobj xtdb",
        "Evil Textobj datascript", "Evil Textobj datahike", "Evil Textobj asami",
        "Evil Textobj meander", "Evil Textobj specter", "Evil Textobj core.async",
        "Evil Textobj core.logic", "Evil Textobj core.match", "Evil Textobj core.typed",
        "Evil Textobj core.memoize", "Evil Textobj core.cache", "Evil Textobj core.incubator"
    ];

    // Generate 300 books
    for (let i = 0; i < 300; i++) {
        const author = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
        const genre = genres[Math.floor(Math.random() * genres.length)];
        const availability = Math.random() > 0.4 ? "Available" : "Issued";
        let title = bookTitles[i % bookTitles.length];
        if (i >= bookTitles.length) {
            title = `${title} - Volume ${Math.floor(i / bookTitles.length) + 1}`;
        }

        libraryData.books.push({
            book_id: `B${String(i + 1).padStart(4, '0')}`,
            book_name: title,
            author: author,
            genre: genre,
            availability: availability
        });
    }

    // Generate 60 students
    const departments = ["Computer Science", "Information Technology", "Electronics", "Mechanical", "Civil", "Electrical"];
    const years = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
    const studentNames = [
        "Sanjana Damecha", "Jeevak Khade", "Prarthana Kolhapure", "Rahul Sharma", "Priya Patel",
        "Amit Kumar", "Sneha Gupta", "Vikram Singh", "Neha Desai", "Rajesh Verma",
        "Anjali Mehta", "Karan Joshi", "Pooja Shah", "Arun Nair", "Divya Rao",
        "Manish Tiwari", "Kavita Sharma", "Rohit Malhotra", "Sonia Kapoor", "Deepak Bansal",
        "Meera Iyer", "Nitin Reddy", "Shalini Menon", "Gaurav Pillai", "Ritu Choudhary",
        "Vivek Agarwal", "Preeti Saxena", "Saurabh Mishra", "Nandini Krishnan", "Abhishek Banerjee",
        "Smita Patil", "Harsh Vardhan", "Ananya Bose", "Siddharth Jain", "Trisha Mukherjee",
        "Aditya Ghosh", "Ishaan Chatterjee", "Riya Sen", "Kunal Das", "Madhuri Nene",
        "Naveen Kulkarni", "Sakshi Pawar", "Yash Thakur", "Tanvi Bhat", "Akash Shetty",
        "Diya Fernandes", "Raghav Menon", "Kavya Nambiar", "Ishan Khanna", "Anushka Sharma",
        "Dev Patel", "Zara Khan", "Kabir Singh", "Aisha Ahmed", "Farhan Qureshi",
        "Nida Parveen", "Sameer Ali", "Hina Rizvi", "Tariq Mahmood", "Sana Malik"
    ];

    for (let i = 0; i < 60; i++) {
        const dept = departments[Math.floor(Math.random() * departments.length)];
        const year = years[Math.floor(Math.random() * years.length)];
        const booksIssued = Math.floor(Math.random() * 6);

        libraryData.students.push({
            roll_number: `${dept.substring(0, 3).toUpperCase()}${String(i + 1).padStart(3, '0')}`,
            student_name: studentNames[i],
            department: dept,
            year: year,
            books_issued: booksIssued
        });
    }
}

// ============================================
// DOM READY
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Generate dataset
    generateDataset();

    // Initialize all modules
    initLoadingScreen();
    initNavigation();
    initScrollAnimations();
    initCounters();
    initBookSearch();
    initRecords();
    initStatistics();
    initTabs();
    initBackToTop();
    initViewToggle();
});

// ============================================
// LOADING SCREEN
// ============================================
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');

    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 2200);
}

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinkItems = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active nav link
        updateActiveNavLink();
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Smooth scroll for nav links
    navLinkItems.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }

            // Close mobile menu
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');

            // Update active state
            navLinkItems.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    const animateElements = document.querySelectorAll('.about-card, .feature-card, .stat-card, .workflow-step, .team-card, .book-card');
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// ============================================
// ANIMATED COUNTERS
// ============================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(start + (target - start) * easeOutQuart);

        element.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }

    requestAnimationFrame(update);
}

// ============================================
// BOOK SEARCH SYSTEM
// ============================================
let currentBookFilter = 'all';
let currentBookSearch = '';

function initBookSearch() {
    const searchInput = document.getElementById('bookSearchInput');
    const searchBtn = document.getElementById('searchBtn');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Search input handler
    searchInput.addEventListener('input', (e) => {
        currentBookSearch = e.target.value.toLowerCase();
        renderBooks();
    });

    // Search button handler
    searchBtn.addEventListener('click', () => {
        renderBooks();
    });

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentBookFilter = btn.getAttribute('data-filter');
            renderBooks();
        });
    });

    // Initial render
    renderBooks();
}

function renderBooks() {
    const booksGrid = document.getElementById('booksGrid');
    const resultsCount = document.getElementById('resultsCount');

    // Filter books
    let filteredBooks = libraryData.books.filter(book => {
        const matchesSearch = !currentBookSearch || 
            book.book_name.toLowerCase().includes(currentBookSearch) ||
            book.author.toLowerCase().includes(currentBookSearch) ||
            book.genre.toLowerCase().includes(currentBookSearch);

        const matchesFilter = currentBookFilter === 'all' || book.genre === currentBookFilter;

        return matchesSearch && matchesFilter;
    });

    // Update results count
    resultsCount.textContent = `Showing ${filteredBooks.length} of ${libraryData.books.length} books`;

    // Render book cards
    booksGrid.innerHTML = filteredBooks.map(book => `
        <div class="book-card">
            <span class="book-id">${book.book_id}</span>
            <h4 class="book-name">${book.book_name}</h4>
            <p class="book-author"><i class="fas fa-user"></i> ${book.author}</p>
            <div class="book-meta">
                <span class="book-genre">${book.genre}</span>
                <span class="book-availability ${book.availability.toLowerCase()}">
                    <i class="fas fa-circle"></i> ${book.availability}
                </span>
            </div>
        </div>
    `).join('');

    // Re-observe new elements for animations
    const newCards = booksGrid.querySelectorAll('.book-card');
    newCards.forEach((card, index) => {
        card.style.animation = `fadeInUp 0.4s ease ${index * 0.05}s both`;
    });
}

// ============================================
// RECORDS SECTION
// ============================================
let currentStudentPage = 1;
let currentBookPage = 1;
const itemsPerPage = 10;
let studentSearchQuery = '';
let bookRecordSearchQuery = '';

function initRecords() {
    // Student search
    const studentSearchInput = document.getElementById('studentSearchInput');
    studentSearchInput.addEventListener('input', (e) => {
        studentSearchQuery = e.target.value.toLowerCase();
        currentStudentPage = 1;
        renderStudents();
    });

    // Book record search
    const bookRecordSearchInput = document.getElementById('bookRecordSearchInput');
    bookRecordSearchInput.addEventListener('input', (e) => {
        bookRecordSearchQuery = e.target.value.toLowerCase();
        currentBookPage = 1;
        renderBooksTable();
    });

    // Initial render
    renderStudents();
    renderBooksTable();
}

function renderStudents() {
    const tbody = document.getElementById('studentsTableBody');
    const pagination = document.getElementById('studentsPagination');

    // Filter students
    let filteredStudents = libraryData.students.filter(student => {
        if (!studentSearchQuery) return true;
        return student.student_name.toLowerCase().includes(studentSearchQuery) ||
               student.roll_number.toLowerCase().includes(studentSearchQuery) ||
               student.department.toLowerCase().includes(studentSearchQuery);
    });

    // Pagination
    const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
    const start = (currentStudentPage - 1) * itemsPerPage;
    const paginatedStudents = filteredStudents.slice(start, start + itemsPerPage);

    // Render table rows
    tbody.innerHTML = paginatedStudents.map(student => {
        let statusClass = 'active';
        let statusText = 'Active';
        if (student.books_issued >= 5) {
            statusClass = 'danger';
            statusText = 'Max Limit';
        } else if (student.books_issued >= 3) {
            statusClass = 'warning';
            statusText = 'Near Limit';
        }

        return `
            <tr>
                <td><strong>${student.roll_number}</strong></td>
                <td>${student.student_name}</td>
                <td>${student.department}</td>
                <td>${student.year}</td>
                <td><span class="badge">${student.books_issued}</span></td>
                <td><span class="status-badge ${statusClass}"><i class="fas fa-circle"></i> ${statusText}</span></td>
            </tr>
        `;
    }).join('');

    // Render pagination
    renderPagination(pagination, totalPages, currentStudentPage, (page) => {
        currentStudentPage = page;
        renderStudents();
    });
}

function renderBooksTable() {
    const tbody = document.getElementById('booksTableBody');
    const pagination = document.getElementById('booksPagination');

    // Filter books
    let filteredBooks = libraryData.books.filter(book => {
        if (!bookRecordSearchQuery) return true;
        return book.book_name.toLowerCase().includes(bookRecordSearchQuery) ||
               book.author.toLowerCase().includes(bookRecordSearchQuery) ||
               book.book_id.toLowerCase().includes(bookRecordSearchQuery) ||
               book.genre.toLowerCase().includes(bookRecordSearchQuery);
    });

    // Pagination
    const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
    const start = (currentBookPage - 1) * itemsPerPage;
    const paginatedBooks = filteredBooks.slice(start, start + itemsPerPage);

    // Render table rows
    tbody.innerHTML = paginatedBooks.map(book => `
        <tr>
            <td><strong>${book.book_id}</strong></td>
            <td>${book.book_name}</td>
            <td>${book.author}</td>
            <td><span class="badge">${book.genre}</span></td>
            <td><span class="availability-badge ${book.availability.toLowerCase()}"><i class="fas fa-circle"></i> ${book.availability}</span></td>
        </tr>
    `).join('');

    // Render pagination
    renderPagination(pagination, totalPages, currentBookPage, (page) => {
        currentBookPage = page;
        renderBooksTable();
    });
}

function renderPagination(container, totalPages, currentPage, onPageChange) {
    if (totalPages <= 1) {
        container.innerHTML = '';
        return;
    }

    let html = '';

    // Previous button
    html += `<button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}"><i class="fas fa-chevron-left"></i></button>`;

    // Page numbers
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
        startPage = Math.max(1, endPage - maxVisible + 1);
    }

    if (startPage > 1) {
        html += `<button class="page-btn" data-page="1">1</button>`;
        if (startPage > 2) html += `<span class="page-btn" disabled>...</span>`;
    }

    for (let i = startPage; i <= endPage; i++) {
        html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }

    if (endPage < totalPages) {
        if (endPage < totalPages - 1) html += `<span class="page-btn" disabled>...</span>`;
        html += `<button class="page-btn" data-page="${totalPages}">${totalPages}</button>`;
    }

    // Next button
    html += `<button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}"><i class="fas fa-chevron-right"></i></button>`;

    container.innerHTML = html;

    // Add click handlers
    container.querySelectorAll('.page-btn:not([disabled])').forEach(btn => {
        btn.addEventListener('click', () => {
            const page = parseInt(btn.getAttribute('data-page'));
            onPageChange(page);
        });
    });
}

// ============================================
// STATISTICS
// ============================================
function initStatistics() {
    // Calculate statistics
    const totalBooks = libraryData.books.length;
    const totalStudents = libraryData.students.length;
    const issuedBooks = libraryData.books.filter(b => b.availability === 'Issued').length;
    const availableBooks = totalBooks - issuedBooks;

    // Update stat numbers
    document.getElementById('issuedBooksCount').textContent = issuedBooks;
    document.getElementById('availableBooksCount').textContent = availableBooks;

    // Animate stat cards
    const statCards = document.querySelectorAll('.stat-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                const progressCircle = card.querySelector('.progress');
                if (progressCircle) {
                    const circumference = 2 * Math.PI * 45;
                    const progress = Math.random() * 0.6 + 0.3; // Random progress between 30% and 90%
                    progressCircle.style.strokeDashoffset = circumference * (1 - progress);
                }
                observer.unobserve(card);
            }
        });
    }, { threshold: 0.5 });

    statCards.forEach(card => observer.observe(card));

    // Render genre distribution
    renderGenreDistribution();
}

function renderGenreDistribution() {
    const genreBars = document.getElementById('genreBars');

    // Count books per genre
    const genreCounts = {};
    libraryData.books.forEach(book => {
        genreCounts[book.genre] = (genreCounts[book.genre] || 0) + 1;
    });

    // Sort by count and get top 10
    const sortedGenres = Object.entries(genreCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

    const maxCount = sortedGenres[0][1];

    genreBars.innerHTML = sortedGenres.map(([genre, count], index) => {
        const percentage = (count / maxCount) * 100;
        return `
            <div class="genre-bar-item">
                <span class="genre-bar-label">${genre}</span>
                <div class="genre-bar-track">
                    <div class="genre-bar-fill" style="width: ${percentage}%; animation-delay: ${index * 0.1}s"></div>
                </div>
                <span class="genre-bar-value">${count}</span>
            </div>
        `;
    }).join('');
}

// ============================================
// TABS
// ============================================
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            // Update buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `${targetTab}Tab`) {
                    content.classList.add('active');
                }
            });
        });
    });
}

// ============================================
// VIEW TOGGLE
// ============================================
function initViewToggle() {
    const viewBtns = document.querySelectorAll('.view-btn');
    const booksGrid = document.getElementById('booksGrid');

    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            viewBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const view = btn.getAttribute('data-view');
            if (view === 'list') {
                booksGrid.classList.add('list-view');
            } else {
                booksGrid.classList.remove('list-view');
            }
        });
    });
}

// ============================================
// BACK TO TOP
// ============================================
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
