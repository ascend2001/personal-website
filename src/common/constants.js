// eslint-disable-next-line import/prefer-default-export
import { BookOpenIcon, GlobeIcon, UsersIcon } from 'lucide-react';
import { BsYoutube } from 'react-icons/bs';
import { FaLink, FaVideo, FaFilePowerpoint } from 'react-icons/fa';
import { IoLogoGithub } from 'react-icons/io5';
import { SiDevpost } from 'react-icons/si';
import bpLogo from '../assets/bp-logo.png';
import uclaLogo from '../assets/uclaLogo.png';
import climateChangeLogo from '../assets/climateChangeLogo.png';
import IEEELogo from '../assets/IEEELogo.png';
import oracleLogo from '../assets/oracle-img.svg';
import ezEvLogo from '../assets/ezEvLogo.jpeg';
import externLogo from '../assets/externLogo.png';
import FOTCApp from '../assets/fotc.png';
import TCKLogo from '../assets/tck-logo.svg';
import stdetector from '../assets/icon-logo.svg';
import mlbThumbnail from '../assets/baseball.png';
import smartTherapy from '../assets/smart-therapy.svg';
import chatTracker from '../assets/ChatTracker.svg';
import TimeExperiment from '../assets/TimeExperiment.svg';
import blueprintWhite from '../assets/blueprint-logo-white.svg';

export const ModalStyles = {
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: '#1c1917',
    border: 'none',
    maxHeight: '80vh',
    overflowY: 'auto',
  },
  overlay: {
    backgroundColor: '#1e293b',
    opacity: '0.98',
    zIndex: '20',
  },
};

const OracleInternWork = ['Converted a monthly Home Energy Report email to an external user-facing MERN-stack web application that presents dynamically updated data insights and a carbon footprint calculator, using real-time energy consumption data collected from Oracle Smart Energy Meters, to over 1 million+ active users.',
  'Augmented the data insights with a recommendation algorithm to recommend personalized energy efficiency and decarbonization tips to each user based on their energy consumption data, view their hypothetical consumption, and filter based on months, and years.'];

const OracleWork = ['Developed large-scale distributed full-stack applications and ETL pipelines for energy consumption analytics, supporting 450+ U.S. utility companies and 200M+ customer accounts, including energy baseline and rebates calculation services',
  'Engineered multilingual notifications, seasonal savings rankings, and rebate trend modules using Java Spring, React, and Node.js, leveraging Nomad, Nexus, and Chef for scalable deployments; increased customer onboarding by 28% and user engagement by 15%',
  'Modernized 15+ Java Spring Dropwizard microservices by upgrading from Java 8 to Java 21, to Dropwizard 4, to OAuth2, dockerizing the applications, orchestrating multi-region deployments, reviewing peer-written and agent-written pull requests to ensure adherence to coding standards, reducing unstable releases by ~30% and improving backlog resolution by ~20%',
  'Owned the end-to-end migration of Personally Identifiable Information (PII) workloads from MySQL to Oracle Autonomous Database across 5+ Java Dropwizard microservices, reducing query latency by ~20% for systems processing ~4 TB of monthly data',
  'Led schema redesign, SQL optimization, ETL reconciliation, JDBC integration, data validation, and zero-downtime rollout planning across 20 database tables spanning 5 years of historical data, ensuring migration accuracy and application compatibility',
  'Converted a Jupyter notebook prototype into a production-grade PySpark, Hive, Hadoop, and MySQL ETL pipeline to process time-series energy data from 100M+ customers, enabling hourly savings insights for a beta service deployed across 50 utility companies',
  'Strengthened observability across 10 Java microservices using Prometheus, Grafana,,alert routing, JVM monitoring, logging, and Oozie workflow telemetry to monitor energy data processing and system health, reducing SLA resolution time by 12% and on-call support tickets by 50%',
  'Improved engineering quality across 10+ products by writing unit tests, integration tests and end-to-end tests using JUnit, Mockito, leading bug triaging and RCAs with end-to-end release ownership, increasing automated test coverage to 90%+',
];

