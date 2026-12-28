import { useState, useEffect } from 'react';
import '../styles/pages/Careers.css';
import { useParams, useNavigate } from 'react-router-dom';
import { loadJobsData } from '../utils/dataLoader';
import { Reveal } from '../motion/Reveal';
import { 
    Search, MapPin, Clock, Wallet, GraduationCap, Laptop, 
    ExternalLink, ArrowLeft, X, Sparkles, CheckCircle2, ChevronRight, ArrowRight 
} from 'lucide-react';

// Helper to map Google Sheet JSON columns case-insensitively with no substring collision bugs
const mapJSONHeaders = (cols) => {
    // Replace slashes with spaces to prevent boundary match issues
    const headers = cols.map(c => (c.label || '').trim().toLowerCase().replace(/\//g, ' '));
    
    // Finds column index matching key terms without partial substring overlap collisions
    const findHeader = (terms, exactOnly = false) => {
        return headers.findIndex(h => {
            if (exactOnly) {
                return terms.some(t => h === t);
            }
            return terms.some(t => h === t || h.includes(t));
        });
    };

    const socialPhotoIdx = findHeader(['social photo', 'social media', 'high-resolution', 'introduction']);
    const passportPhotoIdx = findHeader(['passport size', 'id badge', 'passport photo']);
    const genericPhotoIdx = findHeader(['photo', 'image', 'picture']);
    const finalImageIdx = socialPhotoIdx >= 0 ? socialPhotoIdx : (passportPhotoIdx >= 0 ? passportPhotoIdx : genericPhotoIdx);

    return {
        internId: findHeader(['intern id', 'id', 'intern_id', 'member id'], true),
        name: findHeader(['full name', 'full legal name', 'name', 'legal name']),
        email: findHeader(['email', 'email address']),
        role: findHeader(['role', 'role/position', 'designation', 'domain', 'position you are joining']),
        department: findHeader(['department', 'dept']),
        image: finalImageIdx,
        linkedin: findHeader(['linkedin', 'linkedin profile url', 'linkedin profile', 'linkedin url']),
        github: findHeader(['github', 'github url', 'github profile']),
        portfolio: findHeader(['portfolio', 'portfolio url', 'website', 'personal url']),
        status: findHeader(['status', 'intern status']),
        bio: findHeader(['bio', 'about', 'biography', 'about me', 'introduce yourself']),
        skills: findHeader(['skills', 'expertise', 'skillsets']),
        batch: findHeader(['batch', 'cohort']),
        joiningDate: findHeader(['date of joining', 'joining date', 'start date', 'joining_date']),
        visibility: findHeader(['visibility', 'profile visibility', 'show profile']),
        university: findHeader(['college', 'university', 'college/university attended', 'institution'])
    };
};

// Helper to transform Google Drive view links to direct thumbnail image URLs
const transformDriveUrl = (url) => {
    if (!url) return '';
    
    // Split by comma in case Google Forms uploaded multiple files in the same cell, and take the first link
    const firstUrl = url.split(',')[0].trim();
    
    if (firstUrl.includes('drive.google.com')) {
        let fileId = '';
        
        // Matches open?id=... or uc?id=... or any other query param id=...
        const idMatch = firstUrl.match(/[?&]id=([^&,\s]+)/);
        if (idMatch) {
            fileId = idMatch[1];
        } else {
            // Matches file/d/.../view or file/d/.../edit etc.
            const dMatch = firstUrl.match(/\/file\/d\/([^\/?&,\s]+)/);
            if (dMatch) {
                fileId = dMatch[1];
            }
        }
        
        if (fileId) {
            return `https://lh3.googleusercontent.com/d/${fileId}?cb=2`;
        }
    }
    return firstUrl;
};

// Helper to derive department from role text when the department column is missing in the sheet
const deriveDepartment = (roleStr) => {
    if (!roleStr) return 'General';
    const lower = roleStr.toLowerCase();
    if (lower.includes('hardware') || lower.includes('pcb') || lower.includes('electronics')) {
        return 'Hardware Engineering';
    }
    if (lower.includes('embedded') || lower.includes('iot') || lower.includes('robotics')) {
        return 'Ecosystem R&D';
    }
    if (lower.includes('software') || lower.includes('web') || lower.includes('developer') || lower.includes('sde') || lower.includes('platform')) {
        return 'Platform Engineering';
    }
    if (lower.includes('machine learning') || lower.includes('ml') || lower.includes('gen ai') || lower.includes('generative') || lower.includes('ai')) {
        return 'Advanced Tech Hub';
    }
    if (lower.includes('hr') || lower.includes('resource') || lower.includes('talent')) {
        return 'HR & Talent';
    }
    if (lower.includes('content') || lower.includes('writing') || lower.includes('creative') || lower.includes('media')) {
        return 'Creative & AI Hub';
    }
    if (lower.includes('marketing') || lower.includes('strategy') || lower.includes('analyst') || lower.includes('business')) {
        return 'Marketing & Strategy';
    }
    return 'General';
};

// Parser to extract dynamic intern rows from Google Sheet Viz API output
const parseGoogleSheetJSON = (jsonText) => {
    try {
        const startIdx = jsonText.indexOf('{');
        const endIdx = jsonText.lastIndexOf('}');
        if (startIdx === -1 || endIdx === -1) return [];

        const rawData = JSON.parse(jsonText.substring(startIdx, endIdx + 1));
        if (!rawData || !rawData.table || !rawData.table.cols || !rawData.table.rows) return [];

        const cols = rawData.table.cols;
        const rows = rawData.table.rows;
        const headersMap = mapJSONHeaders(cols);

        const list = [];
        for (const row of rows) {
            if (!row || !row.c) continue;

            const getValue = (idx) => {
                if (idx < 0 || idx >= row.c.length || !row.c[idx]) return '';
                // Check if it is a date object value from Google Sheet
                const val = row.c[idx].v;
                if (val === null || val === undefined) return '';
                if (typeof val === 'string' && val.startsWith('Date(')) {
                    // Try parsing Date(2026,5,7) format
                    const match = val.match(/Date\((\d+),(\d+),(\d+)\)/);
                    if (match) {
                        const yr = parseInt(match[1]);
                        const mo = parseInt(match[2]) + 1; // Month index starts at 0 in sheets Viz API
                        const dy = parseInt(match[3]);
                        return `${dy}/${mo}/${yr}`;
                    }
                }
                return String(val).trim();
            };

            const name = getValue(headersMap.name);
            const rawInternId = getValue(headersMap.internId);
            const email = getValue(headersMap.email);
            const role = getValue(headersMap.role);
            const rawDepartment = getValue(headersMap.department);
            const rawImage = getValue(headersMap.image);
            const image = transformDriveUrl(rawImage);
            const rawLinkedin = getValue(headersMap.linkedin);
            const linkedin = rawLinkedin ? (
                (rawLinkedin.startsWith('http://') || rawLinkedin.startsWith('https://'))
                ? rawLinkedin
                : `https://www.linkedin.com/in/${rawLinkedin.replace(/^(https?:\/\/)?(www\.)?linkedin\.com\/in\//i, '').replace(/^\/+|\/+$/g, '')}`
            ) : '';
            const github = getValue(headersMap.github);
            const portfolio = getValue(headersMap.portfolio);
            const status = headersMap.status >= 0 ? getValue(headersMap.status) : 'Active';
            const bio = getValue(headersMap.bio);
            const skills = getValue(headersMap.skills);
            const batch = headersMap.batch >= 0 ? getValue(headersMap.batch) : 'Batch 2026';
            const rawJoiningDate = getValue(headersMap.joiningDate);
            const visibility = headersMap.visibility >= 0 ? getValue(headersMap.visibility) : 'Show';
            const university = headersMap.university >= 0 ? getValue(headersMap.university) : '';

            if (!name) continue;

            // Stable ID fallback hashing name/email to prevent ID recreation page reload crashes
            const internId = rawInternId || (email 
                ? `TR-INT-${email.split('@')[0].toUpperCase().replace(/[^A-Z0-9]/g, '')}`
                : `TR-INT-${name.toUpperCase().replace(/[^A-Z0-9]/g, '').substring(0, 8)}`);

            const department = rawDepartment || deriveDepartment(role);
            const joiningDate = rawJoiningDate || getValue(0).split(' ')[0]; // Onboarding Date fallback

            list.push({
                name,
                internId,
                email,
                role: role || 'Intern',
                department,
                image,
                linkedin,
                github,
                portfolio,
                status,
                bio,
                skills,
                batch,
                joiningDate,
                visibility,
                university
            });
        }

        // Filter: Active status and profile visibility is Show
        const activeList = list.filter(item => {
            const isActive = item.status.trim().toLowerCase() === 'active';
            const isVisible = item.visibility.trim().toLowerCase() !== 'hide' && item.visibility.trim().toLowerCase() !== 'private';
            return isActive && isVisible;
        });

        // Prevent duplicates (by internId)
        const uniqueList = [];
        const seen = new Set();
        for (const item of activeList) {
            const key = item.internId.trim();
            if (!seen.has(key)) {
                seen.add(key);
                uniqueList.push(item);
            }
        }

        // Newest submissions are appended at the bottom, so reverse to sort newest first
        return uniqueList.reverse();
    } catch (e) {
        console.error("Error parsing Google Sheet JSON:", e);
        return [];
    }
};

// Fallback / Initial pre-populated JDs parsed from public/data/1.txt (11 JDs currently offered)
const defaultJobOpenings = [
  {
    id: 1,
    title: "Content Writing & SEO Strategist",
    dept: "Marketing & Strategy",
    type: "Remote Internship",
    location: "Fully Remote",
    stipend: "Unpaid",
    duration: "1 Month",
    eligibility: "Students from any year",
    desc: "Create clear technical documentation, deep-dive editorial posts, and high-impact social media content utilizing modern SEO strategies.",
    responsibilities: [
      "Technical & Project Writing: Create clear, comprehensive Product and Project Documentation to support ongoing initiatives and R&D.",
      "Deep-Dive Editorial: Research and craft 1,500+ word blog posts that establish industry authority.",
      "Multi-Channel Social Media: Create high-impact, engaging content for Instagram, LinkedIn, and Twitter/X.",
      "SEO & Strategy: Execute Search Intent (SI) writing and leverage data analytics to optimize content performance.",
      "Visual Innovation: Utilize visual prompting (AI tools) to generate assets and write compelling video annotations and captions.",
      "Corporate Communications: Draft professional newsletters, specialized Job Descriptions (JDs), and internal communications."
    ],
    requirements: [
      "Freshers: Looking for their first big break to build a robust portfolio and gain technical writing experience.",
      "Experienced Creators: Looking to pivot into tech, refine their SEO skills, or gain specific MNC certifications.",
      "The Self-Starter: Comfortable working independently in a remote, fast-paced environment."
    ],
    perks: [
      "Global MNC Certifications: Fully sponsored and guided completion of industry-recognized certifications from Google Skillshop, Snapchat, and LinkedIn Learning.",
      "Career Acceleration: Dedicated guidance in professional resume writing and profile optimization.",
      "Premium Portfolio: Get published and credited on professional platforms to showcase results to future employers.",
      "Mentorship: Learn the 'why' and 'how' behind data-driven content from experienced business leaders."
    ],
    applyLink: "https://forms.gle/4qHRqjjyjCLPufTTA"
  },
  {
    id: 2,
    title: "Multimedia & AI Content Creator",
    dept: "Creative & AI Hub",
    type: "Remote Internship",
    location: "Remote",
    stipend: "Unpaid",
    duration: "1 Month",
    eligibility: "Students from any year",
    desc: "Produce viral short-form reels and long-form YouTube productions using advanced AI generative models like Veo 3 and CapCut.",
    responsibilities: [
      "Short-Form Viral Content: Conceptualize, shoot/source, and edit highly engaging Instagram Reels and YouTube Shorts designed for high retention and shareability.",
      "Long-Form YouTube Production: Handle end-to-end video making for our main YouTube channel, including pacing, b-roll integration, and sound design.",
      "Cutting-Edge AI Video Creation: Act as our AI Director by utilizing advanced generative models like Veo 3 (and other available text-to-video/image-to-video platforms) to create futuristic, high-quality visual sequences.",
      "Graphic Design & Branding: Design eye-catching posters, digital banners, and thumbnails that align with Tech Roxx's modern, tech-forward brand identity.",
      "Visual Strategy: Collaborate with the editorial team to ensure all written content is paired with the perfect visual assets."
    ],
    requirements: [
      "The Editor: Proficient in video editing software (e.g., Premiere Pro, DaVinci Resolve, CapCut) with a strong sense of timing and audio-visual syncing.",
      "The Designer: Skilled in graphic design tools (e.g., Photoshop, Illustrator, Canva) with a sharp eye for typography and layout.",
      "The AI Prompt Engineer: Experience or strong interest in visual prompting for AI video and image generation.",
      "The Trend-Spotter: Someone who intimately understands the algorithms, audio trends, and visual styles of YouTube and Instagram."
    ],
    perks: [
      "Next-Gen Portfolio: Build a diverse, credited portfolio featuring traditional graphic design and advanced AI-generated video campaigns.",
      "Global MNC Certifications: Guided completion of industry-recognized certifications (e.g., Google Skillshop, LinkedIn Learning).",
      "Expert Career Coaching: Expert guidance on portfolio presentation and resume writing."
    ],
    applyLink: "https://forms.gle/4qHRqjjyjCLPufTTA"
  },
  {
    id: 3,
    title: "Human Resources (HR) Internship",
    dept: "HR & Talent",
    type: "Remote Internship",
    location: "Remote",
    stipend: "Unpaid",
    duration: "1 Month",
    eligibility: "Students from any year and any field of graduation",
    desc: "Support talent acquisition, draft descriptions, shortlist candidate resumes, coordinate remote interviews, and employee engagement.",
    responsibilities: [
      "Talent Acquisition Support: Assist in drafting job descriptions, posting roles on various platforms, and sourcing potential candidates.",
      "Screen Screening & Coordination: Review applications, shortlist resumes, and help schedule and coordinate interviews with technical teams.",
      "Onboarding Processes: Support the seamless onboarding of new interns and team members, ensuring all necessary documentation and introductions are completed.",
      "Employee Engagement: Brainstorm and help implement remote engagement initiatives to foster a positive and collaborative team culture.",
      "Data Management: Maintain and update organized internal databases, tracking applicant statuses and team records."
    ],
    requirements: [
      "Currently enrolled in or recently graduated from any degree program at a recognized university (No prior experience required).",
      "Excellent written and verbal communication skills.",
      "Strong interpersonal abilities with a naturally collaborative and empathetic mindset.",
      "High level of organization, attention to detail, and ability to manage multiple tasks.",
      "Bonus Qualifications: Familiarity with professional networking platforms (e.g., LinkedIn), Google Workspace, or student council involvement."
    ],
    perks: [
      "Recruitment Skills: Hands-on guidance in modern recruitment practices, candidate communication, and HR administration.",
      "Soft Skills Growth: Development of core soft skills, including negotiation, professional communication, and conflict resolution.",
      "Official Internship Certificate of Completion from Tech Roxx."
    ],
    applyLink: "https://forms.gle/4qHRqjjyjCLPufTTA"
  },
  {
    id: 4,
    title: "Hardware Engineering Intern (Electronics & PCB)",
    dept: "Hardware Engineering",
    type: "Remote Internship",
    location: "Remote",
    stipend: "Unpaid",
    duration: "1 Month",
    eligibility: "3rd-Year ECE & EEE Students",
    desc: "Simulate electrical circuits, route Printed Circuit Boards (PCBs) for IoT applications, and manage CAD component integration.",
    responsibilities: [
      "Circuit Design & Simulation: Assist in designing, simulating, and troubleshooting electrical and electronic circuits for various projects.",
      "PCB Layouts: Learn to create, review, and optimize Printed Circuit Board (PCB) designs for IoT and embedded applications, ensuring proper routing and signal integrity.",
      "Architectural Planning & Simulation: Support structural planning and component integration utilizing CAD platforms like Tinkercad, KiCad, or EasyEDA.",
      "Project Development: Collaborate on the conceptualization and deployment of physical hardware required for IoT and robotics systems."
    ],
    requirements: [
      "Currently enrolled in the 3rd year of a B.Tech/B.E. program in ECE or EEE.",
      "Solid understanding of core theoretical electronics (analog/digital circuits, basic RF/antenna principles).",
      "Bonus Qualifications: Familiarity with simulation software (Tinkercad), PCB design tools (KiCad, EasyEDA Pro), or academic projects involving robotics assembly."
    ],
    perks: [
      "Elite Certifications: Opportunity and guidance to earn highly valued certifications from top organizations, including NVIDIA (core electronics/hardware) and IBM (Quantum Computing basics).",
      "Official Internship Certificate of Completion from Tech Roxx."
    ],
    applyLink: "https://forms.gle/4qHRqjjyjCLPufTTA"
  },
  {
    id: 5,
    title: "Embedded Software Intern (IoT & Robotics)",
    dept: "Ecosystem R&D",
    type: "Remote Internship",
    location: "Remote",
    stipend: "Unpaid",
    duration: "1 Month",
    eligibility: "3rd-Year ECE & EEE Students",
    desc: "Write embedded C/C++ firmware, interface microcontrollers (Arduino/ESP32) with sensors, and learn ROS robot architectures.",
    responsibilities: [
      "Embedded Software Development: Write, test, and debug basic embedded firmware (using C/C++) to interface with hardware components, sensors, and microcontrollers (e.g., ESP32, Arduino).",
      "IoT Integration: Assist in programming communication protocols to allow hardware to interact with web services and data platforms.",
      "Systems Interfacing: Develop scripts and software logic to bridge the gap between low-level hardware and high-level operating systems.",
      "Project Development: Collaborate on the conceptualization, software architecture, and deployment of IoT and robotics-focused projects."
    ],
    requirements: [
      "Currently enrolled in the 3rd year of a B.Tech/B.E. program in ECE or EEE.",
      "Solid understanding of core theoretical IoT concepts and microcontroller architecture.",
      "Basic knowledge of programming languages used in embedded systems: C, C++, and Python.",
      "Preferred Qualifications: Experience or strong familiarity with ROS (Robot Operating System) is a major advantage; Git version control."
    ],
    perks: [
      "Elite Certifications: Opportunity and guidance to earn certifications from NVIDIA (Deep Learning) and IBM (Quantum Computing basics).",
      "Official Internship Certificate of Completion from Tech Roxx."
    ],
    applyLink: "https://forms.gle/4qHRqjjyjCLPufTTA"
  },
  {
    id: 6,
    title: "Digital Marketing & Business Development",
    dept: "Marketing & Strategy",
    type: "Remote Internship",
    location: "Remote",
    stipend: "Unpaid",
    duration: "1 Month",
    eligibility: "Students from any year and any field of graduation",
    desc: "Drive social media campaigns, establish corporate LinkedIn branding networks, and analyze quantitative post analytics.",
    responsibilities: [
      "Digital & Social Media Marketing: Execute marketing campaigns across various platforms, with a strong emphasis on driving engagement and professional branding on LinkedIn.",
      "Content Collaboration: Collaborate closely with the content creation team to brainstorm compelling copy and campaigns, maintaining a futuristic brand aesthetic.",
      "Business Development: Assist in identifying growth opportunities, generating leads, and researching industry trends to support expansion goals.",
      "SEO & Strategy: Implement foundational SEO strategies to improve online visibility and optimize digital content.",
      "Analytics & Reporting: Track post performance, analyze audience engagement, and adjust strategies to maximize reach."
    ],
    requirements: [
      "Solid understanding of digital marketing fundamentals and social media algorithms (especially LinkedIn).",
      "Excellent written and verbal communication skills with a flair for copywriting.",
      "Bonus Qualifications: Basic familiarity with SEO principles, social media management tools, or prior professional page administration."
    ],
    perks: [
      "MNC Certifications: Guided completion of certifications from elite institutions like Google Digital Garage and HubSpot Academy.",
      "Official Internship Certificate of Completion from Tech Roxx."
    ],
    applyLink: "https://forms.gle/4qHRqjjyjCLPufTTA"
  },
  {
    id: 7,
    title: "Software Development (SDE) & Web Developer",
    dept: "Platform Engineering",
    type: "Remote Internship",
    location: "Remote",
    stipend: "Unpaid",
    duration: "1 Month",
    eligibility: "Students currently enrolled in or recently graduated",
    desc: "Develop modern web applications using React JS, integrate Firebase/Supabase backends, and build code with generative AI frameworks.",
    responsibilities: [
      "Application Development: Assist in building and maintaining web applications using React JS and modern JavaScript.",
      "Backend Integration: Work with Node.js and Backend-as-a-Service (BaaS) platforms like Firebase and Supabase.",
      "AI-Assisted Coding: Utilize AI tools to accelerate software development, debug code, and optimize architectures.",
      "Project Execution: Participate in agile project management workflows to deliver software modules on time."
    ],
    requirements: [
      "Solid foundational programming skills in JavaScript (JS), React JS, and Node.js.",
      "Basic understanding of NoSQL databases and backend concepts.",
      "Familiarity with AI-assisted coding tools (e.g., GitHub Copilot, ChatGPT).",
      "Strong problem-solving skills and a proactive approach to debugging."
    ],
    perks: [
      "MERN Stack Mastery: Comprehensive hands-on training to transition into a full MERN stack developer.",
      "SDE Best Practices: Real-world experience in Software Development Engineering methodologies, code reviews, and version control.",
      "Official Internship Certificate of Completion from Tech Roxx."
    ],
    applyLink: "https://forms.gle/4qHRqjjyjCLPufTTA"
  },
  {
    id: 8,
    title: "Data Analyst Intern",
    dept: "Platform Engineering",
    type: "Remote Internship",
    location: "Remote",
    stipend: "Unpaid",
    duration: "1 Month",
    eligibility: "Students currently enrolled in or recently graduated",
    desc: "Clean and manipulate datasets using Python, NumPy, and Pandas, execute exploratory analysis, and generate reports.",
    responsibilities: [
      "Data Processing: Clean, manipulate, and process datasets using Python, NumPy, and Pandas.",
      "Exploratory Data Analysis (EDA): Conduct thorough EDA to identify trends, anomalies, and patterns within provided datasets.",
      "Reporting: Assist in generating comprehensive reports to support business decision-making."
    ],
    requirements: [
      "Proficiency in Python programming.",
      "Solid understanding and hands-on experience with core data libraries: NumPy and Pandas.",
      "Strong analytical mindset and mathematical aptitude."
    ],
    perks: [
      "Advanced Visualization: Hands-on training in building interactive dashboards using PowerBI and Tableau.",
      "Advanced EDA Tools: Specialized training in R programming for statistical computing and analytical modeling.",
      "Official Internship Certificate of Completion from Tech Roxx."
    ],
    applyLink: "https://forms.gle/4qHRqjjyjCLPufTTA"
  },
  {
    id: 9,
    title: "Machine Learning (ML) Intern",
    dept: "Advanced Tech Hub",
    type: "Remote Internship",
    location: "Remote",
    stipend: "Unpaid",
    duration: "1 Month",
    eligibility: "Students currently enrolled in or recently graduated",
    desc: "Build machine learning models with Scikit-learn, perform Seaborn analytics visualizations, and evaluate training algorithms.",
    responsibilities: [
      "Model Building: Develop and test basic machine learning models using Scikit-learn.",
      "Data Visualization: Use tools like Seaborn and Pandas to visualize model performance and data distributions.",
      "Algorithm Testing: Assist in the evaluation and tuning of algorithms for accuracy and efficiency."
    ],
    requirements: [
      "Strong proficiency in Python, NumPy, and Pandas.",
      "Practical experience implementing standard algorithms using Scikit-learn.",
      "Familiarity with data visualization libraries (e.g., Seaborn, Matplotlib).",
      "Solid foundation in probability, statistics, and linear algebra."
    ],
    perks: [
      "Advanced Tuning Frameworks: Hands-on training in complex ensemble methods, hyperparameter tuning, and deep learning basics.",
      "Computer Vision Principles: Practical exposure to building models that process and analyze visual data (images/video).",
      "Official Internship Certificate of Completion from Tech Roxx."
    ],
    applyLink: "https://forms.gle/4qHRqjjyjCLPufTTA"
  },
  {
    id: 10,
    title: "Generative AI (Gen AI) Intern",
    dept: "Advanced Tech Hub",
    type: "Remote Internship",
    location: "Remote",
    stipend: "Unpaid",
    duration: "1 Month",
    eligibility: "Students currently enrolled in or recently graduated",
    desc: "Integrate LLMs via Google AI Studio and Ollama, engineer robust prompting profiles, and deploy agent orchestration.",
    responsibilities: [
      "LLM Integration: Work with Google AI Studio and local models via Ollama to generate, test, and refine AI outputs.",
      "Prompt Engineering: Design and optimize prompts for various foundational models to achieve highly accurate and context-aware results.",
      "Tool Deployment: Utilize advanced frameworks (e.g., Anti-gravity tools/environments) to support AI workflows."
    ],
    requirements: [
      "Proficiency in Python programming.",
      "Solid understanding of core Generative AI concepts and Large Language Model (LLM) architectures.",
      "Hands-on experience with Google AI Studio and Ollama.",
      "Eagerness to experiment with cutting-edge AI orchestration frameworks."
    ],
    perks: [
      "Agentic Frameworks: Intensive training on building multi-agent systems using LangChain and LangGraph.",
      "RAG Architecture: Hands-on experience developing Retrieval-Augmented Generation (RAG) pipelines to ground AI responses.",
      "Official Internship Certificate of Completion from Tech Roxx."
    ],
    applyLink: "https://forms.gle/4qHRqjjyjCLPufTTA"
  },
  {
    id: 11,
    title: "Marketing Analyst Intern (Data & Strategy)",
    dept: "Marketing & Strategy",
    type: "Remote Internship",
    location: "Remote",
    stipend: "Unpaid",
    duration: "1 Month",
    eligibility: "Students currently enrolled in or recently graduated",
    desc: "Process sentiment and review analysis pipelines utilizing Python libraries, and execute data-driven strategy logistics.",
    responsibilities: [
      "Campaign Management & Analysis: Assist in tracking, managing, and optimizing digital marketing campaigns.",
      "Review & Sentiment Analysis: Utilize Python (NumPy, Pandas) and Gen AI tools to scrape, process, and analyze customer reviews.",
      "Data-Driven Strategy: Provide actionable insights to the marketing team based on quantitative data analysis."
    ],
    requirements: [
      "Proficiency in Python, with a strong grasp of NumPy and Pandas for data manipulation.",
      "Familiarity with utilizing Gen AI tools for marketing copy, ideation, and basic sentiment analysis.",
      "Understanding of core digital marketing principles and campaign management.",
      "Excellent communication skills to translate data findings into marketing strategies."
    ],
    perks: [
      "Data Engineering Foundations: Training on how to build data pipelines and infrastructure that support marketing analytics.",
      "Operations Logistics Strategy: Unique exposure to the analytics behind supply chain operations and business logistics.",
      "Official Internship Certificate of Completion from Tech Roxx."
    ],
    applyLink: "https://forms.gle/4qHRqjjyjCLPufTTA"
  }
];

// Parser function to dynamically parse JDs from 1.txt in the data folder
const parseJDs = (text) => {
    const lines = text.split('\n');
    const jobs = [];
    let currentJob = null;
    let currentSection = ''; // 'intro', 'responsibilities', 'requirements', 'perks'

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i].trim();
        // remove zero-width space or other invisible chars
        line = line.replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
        if (!line) continue;

        // Check if line starts with a number like "1. ", "🎨 2. ", "👥 3. "
        const jobHeaderMatch = line.match(/^(?:[^\d\n]*\s*)?(\d+)\.\s*(.+)$/i);
        if (jobHeaderMatch) {
            if (currentJob) {
                // compile basic desc from responsibilities if missing
                if (currentJob.responsibilities.length > 0 && !currentJob.desc) {
                    currentJob.desc = currentJob.responsibilities[0].split(':')[1]?.trim() || currentJob.responsibilities[0];
                }
                jobs.push(currentJob);
            }
            const id = parseInt(jobHeaderMatch[1], 10);
            let rawTitle = jobHeaderMatch[2].trim();
            // remove trailing parenthetical details if any to keep display clean
            const title = rawTitle.replace(/\s*\(Remote Internship\)|\s*\(Electronics & PCB\)|\s*\(IoT & Robotics\)|\s*\(MERN & AI Integration\)|\s*\(Social Media & B2B\)|\s*\(Advanced ML & CV\)|\s*\(LLMs & Agentic Workflows\)|\s*\(Data & Strategy\)/i, '').trim();
            
            // Deduce department
            let dept = "Marketing & Strategy";
            const titleLower = title.toLowerCase();
            if (titleLower.includes('hardware') || titleLower.includes('pcb') || titleLower.includes('vlsi')) {
                dept = "Hardware Engineering";
            } else if (titleLower.includes('embedded') || titleLower.includes('iot') || titleLower.includes('robotics')) {
                dept = "Ecosystem R&D";
            } else if (titleLower.includes('software') || titleLower.includes('web') || titleLower.includes('developer')) {
                dept = "Platform Engineering";
            } else if (titleLower.includes('machine learning') || titleLower.includes('ml') || titleLower.includes('gen ai') || titleLower.includes('generative')) {
                dept = "Advanced Tech Hub";
            } else if (titleLower.includes('hr') || titleLower.includes('resource') || titleLower.includes('talent')) {
                dept = "HR & Talent";
            } else if (titleLower.includes('content') || titleLower.includes('writing') || titleLower.includes('editor')) {
                dept = "Creative & AI Hub";
            }

            currentJob = {
                id,
                title: title,
                dept: dept,
                type: "Remote Internship",
                location: "Remote",
                stipend: "Unpaid",
                duration: "1 Month",
                eligibility: "Students from any year",
                desc: "",
                responsibilities: [],
                requirements: [],
                perks: [],
                applyLink: "https://forms.gle/4qHRqjjyjCLPufTTA"
            };
            currentSection = 'intro';
            continue;
        }

        if (!currentJob) continue;

        // Parse key attributes
        const lowerLine = line.toLowerCase();
        if (lowerLine.startsWith('*position:*')) {
            currentJob.position = line.replace(/^\*position:\*/i, '').trim().replace(/\*/g, '');
            continue;
        }
        if (lowerLine.startsWith('*location:*')) {
            currentJob.location = line.replace(/^\*location:\*/i, '').trim().replace(/\*/g, '');
            continue;
        }
        if (lowerLine.startsWith('*stipend:*')) {
            currentJob.stipend = line.replace(/^\*stipend:\*/i, '').trim().replace(/\*/g, '');
            continue;
        }
        if (lowerLine.startsWith('*duration:*')) {
            currentJob.duration = line.replace(/^\*duration:\*/i, '').trim().replace(/\*/g, '');
            continue;
        }
        if (lowerLine.startsWith('*eligibility:*')) {
            currentJob.eligibility = line.replace(/^\*eligibility:\*/i, '').trim().replace(/\*/g, '');
            continue;
        }

        if (lowerLine.includes('responsibilities')) {
            currentSection = 'responsibilities';
            continue;
        }
        if (lowerLine.includes('requirements') || lowerLine.includes('candidate profiles') || lowerLine.includes('eligibility')) {
            currentSection = 'requirements';
            continue;
        }
        if (lowerLine.includes('perks & outcomes') || lowerLine.includes('perks')) {
            currentSection = 'perks';
            continue;
        }

        // Parse lists
        if (line.includes('forms.gle') || line.includes('Apply Here') || line.includes('application link') || line.toLowerCase().includes('apply')) {
            continue;
        }

        if (line.startsWith('*') && line.endsWith('*')) {
            // inline format bold lines - ignored
        } else if (line.startsWith('*') || line.startsWith('👉') || line.startsWith('-')) {
            let cleanLine = line.replace(/^[*👉-]\s*/u, '').trim().replace(/\*/g, '');
            if (currentSection === 'responsibilities') {
                currentJob.responsibilities.push(cleanLine);
            } else if (currentSection === 'requirements') {
                currentJob.requirements.push(cleanLine);
            } else if (currentSection === 'perks') {
                currentJob.perks.push(cleanLine);
            }
        } else {
            let cleanLine = line.trim().replace(/\*/g, '');
            if (currentSection === 'responsibilities') {
                currentJob.responsibilities.push(cleanLine);
            } else if (currentSection === 'requirements') {
                currentJob.requirements.push(cleanLine);
            } else if (currentSection === 'perks') {
                currentJob.perks.push(cleanLine);
            }
        }
    }

    if (currentJob) {
        if (currentJob.responsibilities.length > 0 && !currentJob.desc) {
            currentJob.desc = currentJob.responsibilities[0].split(':')[1]?.trim() || currentJob.responsibilities[0];
        }
        jobs.push(currentJob);
    }
    return jobs;
};

