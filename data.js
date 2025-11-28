const portfolioData = {
    hero: {
        name: "Rishi Johri",
        title: "Senior Data Engineer &",
        titleHighlight: "ML Enthusiast",
        description: "Building scalable data systems and AI solutions. Specializing in GCP, Big Data, and Deep Learning.",
        image: "assets/profile.jpeg",
        cta: {
            primary: { text: "View Projects", link: "#projects" },
            secondary: { text: "Contact Me", link: "#contact" }
        }
    },
    about: {
        title: "About Me",
        description: [
            "I am a Senior Data Engineer and Machine Learning enthusiast with a passion for building scalable data systems and solving complex problems using AI. Currently at <span class='highlight'>American Express</span>, I architect cloud-based solutions and optimize data pipelines.",
            "My journey began at <span class='highlight'>IIT Ropar</span>, where I honed my skills in Mathematics and Computing. I thrive at the intersection of big data engineering and deep learning, constantly exploring new technologies to drive innovation."
        ],
        education: {
            title: "Education",
            degree: "B.Tech in Mathematics and Computing",
            institution: "Indian Institute of Technology (IIT), Ropar",
            year: "2019 - 2023",
            achievements: [
                "Merit Scholarship Recipient (Top 7%)",
                "Software Community Head",
                "Inter IIT Team Lead"
            ]
        }
    },
    experience: {
        title: "Experience",
        items: [
            {
                role: "Senior Data Engineer",
                company: "American Express",
                location: "Gurgaon, Haryana",
                duration: "June 2023 - Present",
                details: [
                    "Architected the GCP-based <strong>KRI Monitoring System</strong> and developed a Migration Engine automating transfer of 1,400+ KRIs.",
                    "Led migration of 40% critical data volume from legacy Hadoop/Hive/Spark to <strong>Google Cloud Platform (GCP)</strong>.",
                    "Engineered the <strong>Data Expense Portal</strong>, reducing manual capacity by 80% for the Expense Management Team.",
                    "Developed the <strong>Data Dictionary Tool</strong> for automated tracking of data variable usage, improving data governance.",
                    "Spearheaded the Data Science-focused American Express Campus Hackathon (1,000+ participants).",
                    "Promoted to Senior Data Engineer in Feb 2025; recognized with three Star of the Quarter awards."
                ]
            }
        ]
    },
    projects: {
        title: "Projects",
        items: [
            {
                id: "photo-maester",
                title: "Photo Maester",
                techStack: ["Flutter", "Python", "ML"],
                description: "Cross-platform app for secure, free, remote file storage. Implemented on-device ML using llama.cpp for semantic search on visual data.",
                longDescription: "Photo Maester is a cross-platform application built with Flutter and Python that provides secure, free, and remote file storage. It stands out by implementing advanced on-device Machine Learning using llama.cpp, enabling users to perform semantic searches on their visual data without compromising privacy. This eliminates the need for expensive cloud storage subscriptions while offering powerful AI features.",
                problem: "I have so many photos and files scattered everywhere, and cloud storage is too expensive! I can't find anything!",
                backgroundImage: "assets/bg_photo.png",
                link: "#"
            },
            {
                id: "prototypical-networks",
                title: "Prototypical Networks",
                techStack: ["Deep Learning", "Python", "Research"],
                description: "Enhanced few-shot classification accuracy by 7% with a novel loss-function modification. Open-sourced codebase with 50+ forks.",
                longDescription: "This research project focused on improving Few-Shot Learning capabilities. By implementing a novel custom loss-function modification called 'Cluster Separation Factor', I enhanced the classification accuracy of deep learning-based Prototypical Networks by 7%. The project involved extensive comparative experiments and the final codebase was open-sourced, garnering over 50 forks from the community.",
                problem: "My AI model needs thousands of examples to learn anything. I only have a few images. It's hopeless!",
                backgroundImage: "assets/bg_proto.png",
                link: "#"
            },
            {
                id: "foodium",
                title: "Foodium",
                techStack: ["PWA", "Web", "Security"],
                description: "Progressive Web App for college food ordering. Reduced queue times by 40% and delivery time by 30%.",
                longDescription: "Foodium is a Progressive Web App (PWA) designed to streamline food ordering on college campuses. It features a multi-layer security system and an intuitive user interface. The implementation of this system resulted in a 40% reduction in cafe/mess queue times and a 30% reduction in food delivery times, significantly improving the daily lives of students and staff.",
                problem: "The line at the cafeteria is always so long! I spend half my lunch break just waiting to order food.",
                backgroundImage: "assets/bg_food.png",
                link: "#"
            },
            {
                id: "data-augmentation",
                title: "Data Augmentation Toolkit",
                techStack: ["Image Processing", "ML"],
                description: "Core toolkit for Image data processing and Model inference. Won 4th Place in Inter IIT project competition.",
                longDescription: "The Data Augmentation and Result Inference Toolkit is a comprehensive solution for image data processing. It provides a suite of tools for augmenting datasets to improve model robustness and facilitates efficient model inference. This project was recognized for its technical excellence, securing 4th Place in the highly competitive Inter IIT project competition.",
                problem: "I don't have enough data to train my model, and the images I do have are all low quality.",
                backgroundImage: "assets/bg_data.png",
                link: "#"
            }
        ]
    },
    skills: {
        title: "Skills",
        categories: [
            {
                name: "Programming Languages",
                skills: ["Python", "C++", "JavaScript", "Dart", "SQL", "MATLAB", "Hive", "BigQuery"]
            },
            {
                name: "Tools & Frameworks",
                skills: ["TensorFlow", "PyTorch", "Flutter", "NodeJS", "MongoDB", "llama.cpp", "LangChain", "Git", "Pandas"]
            },
            {
                name: "Core CS & Math",
                skills: ["Data Structures", "Algorithms", "Machine Learning", "Deep Learning", "Reinforcement Learning", "Optimization"]
            }
        ]
    },
    contact: {
        title: "Get In Touch",
        description: "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.",
        links: [
            { icon: "fas fa-envelope", text: "Email Me", url: "mailto:coolrishi.johri@gmail.com" },
            { icon: "fab fa-linkedin", text: "LinkedIn", url: "https://www.linkedin.com/in/rishi-johri" },
            { icon: "fab fa-github", text: "GitHub", url: "https://github.com/rishijohri" }
        ]
    }
};