const EzEvWork = ['Led the V2.0 evolution of an EV-mobility platform built on Expo, React Native, and Frappe v15 end to end from integrating Razorpay, WhatsApp, Balin, Firebase Cloud Messaging (FCM), and Google Maps APIs to setting up the release pipeline',
  'Architected a more resilient ride lifecycle using Redux, Redux Persist, and AsyncStorage: persisted ride state across app restarts, reconciled it with the server at sign-in, and tuned polling to 15s / 30s / 60s by ride and app state, with bounded retries, lowering backend compute consumption by 40%.',
  'Improved location-based discovery to up to 500m and ride readiness by reusing suitably recent location data up to 2 minutes old and refereshed after 200m of movement, avoiding duplicate in-flight requests, and guarding against results from prior sessions',
  'Strengthened authentication and push-notification reliability using Expo Notifications and Expo SecureStore with guards against stale asynchronous auth updates and durable push-token synchronization, including shared in-flight sync and capped exponential retry bounded up to 1 hour.',
  'Advanced release readiness by migrating from Expo 53 to Expo 57 and establishing environment-specific app configuration and EAS Build profiles for staging and production.',
  'Instrumented monitoring and metrics on 6 key customer journeys—authentication, discovery and vehicle verification, ride start and active-ride actions, wallet flows, notifications, and support— using PostHog with privacy-redacted logs and standardized safe failure-code reporting with corresponding test coverage.',
  'Built a geospatial docking-station discovery and geofencing layer using Shapely, PyProj, WGS84 transforms and GeoJSON validation, buffered boundaries, bounding-box candidate searches, and precise distance checks',
  'Established a durable push-notification delivery platform with persisted recipient snapshots, batched dispatch, idempotency, and retries, worker-lease recovery and receipt checks using cleanup CRON jobs that run every 5 minutes, and a delivery-health monitoring endpoint that returns a summary on failed or retrying deliveries —backed by operational runbooks and database indexes',
  'Improved engineering enablement and regression confidence with local IoT/test-mode utilities, demo-data seeding, and adding 121 tests using Jest, and Frappe test utilities validating all core business logic flows – payments, notifications, ride tracking, vehicle discovery, and login.',
];

export const Experiences = [
  {
    year: 'September 2026 - Present',
    image: ezEvLogo,
    role: 'Founding Engineer',
    company: 'EzEv',
    description:
        'Bringing affordable EV ridesharing to India, currently serving 5500+ active users, bringing in 550,000+ INR in monthly revenue 3500+ completed monthly rides.',
    work: EzEvWork,
    tags: ['React Native', 'Frappe', 'Python', 'Expo', 'PostHog', 'Jest', 'Redux', 'Docker', 'Codex', 'EAS Build'],
  },
  {
    year: 'July 2023 - April 2026',
    image: oracleLogo,
    role: 'Applications Developer',
    company: 'Oracle',
    description:
        'Full-stack engineer delivering DB migrations, analytics pipelines, and UI features across distributed systems serving 700K+ customers.',
    work: OracleWork,
    tags: ['React', 'Java', 'JUnit', 'GraphQL', 'Dropwizard', 'Nomad', 'Flyway', 'Python', 'Oozie'],
  },
  {
    year: 'June 2022 - September 2022',
    image: oracleLogo,
    role: 'Software Engineering Intern',
    company: 'Oracle',
    description:
        'Built a MERN-stack energy insights web app with personalized decarbonization recommendations and carbon footprint calculator for 1M+ users',
    work: OracleInternWork,
    tags: ['React', 'Node.js', 'Express.js', 'Flask', 'MongoDB'],
  },
];

const LAWork = ['Tutored and facilitated instruction to 300+ students for a lower division Intro to Computer Science course taught in C++ through weekly lectures, code tracing workshops, review sessions, and office hours.',
  'Developed content of class to maximize student learning through weekly content meetings with the instructor to design and walkthrough 20+ assignments through weekly lectures, and project walkthroughs.',
  'Increased student engagement by over 45% by incorporating feedback from students and peer observations to our lecture.'];

const IDEAHacksWork = ['Spearheaded correspondence and detail-oriented negotiations with 30+ sponsors for Southern California’s largest hackathon.',
  'Secured 20% of the sponsorships on the team including Chipotle offering cash prizes of eight $50 gift cards and 2 meals of $100'];

