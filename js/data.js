const DATA = {
  skills: {
    "Languages": ["Python", "C", "Java", "JavaScript"],
    "AI / ML": ["PyTorch", "TensorFlow", "Federated Learning", "Meta-Learning", "Computer Vision", "AI Model Security"],
    "Backend / Systems": ["Flask", "Apache Kafka", "Distributed Systems", "REST APIs", "Serverless (Vercel)"],
    "Web": ["React", "Vite", "React Router"],
    "Tools": ["Git/GitHub", "GitHub Actions", "Vitest", "Docker", "Linux", "MySQL", "SQLite"]
  },

  experience: [
    {
      role: "AI Research Intern",
      org: "Center for Development of Advanced Computing (C-DAC), Bangalore",
      date: "Jun 2026 – Aug 2026",
      points: [
        "Developed a defense-in-depth AI model ownership framework with a dispute-proof detection verdict that aggregates ownership signals at a false-accusation rate below 10⁻⁹.",
        "Researched and integrated a first-order meta-learning defense against unauthorized access, reducing an attacker’s fine-tuning transfer advantage by ~67%."
      ]
    }
  ],

  projects: [
    {
      title: "PHANTOM",
      subtitle: "Verifiable AI Model Ownership",
      desc: "Five-layer watermarking framework for ResNet-18 using LSB weight signatures, spread-spectrum encoding and key-derived backdoor triggers. Resilient to fine-tuning, INT8 quantization and 30% pruning with under 0.2% accuracy loss, backed by RSA-2048 signed verification.",
      tech: ["ResNet-18", "PyTorch", "RSA-2048", "SHA256", "Gradio"],
      repo: "https://github.com/vanshsoma/PHANTOM", demo: ""
    },
    {
      title: "SchemaVision",
      subtitle: "Multi-Agent ER Diagram to SQL Pipeline",
      desc: "Multi-agent pipeline that converts visual ER diagrams into executable SQL DDL, with parsing, generation, constraint-test and verification agents, plus a direct-generation baseline. Evaluates multiple vision LLMs by running the SQL against PostgreSQL.",
      tech: ["Python", "LLM APIs", "PostgreSQL", "Multi-Agent Systems"],
      repo: "https://github.com/Lakshita301/SchemaVision", demo: ""
    },
    {
      title: "Netr.ai",
      subtitle: "Privacy-Preserving Federated Learning",
      desc: "Federated learning framework for diabetic retinopathy screening across simulated hospitals without centralizing medical data. MobileNetV2 with Flower and FedAvg aggregation, plus a live Streamlit dashboard for training progress.",
      tech: ["Flower", "TensorFlow", "MobileNetV2", "Streamlit"],
      repo: "https://github.com/vanshsoma/FL-diabetic-retinopathy", demo: ""
    },
    {
      title: "Dynamic Content Streaming Platform",
      subtitle: "Event-driven system on Apache Kafka",
      desc: "Distributed platform for real-time ingestion and dynamic topic lifecycle management. I built the Admin and Database module: topic approval workflows, metadata storage, subscriptions and a Flask dashboard, synced with Kafka via the Admin API.",
      tech: ["Python", "Apache Kafka", "Flask", "SQLite"],
      repo: "https://github.com/SharmishthaB/dynamic-content-stream-with-kafka", demo: ""
    },
    {
      title: "GitHub Wrapped",
      subtitle: "Profile Analytics Dashboard",
      desc: "React app that turns any public GitHub username into a dashboard with activity heatmap, language breakdown and top repos. Serverless Vercel proxy with endpoint allowlist and edge caching, unit-tested with Vitest and checked by a CI pipeline.",
      tech: ["React", "Vite", "Vercel Serverless", "Vitest", "GitHub Actions"],
      repo: "https://github.com/Lakshita301/github-wrapped", demo: "https://github-wrapped-delta-pearl.vercel.app/"   // add your live demo URL here later
    },
    {
      title: "Autonomous Navigation (GPS-Denied)",
      subtitle: "ROS 2 · TurtleBot3",
      desc: "ROS 2 navigation pipeline for a TurtleBot3 indoors using SLAM Toolbox, AMCL and Nav2, with a Python control interface for goal navigation, emergency stop, LiDAR collision detection and a sensor watchdog, simulated in Gazebo.",
      tech: ["ROS2", "Gazebo", "Nav2", "SLAM Toolbox", "Python"],
      repo: "https://github.com/Bhavanibakkappa/MAR_navigation_in_GPS_denied_environments", demo: ""
    }
  ],

  achievements: [
    { place: "3rd", title: "Praxis Hackathon 2026", desc: "Built PHANTOM, addressing AI model ownership and unauthorized model replication." },
    { place: "Top 7", title: "Swasthya Avishkar Hackathon 2025", desc: "Built netr.ai, a federated learning solution for diabetic retinopathy screening." },
    { place: "1st", title: "ML Hunt 2025", desc: "Won an inter-college ML scavenger hunt by solving model debugging and URL manipulation challenges." },
    { place: "★", title: "Distinction Award Scholarship", desc: "Awarded for academic excellence at PES University (Aug–Dec 2025)." }
  ]
};