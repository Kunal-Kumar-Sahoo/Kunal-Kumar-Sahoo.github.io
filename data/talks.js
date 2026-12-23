window.portfolioData = Object.assign(window.portfolioData || {}, {
    "talks": [
        {
            "title": "One Operator to Rule Them All",
            "desc": "The talk is about the Operator Language Model (OLM), a world model for PDEs in which the \"action\" is an operator latent that stands for the governing equation. One model covers 30 PDE families, so you don't need a separate network for each equation. It is trained JEPA-style, and an optional classical-solver refinement (rOLM) takes the error from a median of 1.9% in-distribution down to about 10⁻⁸. The same model also reads equations from text, works from sparse data, tracks equations that change in time, and handles real data. On mouse-brain CSF flow it reaches 30.5% error in 4.2 minutes, where a PINN reaches 25.6% in 38.6 hours. The talk covers the idea from scratch, then the architecture, results and limits. It comes in a full version of about 83 minutes and a cut version of about 60.",
            "img": "media/olm.png",
            "date": "December 2026"
        },
        {
            "title": "Don't Stream Your Tokens Into A Servo — DevFest Noida 2026, Noida",
            "desc": "A position talk on why VLMs and VLAs generalize to open-set tasks yet still fall short as robots, covering important gaps and a <b>jugaads</b> for each.",
            "img": "media/IMG_7105.JPG",
            "date": "October 2026"
        },
        {
            "title": "What if Vision had Time Stone? — DAIR Reading Group, IIT Delhi",
            "desc": "An in-depth survey on world models right from neuroscience conceptualization to modern-day paradigms like JEPA, Cosmos, etc. along with their applications in areas like generative modeling, robot controls, etc.",
            "img": "media/world-models-survey.png",
            "date": "September 2026"
        },
        {
            "title": "Flow Matching for Generative Modeling\n — Paper Reading Club ft. AI Collective 2026, IIIT Delhi",
            "desc": "Gave a tutorial session on Flow Matching by Lipman et al., where I started from intial conceptualization from transformation of distribution to final conditional flow matching loss. Later we also discussed how Diffusion can be thought of as a special case of Flow Matching, and some recent use-cases of Flow Matching apart from image generation.",
            "img": "media/flow-matching.jpeg",
            "date": "September 2026"
        },
        {
            "title": "Grounding in Agentic Systems \n — Paper Reading Club ft. AI Collective 2026, IIIT Delhi",
            "desc": "ReflAct (Kim et al., 2025) improves LLM agents by grounding each action in the current state and remaining goal, rather than relying on free-form reasoning alone.",
            "img": "media/IMG_20260808_143059.jpg",
            "date": "August 2026"
        },
        {
            "title": "Deep Learning Under The Hood \n — Systems for Machine Learning Workshop 2026, IISc Bangalore",
            "desc": "Tutorial session on introduction to deep learning, deep learning as a systems problem, and systems optimizations for deep learning.",
            "img": "media/sysml.png",
            "date": "June 2026"
        },
        {
            "title": "Graph Neural Networks: From Concepts to Applications \n — DevFest 2024, Surat",
            "desc": "Lightning talk on fundamentals and applications of graph neural networks, with <a href=\"https://adityajethani.vercel.app/\">Aditya Jethani</a>",
            "img": "media/devfest.jpeg",
            "date": "December 2025"
        },
        {
            "title": "Demystifying Machine Learning \n — Navrachna University",
            "desc": "Hands-on workshop introducing ML fundamentals to students.",
            "img": "media/nuv.jpg",
            "date": "March 2024"
        },
        {
            "title": "Machin-o-logy \n — Parul University",
            "desc": "Deep learning workshop with practical labs for students and faculty.",
            "img": "media/parul.jpg",
            "date": "February 2024"
        },
        {
            "title": "Advanced Python Programming Workshop \n — Pandit Deendayal Energy University",
            "desc": "Hands-on workshop on advanced Python concepts conducted by ACM PDEU Student Chapter.",
            "img": "media/app.jpg",
            "date": "February 2024"
        },
        {
            "title": "Unsupervised Learning Workshop \n — Pandit Deendayal Energy University",
            "desc": "An introductory workshop on Unsupervised Learning conducted by Encode: The Computer Science Club of PDEU.",
            "img": "media/encode_ml.jpg",
            "date": "February 2024"
        },
        {
            "title": "Arduino 101 \n — Pandit Deendayal Energy University",
            "desc": "An introductory hands-on workshop conducted by Cretus: The Robotics and Automation Club of PDEU.",
            "img": "media/arduino.jpg",
            "date": "February 2023"
        }
    ]
});