// Initials extractor helper
const getInitials = (name) => {
    if (!name) return 'TR';
    const cleanName = name.replace(/[:.]/g, '').trim();
    const parts = cleanName.split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    
    const firstInitial = parts[0].charAt(0).toUpperCase();
    const secondInitial = parts[1].charAt(0).toUpperCase();
    return firstInitial + secondInitial;
};

const Careers = () => {
    const { profileId } = useParams();
    const navigate = useNavigate();

    const [jobs, setJobs] = useState(defaultJobOpenings);
    const [selectedJob, setSelectedJob] = useState(null);
    const [showApplyForm, setShowApplyForm] = useState(false);
    const [failedImages, setFailedImages] = useState({});

    // Dynamic Sheet Interns State
    const [interns, setInterns] = useState(() => {
        try {
            const cached = localStorage.getItem('techroxx_talent_directory_v2');
            return cached ? JSON.parse(cached) : [];
        } catch {
            return [];
        }
    });
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDept, setSelectedDept] = useState('');
    const [selectedRole, setSelectedRole] = useState('');

    const handleImageError = (id) => {
        setFailedImages(prev => ({
            ...prev,
            [id]: true
        }));
    };
    
    // Quick apply form data (No phone number field is declared or tracked for secure candidate details)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        resume: '',
        coverLetter: ''
    });
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    // Load from cache first, then fetch Google Sheet Viz JSON
    useEffect(() => {
        // Fetch fresh JSON from Google Sheet
        const sheetId = "1TrsfS_gtt_9x8gA9QOLi4dJRlagl8ZhCo6UC9Fj5LyQ";
        const sheetUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json`;

        fetch(sheetUrl)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch Google Sheet JSON");
                return res.text();
            })
            .then(text => {
                const parsed = parseGoogleSheetJSON(text);
                if (parsed && parsed.length > 0) {
                    setInterns(parsed);
                    try {
                        localStorage.setItem('techroxx_talent_directory_v2', JSON.stringify(parsed));
                    } catch (e) {
                        console.warn("Failed to write to localStorage cache:", e);
                    }
                }
            })
            .catch(err => {
                console.error("Google Sheet dynamic load failed. Operating on local cache.", err);
            });
    }, []);

    // Dynamically fetch and parse 1.txt on mount to enable live updates
    useEffect(() => {
        loadJobsData()
            .then(text => {
                const parsedJobs = parseJDs(text);
                if (parsedJobs && parsedJobs.length > 0) {
                    setJobs(parsedJobs);
                }
            })
            .catch(err => {
                console.warn("Using pre-populated local JDs as dynamic load failed:", err);
            });
    }, []);

    const handleOpenJD = (job) => {
        setSelectedJob(job);
        setShowApplyForm(false);
        setSubmitted(false);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitting(true);
        // Simulate premium cloud API submission
        setTimeout(() => {
            setSubmitting(false);
            setSubmitted(true);
            setTimeout(() => {
                setSelectedJob(null);
                setShowApplyForm(false);
                setSubmitted(false);
            }, 3500);
        }, 1500);
    };

    const getSocialIcon = (key) => {
        switch (key) {
            case 'linkedin': return 'fab fa-linkedin-in';
            case 'twitter': return 'fab fa-twitter';
            case 'github': return 'fab fa-github';
            case 'instagram': return 'fab fa-instagram';
            default: return 'fas fa-link';
        }
    };

    // Derive unique departments and roles from loaded interns
    const uniqueDepts = [...new Set(interns.map(i => i.department).filter(Boolean))].sort();
    const uniqueRoles = [...new Set(interns.map(i => i.role).filter(Boolean))].sort();

    // Filter interns
    const filteredInterns = interns.filter(intern => {
        const query = searchQuery.toLowerCase();
        const name = (intern.name || '').toLowerCase();
        const id = (intern.internId || '').toLowerCase();
        const role = (intern.role || '').toLowerCase();
        const dept = (intern.department || '').toLowerCase();
        const skills = (intern.skills || '').toLowerCase();
        const bio = (intern.bio || '').toLowerCase();
        
        const matchesSearch = 
            name.includes(query) ||
            id.includes(query) ||
            role.includes(query) ||
            dept.includes(query) ||
            skills.includes(query) ||
            bio.includes(query);
            
        const matchesDept = !selectedDept || intern.department === selectedDept;
        const matchesRole = !selectedRole || intern.role === selectedRole;
        
        return matchesSearch && matchesDept && matchesRole;
    });

    // Render beautiful initials placeholder with specialized color theme gradients by domain
    const renderInitialsAvatar = (intern, isLarge = false) => {
        const initials = getInitials(intern.name);
        let gradient = 'linear-gradient(135deg, #64748b 0%, #475569 100%)';
        const teamLower = (intern.role || intern.department || '').toLowerCase();

        if (teamLower.includes('machine learning') || teamLower.includes('ml')) {
            gradient = 'linear-gradient(135deg, var(--secondary-blue) 0%, var(--primary-navy) 100%)';
        } else if (teamLower.includes('generative ai') || teamLower.includes('gen ai')) {
            gradient = 'linear-gradient(135deg, var(--secondary-blue) 0%, var(--primary-navy) 100%)';
        } else if (teamLower.includes('software') || teamLower.includes('web') || teamLower.includes('dev')) {
            gradient = 'linear-gradient(135deg, #64748b 0%, #334155 100%)';
        } else if (teamLower.includes('analyst') || teamLower.includes('data')) {
            gradient = 'linear-gradient(135deg, #94a3b8 0%, #64748b 100%)';
        } else if (teamLower.includes('hr') || teamLower.includes('talent')) {
            gradient = 'linear-gradient(135deg, var(--primary-brand) 0%, var(--secondary-blue) 100%)';
        } else if (teamLower.includes('content') || teamLower.includes('writing')) {
            gradient = 'linear-gradient(135deg, var(--primary-brand) 0%, #ffedd5 100%)';
        } else if (teamLower.includes('embedded') || teamLower.includes('hardware') || teamLower.includes('pcb')) {
            gradient = 'linear-gradient(135deg, var(--primary-brand) 0%, #7c2d12 100%)';
        }

        return (
            <div style={{
                width: '100%',
                height: '100%',
                background: gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: isLarge ? '3.5rem' : '1.4rem',
                fontFamily: 'var(--font-head)',
                textShadow: '0 2px 4px rgba(0,0,0,0.15)',
                letterSpacing: '0.5px'
            }}>
                {initials}
            </div>
        );
    };

    // Early return for individual profile subview
    if (profileId) {
        const intern = interns.find(i => String(i.internId).trim() === String(profileId).trim());
        
        if (!intern) {
            return (
                <div style={{ background: 'var(--bg-dark)', minHeight: '80vh', padding: '100px 0', display: 'flex', alignItems: 'center' }}>
                    <div className="container" style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '4.5rem', color: 'var(--primary-brand)', marginBottom: '25px', filter: 'drop-shadow(0 0 15px rgba(239, 68, 68, 0.3))' }}>
                            <i className="fas fa-user-slash"></i>
                        </div>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2.2rem', fontWeight: 800, fontFamily: 'var(--font-head)', marginBottom: '15px' }}>Profile Not Found</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto 35px', lineHeight: 1.6 }}>
                            The intern profile you requested does not exist, is inactive, or has visibility restrictions.
                        </p>
                        <button 
                            onClick={() => navigate('/careers')} 
                            className="profile-back-btn"
                        >
                            <i className="fas fa-arrow-left" style={{ marginRight: '10px' }}></i> Return to Directory
                        </button>
                    </div>
                </div>
            );
        }

        // Parse skills comma separated string to tags array
        const skillsList = intern.skills 
            ? intern.skills.split(',').map(s => s.trim()).filter(Boolean) 
            : [];

        // Image fallback setup
        const lastFour = intern.internId ? intern.internId.slice(-4).toUpperCase() : '';
        let imageUrl = '';
        if (intern.image && (intern.image.startsWith('http') || intern.image.startsWith('/') || intern.image.startsWith('data:'))) {
            imageUrl = intern.image;
        } else if (lastFour) {
            imageUrl = `/assets/images/interns/${lastFour}.jpg`;
        }
        const hasImage = imageUrl && !failedImages[intern.internId];

        return (
            <>
                
                <div className="intern-profile-page">
                <div style={{ position: 'absolute', top: '10%', left: '15%', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.05)', filter: 'blur(80px)', pointerEvents: 'none' }}></div>
                <div style={{ position: 'absolute', bottom: '15%', right: '10%', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.04)', filter: 'blur(100px)', pointerEvents: 'none' }}></div>

                <div className="intern-profile-inner">
                    <button 
                        onClick={() => navigate('/careers')} 
                        className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[var(--surface-primary)] hover:bg-[#171715] text-[var(--text-main)] hover:text-white font-bold rounded-full border border-[var(--border)] hover:border-[#171715] transition-all duration-300 hover:-translate-x-1 hover:shadow-lg hover:shadow-red-500/25 cursor-pointer mb-5 text-sm shadow-sm"
                    >
                        <i className="fas fa-arrow-left"></i> Back to Intern Directory
                    </button>

                    <div style={{ position: 'relative', background: 'var(--surface-primary)', border: '1px solid var(--border)', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.06)', zIndex: 10 }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr', minHeight: '440px' }} className="md:grid-cols-12-profile">
                            
                            <div className="profile-card-grid" style={{ display: 'contents' }}>
                            <div className="profile-card-image-panel">
                                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(23,23,21,0.06) 0%, rgba(200,242,102,0.1) 100%)', zIndex: 0 }}></div>
                                {hasImage ? (
                                    <div style={{ width: '100%', height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                                        <img src={imageUrl} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(20px)', opacity: 0.3, transform: 'scale(1.1)', pointerEvents: 'none' }} />
                                        <img src={imageUrl} alt={`${intern.name} - ${intern.role}`} onError={() => handleImageError(intern.internId)} style={{ width: '100%', height: '100%', objectFit: 'contain', position: 'relative', zIndex: 10, padding: '8px', transition: 'transform 0.7s ease' }} />
                                    </div>
                                ) : (
                                    renderInitialsAvatar(intern, true)
                                )}
                            </div>

                            <div className="profile-card-info-panel">
                                <span style={{ display: 'inline-block', alignSelf: 'flex-start', background: 'rgba(23,23,21,0.08)', color: 'var(--primary-brand)', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '5px 14px', borderRadius: '999px', marginBottom: '12px' }}>Active Intern</span>
                                
                                <h1 style={{ fontSize: 'clamp(1.1rem, 4vw, 1.5rem)', fontWeight: 900, background: 'linear-gradient(135deg, rgba(23,23,21,0.06) 0%, rgba(200,242,102,0.05) 100%)', border: '1px solid rgba(200,242,102,0.4)', borderLeft: '4px solid var(--primary-brand)', padding: '12px 16px', borderRadius: '12px', marginBottom: '10px', lineHeight: 1.3 }}>
                                    <span style={{ color: 'var(--text-main)' }}>{intern.name}</span>
                                </h1>
                                <h2 style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-cse)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>{intern.role}</h2>

                                <div style={{ background: 'var(--surface-secondary)', border: '1px solid var(--border)', borderLeft: '4px solid var(--primary-brand)', padding: '14px 16px', borderRadius: '12px', marginBottom: '14px' }}>
                                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.65, margin: 0 }}>
                                        {intern.bio || "This intern is currently scaling up their technical profiles. A professional biography will be uploaded shortly as onboarding milestones are completed."}
                                    </p>
                                </div>

                                <div style={{ background: 'var(--surface-secondary)', border: '1px solid var(--border)', padding: '14px 16px', borderRadius: '12px', marginBottom: '14px' }}>
                                    <h3 style={{ fontSize: '0.68rem', fontWeight: 900, color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px', marginTop: 0 }}>Skills & Expertise</h3>
                                    {skillsList.length > 0 ? (
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                            {skillsList.map((skill, idx) => (
                                                <span key={idx} style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-main)', background: 'var(--surface-primary)', border: '1px solid var(--border)', padding: '5px 10px', borderRadius: '6px' }}>{skill}</span>
                                            ))}
                                        </div>
                                    ) : (
                                        <p style={{ fontSize: '0.75rem', fontStyle: 'italic', color: 'var(--text-muted)', margin: 0 }}>Skills list is compiling from onboarding registration forms.</p>
                                    )}
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '14px' }}>
                                    {[
                                        { icon: 'fa-id-card', label: 'Intern ID', value: intern.internId },
                                        { icon: 'fa-sitemap', label: 'Department', value: intern.department },
                                        { icon: 'fa-users', label: 'Batch', value: intern.batch },
                                        { icon: 'fa-calendar-alt', label: 'Joined', value: intern.joiningDate || 'N/A' },
                                    ].map(({ icon, label, value }) => (
                                        <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.72rem', padding: '10px 12px', background: 'var(--surface-secondary)', border: '1px solid var(--border)', borderRadius: '10px', gap: '6px' }}>
                                            <span style={{ color: 'var(--text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                                                <i className={`fas ${icon}`} style={{ color: 'var(--primary-brand)' }}></i>
                                                <span className="hidden sm:inline">{label}:</span>
                                            </span>
                                            <span style={{ background: 'rgba(23,23,21,0.08)', color: 'var(--primary-brand)', padding: '3px 8px', borderRadius: '6px', fontWeight: 700, fontSize: '0.68rem', textAlign: 'right', wordBreak: 'break-all' }}>{value}</span>
                                        </div>
                                    ))}
                                    {intern.university && (
                                        <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.72rem', padding: '10px 12px', background: 'var(--surface-secondary)', border: '1px solid var(--border)', borderRadius: '10px', gap: '8px' }}>
                                            <span style={{ color: 'var(--text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                <i className="fas fa-graduation-cap" style={{ color: 'var(--primary-brand)' }}></i> College:
                                            </span>
                                            <span style={{ background: 'rgba(23,23,21,0.08)', color: 'var(--primary-brand)', padding: '3px 8px', borderRadius: '6px', fontWeight: 700, fontSize: '0.68rem', textAlign: 'right' }}>{intern.university}</span>
                                        </div>
                                    )}
                                </div>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
                                    {intern.linkedin ? (
                                        <a href={intern.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 14px', borderRadius: '8px', fontSize: '0.72rem', fontWeight: 700, background: 'rgba(0,119,181,0.1)', color: '#0077b5', border: '1px solid rgba(0,119,181,0.2)', textDecoration: 'none', transition: 'all 0.3s ease' }}>
                                            <i className="fab fa-linkedin-in"></i> LinkedIn
                                        </a>
                                    ) : (
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 14px', borderRadius: '8px', fontSize: '0.72rem', fontWeight: 700, background: 'var(--surface-secondary)', color: 'var(--text-muted)', border: '1px solid var(--border)', opacity: 0.6, cursor: 'not-allowed' }}>
                                            <i className="fab fa-linkedin-in"></i> LinkedIn
                                        </span>
                                    )}
                                    {intern.github && (
                                        <a href={intern.github} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 14px', borderRadius: '8px', fontSize: '0.72rem', fontWeight: 700, background: 'var(--surface-secondary)', color: 'var(--text-main)', border: '1px solid var(--border)', textDecoration: 'none', transition: 'all 0.3s ease' }}>
                                            <i className="fab fa-github"></i> GitHub
                                        </a>
                                    )}
                                    {intern.portfolio && (
                                        <a href={intern.portfolio} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 14px', borderRadius: '8px', fontSize: '0.72rem', fontWeight: 700, background: 'var(--surface-secondary)', color: 'var(--color-cse)', border: '1px solid var(--border)', textDecoration: 'none', transition: 'all 0.3s ease' }}>
                                            <i className="fas fa-globe"></i> Portfolio
                                        </a>
                                    )}
                                </div>
                            </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </>
        );
    }

    return (
        <>
            {/* Modal Detail Overlay Form Box - Extremely high z-index avoids navbar disturbance */}
            {selectedJob && (
                <div className="modal-backdrop" onClick={() => setSelectedJob(null)}>
                    <div className="modal-content-wrapper glass-panel" onClick={(e) => e.stopPropagation()} style={{ maxWidth: showApplyForm ? '600px' : '820px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                        
                        {/* 1. Modal Pinned Header */}
                        <div className="modal-header">
                            <div>
                                <span className="modal-badge-role" style={{ display: 'inline-block', background: 'rgba(23, 23, 21, 0.08)', color: 'var(--primary-brand)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
                                    {showApplyForm ? 'Quick Application' : 'Internship Track Offer'}
                                </span>
                                <h2 style={{ color: 'var(--text-main)', fontSize: '1.6rem', fontWeight: 800, margin: '0 0 5px 0', fontFamily: 'var(--font-head)', lineHeight: 1.2 }}>
                                    {selectedJob.title}
                                </h2>
                                <h3 style={{ color: 'var(--secondary-blue)', fontSize: '0.9rem', fontWeight: 700, margin: 0, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    {showApplyForm ? 'Omitted phone details for security' : selectedJob.dept}
                                </h3>
                            </div>
                            <button className="modal-close-btn" onClick={() => setSelectedJob(null)} aria-label="Close modal">
                                <X size={20} />
                            </button>
                        </div>
                        
                        {/* 2. Modal Scrollable Body */}
                        <div className="modal-body">
                            {!showApplyForm ? (
                                // Full JD Layout Body
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                                    {/* Metrics Grid */}
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '15px', background: 'var(--surface-secondary)', padding: '20px', borderRadius: '16px', border: '1px solid var(--border)' }}>
                                        <div>
                                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Location</div>
                                            <div style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 600, marginTop: '3px', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={14} className="text-[#171715]" />{selectedJob.location}</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Duration</div>
                                            <div style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 600, marginTop: '3px', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} className="text-[#171715]" />{selectedJob.duration}</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Stipend</div>
                                            <div style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 600, marginTop: '3px', display: 'flex', alignItems: 'center', gap: '4px' }}><Wallet size={14} className="text-[#10b981]" />{selectedJob.stipend}</div>
                                        </div>
                                        {selectedJob.eligibility && (
                                            <div>
                                                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Eligibility</div>
                                                <div style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 600, marginTop: '3px', display: 'flex', alignItems: 'center', gap: '4px' }}><GraduationCap size={14} className="text-[#171715]" />{selectedJob.eligibility}</div>
                                            </div>
                                        )}
                                    </div>

                                    {/* JD text content sections */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                                        {selectedJob.responsibilities && selectedJob.responsibilities.length > 0 && (
                                            <div>
                                                <h3 style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: 800, borderBottom: 'var(--glass-border)', paddingBottom: '6px', marginBottom: '12px' }}>
                                                    Key Responsibilities
                                                </h3>
                                                <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                    {selectedJob.responsibilities.map((resp, i) => (
                                                        <li key={i} style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                                                            {resp}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {selectedJob.requirements && selectedJob.requirements.length > 0 && (
                                            <div>
                                                <h3 style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: 800, borderBottom: 'var(--glass-border)', paddingBottom: '6px', marginBottom: '12px' }}>
                                                    Candidate Requirements
                                                </h3>
                                                <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                    {selectedJob.requirements.map((req, i) => (
                                                        <li key={i} style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                                                            {req}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {selectedJob.perks && selectedJob.perks.length > 0 && (
                                            <div>
                                                <h3 style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: 800, borderBottom: 'var(--glass-border)', paddingBottom: '6px', marginBottom: '12px' }}>
                                                    Perks & Career Outcomes
                                                </h3>
                                                <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                    {selectedJob.perks.map((perk, i) => (
                                                        <li key={i} style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                                                            {perk}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                // Quick Apply Form Layout Body
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    {!submitted ? (
                                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                            <div className="form-group">
                                                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Full Name</label>
                                                <input 
                                                    type="text" 
                                                    name="name" 
                                                    value={formData.name} 
                                                    onChange={handleInputChange} 
                                                    required 
                                                    placeholder="Enter your full name" 
                                                    className="careers-form-input"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Email Address</label>
                                                <input 
                                                    type="email" 
                                                    name="email" 
                                                    value={formData.email} 
                                                    onChange={handleInputChange} 
                                                    required 
                                                    placeholder="name@university.edu" 
                                                    className="careers-form-input"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Resume Link (Google Drive / OneDrive / GitHub)</label>
                                                <input 
                                                    type="url" 
                                                    name="resume" 
                                                    value={formData.resume} 
                                                    onChange={handleInputChange} 
                                                    required 
                                                    placeholder="https://drive.google.com/..." 
                                                    className="careers-form-input"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Brief Note to Recruiter</label>
                                                <textarea 
                                                    name="coverLetter" 
                                                    value={formData.coverLetter} 
                                                    onChange={handleInputChange} 
                                                    rows="3" 
                                                    placeholder="Tell us why you are a great fit for this track..." 
                                                    className="careers-form-input"
                                                    style={{ resize: 'vertical' }}
                                                ></textarea>
                                            </div>
                                        </form>
                                    ) : (
                                        <div style={{ textAlign: 'center', padding: '30px 10px' }}>
                                            <div style={{
                                                width: '64px',
                                                height: '64px',
                                                borderRadius: '50%',
                                                background: 'rgba(16, 185, 129, 0.1)',
                                                border: '2px solid #10b981',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: '#10b981',
                                                fontSize: '2rem',
                                                margin: '0 auto 20px',
                                                boxShadow: '0 0 20px rgba(16, 185, 129, 0.3)'
                                            }}>
                                                <i className="fas fa-check"></i>
                                            </div>
                                            <h2 style={{ color: 'var(--text-main)', fontSize: '1.6rem', fontWeight: 800, margin: '0 0 10px 0', fontFamily: 'var(--font-head)' }}>Transmission Successful</h2>
                                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '380px', margin: '0 auto' }}>
                                                Thank you, <strong>{formData.name}</strong>! Your application has been logged and compiled in our candidate database. We will review your profile and reach out shortly.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="modal-footer">
                            {!showApplyForm ? (
                                // JD Apply buttons
                                <div style={{ display: 'flex', width: '100%', gap: '15px' }}>
                                    <a
                                        href="https://docs.google.com/forms/d/e/1FAIpQLSdYN28XX-UcjK2d5rRNk8KqjauKb16ZpqE7XitrO8rWwGgRoA/viewform?usp=header"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary"
                                        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 25px', fontSize: '0.9rem', fontWeight: 700, width: '100%', justifyContent: 'center', textDecoration: 'none' }}
                                    >
                                        Apply For This Internship <ExternalLink size={15} />
                                    </a>
                                </div>
                            ) : (
                                // Form Action buttons
                                !submitted && (
                                    <div style={{ display: 'flex', width: '100%', gap: '15px' }}>
                                        <button 
                                            type="button" 
                                            onClick={() => setShowApplyForm(false)}
                                            className="btn btn-secondary" 
                                            style={{ flex: '1 1 120px', padding: '12px', background: 'var(--surface-secondary)', border: '1px solid var(--border)', color: 'var(--text-main)' }}
                                        >
                                            Back to JD
                                        </button>
                                        <button 
                                            type="button"
                                            onClick={handleSubmit}
                                            className="btn btn-primary" 
                                            disabled={submitting}
                                            style={{ flex: '2 1 200px', padding: '12px', background: submitting ? 'rgba(239, 68, 68, 0.4)' : '' }}
                                        >
                                            {submitting ? (
                                                <><i className="fas fa-spinner fa-spin" style={{ marginRight: '8px' }}></i> Transmitting...</>
                                            ) : (
                                                <><i className="fas fa-paper-plane" style={{ marginRight: '8px' }}></i> Submit Application</>
                                            )}
                                        </button>
                                    </div>
                                )
                            )}
                        </div>

                    </div>
                </div>
            )}

            {/* Page Header Banner */}
            <div className="page-header-banner" style={{ '--header-bg-img': "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600')" }}>
                <div className="container relative z-10" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '30px' }}>
                    <div className="page-header-content text-left" style={{ flex: '1 1 500px', maxWidth: '650px' }}>
                        <span className="page-header-badge">
                            <GraduationCap size={14} className="inline mr-1" /> Talent Ecosystem
                        </span>
                        <h1 className="page-header-title">Careers &amp; Internships</h1>
                        <p className="page-header-desc" style={{ margin: '0 0 24px 0', maxWidth: '100%' }}>Join a premier technology learning ecosystem. We bridge academics and industry by empowering young minds in advanced hardware design, VLSI layouts, embedded networks, and real-world intelligence tracks.</p>
                        <a href="#jobs-list" className="btn btn-primary inline-flex items-center gap-2">
                            <Search size={15} /> Search Opportunities
                        </a>
                    </div>
                    
                    {/* Visual Apple Light Card element on the right */}
                    <div style={{
                        flex: '1 1 380px',
                        maxWidth: '460px',
                        width: '100%',
                        borderRadius: '20px',
                        overflow: 'hidden',
                        position: 'relative',
                        zIndex: 1,
                        padding: '24px 28px',
                        background: '#FFFFFF',
                        border: '1px solid rgba(200, 184, 173, 0.45)',
                        boxShadow: '0 12px 36px rgba(23, 23, 21, 0.12)',
                        textAlign: 'left'
                    }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(200, 184, 173, 0.35)', paddingBottom: '12px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Sparkles size={16} className="text-[#171715]" />
                                    <span style={{ fontSize: '0.8rem', color: '#171715', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Recruitment Portal</span>
                                </div>
                                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px rgba(16, 185, 129, 0.6)' }}></span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div style={{ fontSize: '0.9rem', color: '#14040C', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(23, 23, 21, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <Laptop size={16} className="text-[#171715]" />
                                    </div>
                                    <span><strong>Active Internships:</strong> 11 Specialized Tracks</span>
                                </div>
                                <div style={{ fontSize: '0.9rem', color: '#14040C', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(23, 23, 21, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <GraduationCap size={16} className="text-[#171715]" />
                                    </div>
                                    <span><strong>Cohort Setup:</strong> Experience-Based Program</span>
                                </div>
                            </div>
                            <div style={{ fontSize: '0.8rem', color: '#66535D', lineHeight: 1.55, borderTop: '1px solid rgba(200, 184, 173, 0.35)', paddingTop: '12px' }}>
                                Direct industry partnerships pipeline empowering engineering students through structured milestone prototypes.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Opportunities Section */}
            <section id="jobs-list" className="section-padding gallery-page animate-enter" style={{ background: 'var(--bg-dark)', paddingTop: '60px' }}>
                <Reveal>
                <div className="container">
                    <h2 className="section-title">Active Opportunities</h2>
                    <p className="section-subtitle">Select a Track to Accelerate Your Technical Career</p>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginTop: '40px' }}>
                        {jobs.map(job => (
                            <div key={job.id} className="glass-panel job-card" style={{
                                padding: '30px',
                                borderRadius: '20px',
                                border: '1px solid rgba(200, 184, 173, 0.45)',
                                background: 'var(--surface-primary)',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                position: 'relative',
                                overflow: 'hidden',
                                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                            }}>
                                <div className="job-card-glow" style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'radial-gradient(circle, rgba(23, 23, 21, 0.03) 0%, transparent 60%)', opacity: 0, transition: 'opacity 0.4s ease', pointerEvents: 'none' }}></div>
                                
                                <div style={{ position: 'relative', zIndex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '15px' }}>
                                        <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '4px 10px', borderRadius: '15px', background: 'rgba(23, 23, 21, 0.08)', color: '#171715', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{job.dept}</span>
                                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary-brand)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <MapPin size={13} /> {job.location}
                                        </span>
                                    </div>
                                    
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', fontFamily: 'var(--font-head)', margin: '0 0 10px 0', lineHeight: 1.3 }}>{job.title}</h3>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{job.type} • {job.stipend}</div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 20px 0' }}>{job.desc}</p>
                                </div>
                                
                                <button 
                                    className="btn btn-primary" 
                                    onClick={() => handleOpenJD(job)}
                                    style={{
                                        position: 'relative',
                                        zIndex: 1,
                                        width: '100%',
                                        padding: '10px',
                                        fontSize: '0.85rem',
                                        fontWeight: 700,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '8px'
                                    }}
                                >
                                    View Full JD & Apply <ArrowRight size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
                </Reveal>
            </section>

            {/* Intern Spotlight Section */}
            <section className="section-padding team-section" style={{ background: 'var(--bg-dark)', borderTop: '1px solid rgba(220, 38, 38, 0.08)' }}>
                <div className="container">
                    <h2 className="section-title">Interns Spotlight</h2>
                    <p className="section-subtitle">Our Talented Intern Cohort Grouped by Domain</p>

                    {/* Search & Filter Controls */}
                    <div className="directory-filters-bar">
                        <div className="filter-input-group">
                            <i className="fas fa-search filter-search-icon"></i>
                            <input 
                                type="text" 
                                placeholder="Search interns by name, ID, skills..." 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="filter-search-input"
                            />
                        </div>
                        <div className="filter-select-group">
                            <div className="select-wrapper">
                                <i className="fas fa-sitemap select-icon"></i>
                                <select 
                                    value={selectedDept} 
                                    onChange={(e) => setSelectedDept(e.target.value)}
                                    className="filter-select"
                                >
                                    <option value="">All Departments</option>
                                    {uniqueDepts.map(dept => (
                                        <option key={dept} value={dept}>{dept}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="select-wrapper">
                                <i className="fas fa-tag select-icon"></i>
                                <select 
                                    value={selectedRole} 
                                    onChange={(e) => setSelectedRole(e.target.value)}
                                    className="filter-select"
                                >
                                    <option value="">All Roles</option>
                                    {uniqueRoles.map(role => (
                                        <option key={role} value={role}>{role}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div style={{ marginTop: '20px' }}>
                        {filteredInterns.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '60px 20px', background: 'var(--bg-panel)', borderRadius: '20px', border: '1px dashed rgba(239, 68, 68, 0.2)', marginTop: '30px' }}>
                                <i className="fas fa-users-slash" style={{ fontSize: '3rem', color: 'var(--text-muted)', marginBottom: '15px' }}></i>
                                <h3 style={{ color: 'var(--text-main)', fontSize: '1.25rem', fontFamily: 'var(--font-head)', marginBottom: '8px' }}>
                                    {interns.length === 0 ? 'Intern profiles will be updated soon.' : 'No Profiles Match Your Filters'}
                                </h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '400px', margin: '0 auto' }}>
                                    {interns.length === 0 
                                        ? 'Our onboarding portal is compiling profile documents. Check back shortly.' 
                                        : 'Try adjusting your search terms or clearing your category filters.'}
                                </p>
                                {interns.length > 0 && (
                                    <button 
                                        onClick={() => { setSearchQuery(''); setSelectedDept(''); setSelectedRole(''); }} 
                                        className="btn btn-secondary" 
                                        style={{ marginTop: '15px', padding: '8px 20px', fontSize: '0.85rem' }}
                                    >
                                        Clear Filters
                                    </button>
                                )}
                            </div>
                        ) : (
                            Object.entries(
                                filteredInterns.reduce((acc, intern) => {
                                    const role = intern.role || 'Other Cohort';
                                    if (!acc[role]) acc[role] = [];
                                    acc[role].push(intern);
                                    return acc;
                                }, {})
                            ).map(([roleName, roleInterns]) => (
                                <div key={roleName} className="intern-role-group" style={{ marginBottom: '45px' }}>
                                    <div className="intern-role-header">
                                        <span className="intern-role-badge">
                                            <i className={
                                                roleName.toLowerCase().includes('ml') || roleName.toLowerCase().includes('ai') ? 'fas fa-brain' :
                                                roleName.toLowerCase().includes('embedded') || roleName.toLowerCase().includes('h/w') || roleName.toLowerCase().includes('hardware') ? 'fas fa-microchip' :
                                                roleName.toLowerCase().includes('software') || roleName.toLowerCase().includes('dev') || roleName.toLowerCase().includes('web') ? 'fas fa-code' :
                                                roleName.toLowerCase().includes('hr') || roleName.toLowerCase().includes('talent') || roleName.toLowerCase().includes('onboarding') ? 'fas fa-users-cog' :
                                                roleName.toLowerCase().includes('content') || roleName.toLowerCase().includes('writing') ? 'fas fa-pen-nib' :
                                                roleName.toLowerCase().includes('analyst') || roleName.toLowerCase().includes('marketing') ? 'fas fa-chart-line' : 'fas fa-user-graduate'
                                            }></i> {roleName}
                                        </span>
                                        <span className="intern-count-tag">{roleInterns.length} Active {roleInterns.length === 1 ? 'Intern' : 'Interns'}</span>
                                    </div>
                                    
                                    <div className="interns-grid">
                                        {roleInterns.map((intern, i) => {
                                            const lastFour = intern.internId ? intern.internId.slice(-4).toUpperCase() : '';
                                            let imageUrl = '';
                                            if (intern.image && (intern.image.startsWith('http') || intern.image.startsWith('/') || intern.image.startsWith('data:'))) {
                                                imageUrl = intern.image;
                                            } else if (lastFour) {
                                                imageUrl = `/assets/images/interns/${lastFour}.jpg`;
                                            }
                                            const hasImage = imageUrl && !failedImages[intern.internId];

                                            return (
                                                <div 
                                                    key={i} 
                                                    className="intern-card animate-enter"
                                                    onClick={() => navigate(`/careers/${intern.internId}`)}
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    <div className="intern-card-glow"></div>
                                                    <div className="intern-avatar-wrapper">
                                                        {hasImage ? (
                                                            <img 
                                                                src={imageUrl} 
                                                                alt={intern.name} 
                                                                onError={() => handleImageError(intern.internId)}
                                                                className="intern-photo-img"
                                                            />
                                                        ) : (
                                                            renderInitialsAvatar(intern)
                                                        )}
                                                        <div className="intern-hover-overlay">
                                                            <span className="overlay-view-profile">View Profile <i className="fas fa-chevron-right"></i></span>
                                                        </div>
                                                    </div>
                                                    
                                                    <hr className="intern-divider" />
                                                    
                                                    <div className="intern-card-info">
                                                        <h4 className="intern-card-name">{intern.name}</h4>
                                                        <div className="intern-id-badge">
                                                            <span className="id-label">Intern ID:</span>
                                                            <span className="id-val">{intern.internId || 'TR-2026-N/A'}</span>
                                                        </div>
                                                        <div className="intern-card-role">{intern.role}</div>
                                                        
                                                        <div className="intern-card-socials-row">
                                                            {intern.linkedin && (
                                                                <a 
                                                                    href={intern.linkedin} 
                                                                    target="_blank" 
                                                                    rel="noopener noreferrer" 
                                                                    className="intern-card-social-icon linkedin"
                                                                    onClick={(e) => e.stopPropagation()}
                                                                >
                                                                    <i className="fab fa-linkedin-in"></i>
                                                                </a>
                                                            )}
                                                            {intern.github && (
                                                                <a 
                                                                    href={intern.github} 
                                                                    target="_blank" 
                                                                    rel="noopener noreferrer" 
                                                                    className="intern-card-social-icon github"
                                                                    onClick={(e) => e.stopPropagation()}
                                                                >
                                                                    <i className="fab fa-github"></i>
                                                                </a>
                                                            )}
                                                            {intern.portfolio && (
                                                                <a 
                                                                    href={intern.portfolio} 
                                                                    target="_blank" 
                                                                    rel="noopener noreferrer" 
                                                                    className="intern-card-social-icon portfolio"
                                                                    onClick={(e) => e.stopPropagation()}
                                                                >
                                                                    <i className="fas fa-globe"></i>
                                                                </a>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Custom Embedded CSS */}
            
        </>
    );
};

export default Careers;