const BPWork = ['Directing organization-wide funding efforts by building a funding guide and pipeline to request for UCLA grants and reimbursements, leading corporate sponsorship outreach and sent out 300+ emails to 60+ prospects, and leading fundraisers throughout the year.',
  'Heading member recruitment by organizing info sessions for different student affinity groups, streamlining the application process that receives 250+ applications all the way through coffee chats, final interviews, deliberation calls, and decisions.',
  'Organizing internal events, cross-chapter and internal socials, and the annual chapter retreat that caters to 40+ members.'];

const ClimateChangeWork = ['Public Health: Built Engineered a climate-sensitive dengue outbreak surveillance pipeline in Python that integrates Retrieval-Augmented Generation (RAG) to parametrize a Cori Rt estimator with temperature-dependent incubation periods; built a structured LLM-as-a-judge validation framework (using Pydantic &amp; Instructor) that successfully flagged critical decision flips in 13 key week-instances, including a missed alert (Rt value of 0.96 vs 1.39) during a hot week.RAG-based system to predict dengue outbreaks, retrieving from epidemiological and climate data sources to support early-warning forecasting',
  'Urban Planning &amp; Energy: Used CityLearn to train Soft Actor-Critic and Q-table reinforcement learning agents, reducing energy burden for a solar-connected district on the electric grid by leveraging load shifting for better demand responseDeveloped and benchmarked adaptive battery-dispatch control algorithms (Rule-Based, Tabular Q-Learning, and Soft Actor-Critic) using Python, CityLearn, and Stable-Baselines3 on a simulated 2-building residential community in Fontana, CA; engineered a custom reward function utilizing state-of-charge (SoC) penalties and pricing signals that successfully optimized load shifting, reducing building-level electricity costs and carbon emissions by 35% while significantly mitigating grid-level peak demand and ramping.',
  'Climate Science: Developed a DeepESD and UNet downscalers to leverage perfect-prognosis statistical downscaling to convert GCM coarse resolution variables to fine resolution projectionsDesigned and trained a PyTorch U-Net and a convolutional network (DeepESD) to statistically downscale daily coarse-resolution (200 km) global climate model predictors to local (10 km) high-resolution precipitation fields over New Zealand; evaluated model performance across a battery of spatial climate indices (RMSE, SDII, P98, RX1day) and projected end-of-century climate change signals under distinct driving GCMs (ACCESS-CM2 and EC-Earth3), while monitoring training energy consumption and carbon footprint using CodeCarbon.',
  'Climate Policy: Built a RAG-based LLM query engine enabling conversational querying using Nationally Determined Contributions (NDCs) documents from the Paris Climate Agreement, trained using prompt based in-context learningDeveloped a Retrieval- Augmented Generation (RAG) and prompting pipeline using LlamaIndex, OpenAI API, prompt-based in context learning and HuggingFace embeddings to classify climate policy documents and extract Scope 1 GHG emissions from unstructured corporate sustainability reports, delivering automated compliance, transition plan verification, and conversational querying between policymakers and compiled report data.',
  'Disaster Monitoring: Built a high-recall Random Forest and Regression Tsunami predictor using USGS (United States Geological Survey) Earthquake data (8k+ events) to predict tsunamis using cycling encoding, ensembling and regularisation to discourage overfitting, and data stratification to work with an imbalanced dataset (tsunamis are rare) to predict what earthquakes could be the precursors to tsunamis based on its magnitude, depth and local geological factors.. Achieved a 97.6% recall and AUC-ROC of 0.984 surpassing traditional rule-based seismological baselines.',
];

