window.portfolioData = Object.assign(window.portfolioData || {}, {
    // Organisations shown on the Experience page. Each entry's "org" key points here.
    // To show a logo instead of the name: put the file in img/logos/ and set "logo" to its path
    // (e.g. "img/logos/iit-delhi.svg"). While "logo" is empty, the name is shown at the right end instead.
    // An experience entry's optional "url" makes its logo a link to that department / lab / company site
    // (leave it out for no link). A role's "url" links its team line.
    "organizations": {
        "iitd":     { "name": "IIT Delhi",             "logo": "img/logos/iitd.png" },
        "iisc":     { "name": "IISc Bangalore",        "logo": "img/logos/iisc.png" },
        "iitgn":    { "name": "IIT Gandhinagar",       "logo": "img/logos/iitgn.png" },
        "iitkgp":   { "name": "IIT Kharagpur",         "logo": "img/logos/iitkgp.png" },
        "ssb":      { "name": "S.S.B. Digital",        "logo": "img/logos/ssb.png" },
        "physioai": { "name": "PhysioAI.Care",         "logo": "" },
        "jio":      { "name": "Jio Platforms Limited", "logo": "img/logos/jio.svg" },
        "pdeu":     { "name": "Pandit Deendayal Energy University", "logo": "img/logos/pdeu.png" },
        "kvs":      { "name": "Kendriya Vidyalaya",    "logo": "img/logos/kvs.svg" }
    },
    "experience": {
        "research": [
            {
                "title": "Intelligent Robotic Teammate (IRT) Lab — IIT Delhi",
                "org": "iitd",
                "url": "https://scai.iitd.ac.in/",
                "advisors": [
                    { "name": "Prof. Souvik Chakraborty", "link": "https://www.csccm.in/our-team" },
                    { "name": "Prof. Rohan Paul", "link": "https://www.cse.iitd.ac.in/~rohanpaul/" }
                ],
                "period": "Jul 2025 — Present",
                "work": [
                    "Investigating state-of-the-art Vision-Language-Action (VLA) models to benchmark their baseline reasoning and planning capabilities.",
                    "Grounding foundation models with physical principles to generate dynamically feasible trajectories for real-world robotic manipulation.",
                    "Engineering novel methodologies to enhance spatio-temporal reasoning, focusing on multi-hop logic over past observations and real-time semantic understanding.",
                    "Implementing and validating algorithms on diverse robotic platforms, including the Franka Emika Panda Arm. Hello Stretch-3, and SO-101."
                ]
            },
            {
                "title": "DREAM:Lab (Computational and Data Sciences) — IISc Bangalore",
                "org": "iisc",
                "url": "https://cds.iisc.ac.in/",
                "advisors": [
                    { "name": "Prof. Yogesh Simmhan", "link": "https://cds.iisc.ac.in/faculty/simmhan/" }
                ],
                "period": "Jan 2025 — Jun 2025",
                "work": [
                    "Profiled DNN workloads across heterogeneous accelerators to derive time & energy rooflines and identify bottlenecks for edge deployment.",
                    "Designed energy-aware model scheduling strategies and lightweight runtime policies to trade off latency, accuracy and power on resource-limited devices.",
                    "Built measurement pipelines (benchmark harnesses, power telemetry, micro-benchmarks) and performed controlled experiments on representative CV and speech models.",
                    "Outcome: Empirical roofline analyses, scheduling prototype, and poster presented at an MLSys workshop."
                ]
            },
            {
                "title": "Robotics Lab — IIT Gandhinagar",
                "org": "iitgn",
                "advisors": [
                    { "name": "Prof. Harish P. M.", "link": "https://iitgn.ac.in/faculty/me/6-harish" }
                ],
                "period": "Aug 2024 — Dec 2024",
                "work": [
                    "Researched deep reinforcement learning algorithms for dexterous manipulation tasks including grasping, in-hand rotation and contact-rich maneuvers.",
                    "Developed curricula and reward-shaping schemes to stabilize training; applied domain randomization and dynamics perturbations to improve transfer.",
                    "Integrated simulation policies with ROS pipelines and executed transfer runs on a low-cost robotic arm to validate real-world performance.",
                    "Outcome: Stable training recipes, transfer evaluation reports, and codebase for reuse across manipulation tasks."
                ]
            },
            {
                "title": "VISTA Lab (RBCCPS) — IISc Bangalore",
                "org": "iisc",
                "url": "https://www.rbccps.org/",
                "advisors": [
                    { "name": "Prof. Punit Rathore", "link": "https://www.vistalabiisc.com/P_portfolio/" }
                ],
                "period": "May 2024 — Aug 2024",
                "work": [
                    "Formulated traffic-signal control as an RL problem on city-scale graphs; designed state representations and reward formulations focused on queue-length and travel time metrics.",
                    "Implemented simulation pipelines using SUMO and Gym interfaces, trained multi-agent RL policies and analysed stability and generalization across intersections.",
                    "Collaborated on deployment feasibility studies with industry partners (prototype controllers, latency constraints, evaluation metrics).",
                    "Outcome: Experimental results demonstrating queue reduction, reproducible SUMO+RL setups, and technical documentation for follow-up work."
                ]
            },
            {
                "title": "Speech Lab (ATDC) — IIT Kharagpur",
                "org": "iitkgp",
                "url": "https://www.iitkgp.ac.in/department/AT/",
                "advisors": [
                    { "name": "Prof. Shyamal Kumar Das Mandal", "link": "https://www.iitkgp.ac.in/department/AT/faculty/at-sdasmandal" }
                ],
                "period": "May 2023 — Jun 2023",
                "work": [
                    "Developed deep learning pipelines for L1 identification from L2 speech, including feature extraction, augmentations and classifier design.",
                    "Explored attention-based interpretability methods to surface salient acoustic cues and improve model explainability for linguistically-relevant predictions.",
                    "Preprocessed and curated speech datasets, conducted ablation studies, and evaluated cross-speaker generalization.",
                    "Outcome: Conference presentation and an interpretable pipeline for L1 identification experiments."
                ]
            }
        ],
        "industry": [
            {
                "title": "S.S.B. Digital",
                "org": "ssb",
                "url": "https://ssbdigital.in/",
                "team": "R&D Team",
                "period": "Apr 2024 — Apr 2025",
                "description": "Built data-driven document processing and automation solutions that reduced manual effort in deployments.",
                "roles": [
                    { "title": "AI Engineer", "period": "Oct 2024 — Apr 2025" },
                    { "title": "AI Intern", "period": "Apr 2024 — Oct 2024" }
                ]
            },
            {
                "title": "Computer Vision Intern — PhysioAI.Care",
                "org": "physioai",
                "team": "Product & Research",
                "period": "Dec 2023 — Feb 2024",
                "description": "Optimized posture-detection pipelines and developed low-latency inference endpoints for telephysiotherapy."
            },
            {
                "title": "R&D Intern — Jio Platforms Limited",
                "org": "jio",
                "url": "https://www.jio.com/",
                "team": "3D Computer Vision Team",
                "period": "Jun 2023 — Aug 2023",
                "description": "Implemented skinning & rigging prototypes for 3D animation pipelines used in metaverse features."
            }
        ],
        "voluntary": [
            {
                "title": "Teaching Assistant",
                "org": "iitd",
                "url": "https://home.iitd.ac.in/",
                "period": "Sem-1 2026-27 — Sem-2 2025-26",
                "roles": [
                    {
                        "title": "AIL7025: Introduction to Artificial Intelligence",
                        "team": "Yardi School of Artificial Intelligence, IIT Delhi",
                        "url": "https://scai.iitd.ac.in/",
                        "period": "Sem-1 2026-27",
                        "description": "Assisting Prof. Rohan Paul with tutorials, grading, and student support for the introductory AI course."
                    },
                    {
                        "title": "APL405: Machine Learning for Mechanics",
                        "team": "Dept. of Applied Mechanics, IIT Delhi",
                        "url": "https://am.iitd.ac.in/",
                        "period": "Sem-2 2025-26",
                        "description": "Assisting Prof. Arpit Agrawal with tutorials, grading, and student support for the course."
                    }
                ]
            }
        ]
    }
});