export const Activities = [
  {
    company: 'Climate Change AI Virtual Summer School',
    role: 'Student - Certification Track',
    year: 'July 2026 - September 2026',
    description:
        'Intensive program on applied AI for climate action, covering food security, disaster management, and responsible AI development through hands-on coding projects across multiple domains.',
    impact: 'Earned a certification in applied AI for climate action, with hands-on experience in building AI solutions for climate-related challenges.',
    color: 'sky',
    icon: BookOpenIcon,
    image: climateChangeLogo,
    work: ClimateChangeWork,
    location: 'Los Angeles, CA',
  },
  {
    company: 'LA Blueprint',
    role: 'Internal Vice President',
    year: 'January 2022 - June 2023',
    description:
        'Directed organization-wide funding efforts and built a funding pipeline, led corporate sponsorship outreach, directed member recruitment and outreach, and organized internal and cross-chapter events.',
    impact: '60+ sponsors reached, member recruitment scaled to 250+ applicants, 40+ volunteers mobilized, 3+ projects shipped.',
    color: 'coral',
    icon: UsersIcon,
    image: bpLogo,
    work: BPWork,
    location: 'Los Angeles, CA',
  },
  {
    company: 'Undergraduate Learning Assistant Program at UCLA',
    role: 'CS 31 Learning Assistant',
    year: 'September 2021 - June 2022',
    description:
        'Tutored and facilitated instruction to undergraduate students for an Intro to Computer Science course taught in C++ and developed content of class to maximize student learning through weekly content meetings.',
    impact: 'Taught 300+ students how to essential coding skills and boosted student engagement by 45%',
    color: 'sky',
    icon: BookOpenIcon,
    image: uclaLogo,
    work: LAWork,
    location: 'Los Angeles, CA',
  },
  {
    company: 'IEEE at UCLA',
    role: 'Sponsorship Outreach | IDEA Hacks 2021',
    year: 'May 2020 - January 2021',
    description:
        'Spearheaded correspondence and negotiations with sponsors for Southern California’s largest hackathon.',
    impact: 'Secured 20% of overall sponsorships including $600 Chipotle deal.',
    color: 'yellow',
    icon: GlobeIcon,
    image: IEEELogo,
    work: IDEAHacksWork,
    location: 'Los Angeles, CA',
  },
];

const SmartTherapyWork = ['Coordinated a team of 5 people to create a full-stack web application for users to leave reviews on local therapists.',
  'Utilized React, HTML, JavaScript, and CSS to create the frontend interface with login functionality, filtered search, anonymous reviews, dynamically updated ratings, creating accounts, adding favorites, and used React Router to connect all webpages.',
  "Utilized the Fetch API to query a Node server and access data from a MySQL database for the website's front end."];

const ChatTrackerWork = ['Created a chat-tracker that tracks if a user joined, left, or created a chat on an arbitrary platform using C++, OpenMP and STL library.',
  'Used a multi-threaded Hash Table with Binary Search Trees to create the tracker reducing retrieval of data from high-collision buckets',
  'Reduced the performance time of the tracker by over 95% over 70000+ commands for 100+ users received via chat logs.'];

const ReactionWork = ['Used Arduinos, ultrasonic sensors, and motors to set up circuits for data collection from 5+ different motional models.',
  'Engineered an experiment for a research study using C code and Arduinos to measure Reaction Time to light stimuli vs word stimuli.',
  'Utilized SciPy, and polyfit Python libraries to analyze data files, create a fitted model, and present statistically significant scatter plots.'];

const STDWork = ['Built a mobile app to track the sexual health of a user and allow the exchange of sexual health profiles between users in 2 days that placed first in the Health and Wellness track of QWER Hacks, and won Most Innovative Project sponsored by the CIA.',
  'Coded the STI dashboard hosting the sexual health profiles of every user, the interface to upload STI testing documents, the functionality to view other users\' profiles, and react navigation using React Native, Expo APIs, and TailwindCSS for the frontend.',
  'Generated a SQL schema from an entity-relationship model, hosted our database on Airtable, and used Cloudinary API to host images.'];

const TCKWork = ['Partnered with The Conscious Kid to create a web anti-racism education hub with a library of curated books, and a book recommendation quiz with 5 developers to help consumers find works about minority groups easily.',
  'Used Airtable as a backend database, created the author and illustrator profile interfaces, searching and filtering functionality, the recommendation quiz interface, and a styled component library using React, React Router, Swiper API, and MaterialUI.',
  'Delegated developer tasks using the Agile Methodology and presented our work at tri-monthly checkpoints through internal demo days'];

const FOTCWork = ['Partnered with Friends of The Children to create a user-friendly and streamlined communication system to improve collaboration and information sharing between mentors, administrators, and caregivers.',
  'Created module filesystem containing links and resources, calendar with upcoming events, auth login, announcements wall and profile pages using React and React Router and handled login and user role global states using Redux.',
  'Built text/email system for admin to send reminders and announcements using Mailchimp API and setup noSQL database using Firebase to store admin and caregiver profiles, modules, notices and events.'];

const MLBWork = ['Built an end-to-end Python data pipeline (web scraping, cleaning, feature engineering) using data from Baseball-Reference.com to enable predictive modeling of Major League Baseball playoff outcomes.',
  'Conducted EDA and trained machine learning models on hitting, pitching, and fielding metrics to identify key performance drivers and improve playoff prediction accuracy.',
  'Developed interactive dashboards (Tableau) and documentation to communicate insights, operationalize results, and support data-driven decision-making for stakeholders.'];

const PfizerExternWork = [
  'Partnered with Pfizer to build an OCR and retrieval-augmented generation (RAG) pipeline that classified pharmaceutical vendor documents and extracted data from them.',
  'Built a LlamaIndex retrieval system that used LLM-predicted metadata to route queries to targeted FAISS indexes that reduced irrelevant matches across documents with overlapping terminology, which was combined with hybrid keyword and semantic search, query expansion and reranking.',
  'Benchmarked the system on 50 queries of varying complexity across 15 SDF documents, achieving 90% retrieval precision, 90% recall and 63.2% factual consistency, using Ragas to assess answer quality.',
  'Profiled end-to-end latency, measuring 4.5 ms for retrieval and 8.95 seconds for LLM generation within a 13.5-second average response time, and delivered deployment recommendations covering model selection, metadata processing, and routing validation',
];

export const Projects = [
  {
    title: 'Pfizer FDA Compliance RAG Document Chatbot',
    displayTitle: 'Pfizer RAG Chatbot',
    description: 'Partnered with Pfizer to build an AI RAG-backed chatbot that automates the processing 100+ page SDF documents, checks for FDA compliance, and allows compliance reviewers to “chat” with their document by harnessing LLM-intelligence.',
    tags: ['LlamaIndex', 'OpenAI API', 'Ragas', 'FAISS', 'PyMuPDF', 'Tesseract', 'Gradio', 'Pandas', 'NumPy', 'Chromadb', 'Mistral', 'BM25', 'MiniLM'],
    color: 'bg-purple-100',
    work: PfizerExternWork,
    links: [
      { icon: IoLogoGithub, link: 'https://github.com/ascend2001/Pfizer-RAG-chatbot' },
      { icon: FaVideo, link: 'https://drive.google.com/file/d/1Kn_0yKstpoRpG00e6-144_7uBe5g7RMS/view?usp=sharing', ariaLabel: 'Link to Pfizer RAG Chatbot demo video' },
      { icon: FaFilePowerpoint, link: 'https://docs.google.com/presentation/d/1wpqx2DfCE35v0R1g7uNOogjezQnSHS8ueQQXn53fIHw/edit?usp=sharing', ariaLabel: 'Link to Pfizer RAG Chatbot presentation slides' },
    ],
    timeline: 'July 2026 - October 2026',
    image: externLogo,
    role: 'Pfizer - AI Engineering Extern',
  },
  {
    title: 'Friends of The Children Non-Profit Web App',
    displayTitle: 'Friends of The Children',
    description: 'A user-friendly communication system to improve information sharing between administrators and caregivers!',
    impact: 'Used by over 100 caregivers, mentors and administrators to serve over 3,000 children and 15,000 family members.',
    tags: ['React', 'Firebase', 'AWS'],
    color: 'bg-sky/10',
    work: FOTCWork,
    links: [
      { icon: IoLogoGithub, link: 'https://github.com/lablueprint/friends-of-the-children' },
      { icon: blueprintWhite, link: 'https://lablueprint.org/projects/fotc', ariaLabel: 'Link to LA Blueprint project page' },
      { icon: FaLink, link: 'https://friends-of-the-children-gamma.vercel.app/' },
    ],
    image: FOTCApp,
    timeline: 'January 2023 - June 2023',
    role: 'Full-Stack Developer',
  },
  {
    title: 'The Conscious Kid Non-Profit Web App',
    displayTitle: 'The Conscious Kid',
    description: 'An online anti-racism education and resource hub for educators and children!',
    impact: 'Increased access to 100,000+ representative books and racial identity educational resources to 2M+ people.',
    tags: ['React', 'Airtable', 'Airlock'],
    color: 'bg-coral/10',
    work: TCKWork,
    links: [
      { icon: IoLogoGithub, link: 'https://github.com/lablueprint/tck-web-app' },
      { icon: blueprintWhite, link: 'https://lablueprint.org/projects/tck', ariaLabel: 'Link to LA Blueprint project page' },
      { icon: FaLink, link: 'https://tck-web-app.herokuapp.com/' },
    ],
    image: TCKLogo,
    timeline: 'January 2022 - June 2022',
    role: 'Full-Stack Developer',
  },
  {
    title: 'STDetector',
    displayTitle: 'STDetector',
    description: 'Winning Hack of QWER Hacks 2022! A mobile app to track your sexual health and to share it with prospective partners!',
    impact: 'Placed first in the Health and Wellness track of QWER Hacks, and won Most Innovative Project sponsored by the CIA.',
    tags: ['React Native', 'Expo', 'Airtable', 'Cloudinary'],
    color: 'bg-yellow/20',
    work: STDWork,
    links: [
      { icon: IoLogoGithub, link: 'https://github.com/faizahsayyid/qwerhacks2022' },
      { icon: BsYoutube, link: 'https://www.youtube.com/watch?v=tvQJHaNVfGo' },
      { icon: SiDevpost, link: 'https://devpost.com/software/stdetector' },
    ],
    image: stdetector,
    timeline: 'January 2022',
    role: 'Full-Stack Developer',
  },
  {
    title: 'Smart Therapy',
    displayTitle: 'Smart Therapy',
    description: 'Web Application for users to leave reviews for local therapists!',
    tags: ['React', 'MongoDB', 'Express.js', 'Node.js'],
    color: 'bg-purple-100',
    work: SmartTherapyWork,
    links: [{ icon: IoLogoGithub, link: 'https://github.com/AlexPascadi/therapy-review' }],
    image: smartTherapy,
    timeline: 'February 2021',
    role: 'Front-End Developer',
  },
  {
    title: 'MLB Playoff Prediction Engine',
    displayTitle: 'Major League Baseball',
    description: 'End-to-end ML system forecasting MLB playoff outcomes from real-world data.',
    tags: ['Tableau', 'PyTorch', 'Scikit-Learn'],
    color: 'bg-sky/10',
    work: MLBWork,
    links: [{ icon: IoLogoGithub, link: 'https://github.com/the-data-science-union/DSU-S2022-MLB' }],
    image: mlbThumbnail,
    timeline: 'August 2022',
    role: 'Front-End Developer',
  },
  {
    title: 'Chat Tracker',
    displayTitle: 'Chat Tracker',
    description: 'A chat tracker written in C++ that can track user activity on a mock user platform.',
    tags: ['C++', 'Binary Trees', 'Hash Maps'],
    color: 'bg-coral/10',
    work: ChatTrackerWork,
    links: [{ icon: IoLogoGithub, link: 'https://github.com/ascend2001/ChatTracker' }],
    image: chatTracker,
    timeline: 'May 2020',
    role: 'Developer',
  },
  {
    title: 'Reaction Time Experiment',
    displayTitle: 'Reaction Time',
    description: 'A research study using C code and Arduinos to measure Reaction Time to light stimuli vs word stimuli',
    tags: ['C', 'Arduino', 'Ultrasonic Sensors', 'SciPy'],
    color: 'bg-yellow/20',
    work: ReactionWork,
    links: [{ icon: IoLogoGithub, link: 'https://github.com/ascend2001/Reaction-Time-Experiment' }],
    image: TimeExperiment,
    timeline: 'June 2020- August 2020',
    role: 'Undergraduate Researcher',
  },
];

export const Skills = [
  {
    name: 'Languages',
    color: 'coral',
    skills: [
      'Java',
      'C++',
      'Python',
      'Javascript',
      'Typescript',
      'PL/SQL',
      'HTML',
      'CSS',
    ],
  },
  {
    name: 'Full-Stack',
    color: 'sky',
    skills: [
      'React',
      'React Native',
      'MongoDB',
      'Dropwizard',
      'Node.js',
      'Express.js',
      'Oracle ADB',
      'Firebase',
    ],
  },
  {
    name: 'Infrastructure & Reliability',
    color: 'lavender',
    skills: [
      'Git',
      'GitHub',
      'Nomad',
      'Docker',
      'Flyway',
      'JUnit',
      'Prometheus',
      'Wiremock',
    ],
  },
];
