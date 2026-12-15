export const bookTitle = "Artificial Intelligence for Securing 5G and Beyond";
export const publisher = "Springer Nature";
export const series = "ISEM Book Series";
export const submissionSubject = "Book Chapter - AI for Securing 5G and Beyond";
export const sourceSiteUrl = "https://sites.google.com/view/ai5gbeyond";

/** Optional: drop a PDF into /public and set e.g. "/Call-for-Chapters.pdf" to show a download button. */
export const posterUrl: string | undefined = undefined;

export const pageDescription =
  "Call for book chapters on Artificial Intelligence for Securing 5G and Beyond. Edited volume to be published by Springer Nature (ISEM Book Series).";

export interface Editor {
  name: string;
  position: string;
  affiliation: string;
  email: string;
  initials: string;
  biography: string;
}

export const editors: Editor[] = [
  {
    name: "Dr. Hafiz Muhammad Attaullah",
    position: "Cyber Security Consultant & Researcher",
    affiliation: "NanoTechx Inc. and Faculty of Computing and Informatics, Multimedia University, Malaysia",
    email: "h.m.attaullah1@gmail.com",
    initials: "HMA",
    biography:
      "Hafiz Muhammad Attaullah (Senior Member, IEEE) is an AISecOps, and future wireless security researcher currently affiliated with the Faculty of Computing and Informatics at Multimedia University (Universiti Telekom), Cyberjaya, Malaysia, specializing in cybersecurity, AI-driven security, and network defense. He has over seven years of professional experience in penetration testing and security assessment for multinational organizations, with research and applied expertise in SecOps, UAV network security, and the integration of Artificial Intelligence in cybersecurity systems. He has developed multiple award-winning cybersecurity solutions supported by national innovation programs and has a strong focus on secure intelligent systems and emerging cyber-physical infrastructures. He is ranked among the top global security researchers on HackerOne (36th globally) and is an active Senior Member of IEEE, Microsoft MVP, and Community Lead for Cisco Community. He is also a regular reviewer for leading journals, including IEEE Transactions on Consumer Electronics, IEEE Transactions on Green Communications and Networking, IEEE Transactions on Network and Service Management, IEEE Network Magazine, and Springer Wireless Networks and other Springer Nature journals. He also serves as a Guest Editor for reputed Elsevier and IEEE journals, including Engineering Applications of Artificial Intelligence (EAAI), and other leading venues. He has also contributed to the academic community as an editor, session chair, and Technical Program Committee chair in international conferences, including ICETI, IEEE International Conference on Communications, and DIFCON. His research interests include future wireless security, Agentic and Cognitive AI for Security, Intelligent Threat Detection, Secure IoT and Wireless Networks, UAV Network Security, AI-Driven Cyber Defense, Privacy and Trustworthy AI, and Autonomous Security Systems.",
  },
  {
    name: "Prof. Dr. Al-Sakib Khan Pathan",
    position: "Professor",
    affiliation: "Department of Computer Science and Engineering, United International University, Bangladesh",
    email: "sakib.pathan@gmail.com",
    initials: "AKP",
    biography:
      "Al-Sakib Khan Pathan (Senior Member, IEEE) is a Professor in the Department of Computer Science and Engineering at United International University (UIU), Bangladesh. He received his Ph.D. in Computer Engineering from Kyung Hee University, South Korea, in 2009, and his B.Sc. in Computer Science and Information Technology from Islamic University of Technology (IUT), Bangladesh, in 2003. He has extensive academic and research experience, having served in faculty positions at several institutions including International Islamic University Malaysia (IIUM), Southeast University, Independent University Bangladesh (IUB), BRAC University, and North South University. He has also been affiliated as a researcher with the Networking Lab at Kyung Hee University and currently serves as an external Ph.D. co-supervisor at the University Ferhat Abbas Sétif 1, Algeria. His research focuses on network security, wireless sensor networks, cloud computing, and emerging cybersecurity challenges in distributed and intelligent systems. He has been recognized multiple times among the World’s Top 2% Scientists (Stanford University rankings), including both annual and career-long impact categories. Prof. Pathan has made significant scholarly contributions with numerous high-impact publications, keynote talks, and invited lectures at leading international venues. He has served in key roles such as General Chair and Technical Program Committee member for major IEEE conferences including INFOCOM, GLOBECOM, ICC, and WCNC. He is currently Editor-in-Chief of International Journal of Computers and Applications and Journal of Cyber Security Technology (Taylor & Francis), and serves on the editorial boards of several other reputed journals. He is also an author/editor of over 30 books, with several recognized by IEEE Communications Society and indexed in major databases including Scopus and Web of Science. He is a Senior Member of IEEE and an active contributor to the global research community in cybersecurity and networked systems.",
  },
];

export interface Topic {
  chapter: number;
  title: string;
}

export const topics: Topic[] = [
  "Foundations of Artificial Intelligence for 5G and Beyond Network Security",
  "Security Architectures and Threat Landscape of 5G and Beyond Networks",
  "AI-Enabled Security for Network Slicing, Virtualization, and Software-Defined Networks",
  "AI-Driven Intrusion Detection and Cyberattack Classification",
  "Generative Artificial Intelligence and Large Language Models for Cybersecurity",
  "Federated and Privacy-Preserving Learning for Network Security",
  "Edge Intelligence and Resource-Efficient AI for Secure Networks",
  "Autonomous and Adaptive Security Mechanisms for Intelligent Networks",
  "Zero-Trust Security and AI-Enabled Cyber Defense",
  "Adversarial Machine Learning and Trustworthy AI for Network Security",
  "Quantum-Safe Cryptography and AI-Assisted Security for Future Networks",
  "AI-Driven Security Applications in IoT, UAVs, and Critical Infrastructures",
  "Security Governance, Standards, Privacy, and Responsible AI",
  "Open Challenges and Future Research Directions in AI-Driven Network Security",
].map((title, i) => ({ chapter: i + 1, title }));

export interface Deadline {
  key: "abstract" | "full" | "notification";
  label: string;
  /** Local date, end of day */
  iso: string;
}

export const deadlines: Deadline[] = [
  { key: "abstract", label: "Chapter Proposal / Abstract Submission", iso: "2027-01-25T23:59:59" },
  { key: "full", label: "Full Chapter Submission", iso: "2027-03-20T23:59:59" },
  { key: "notification", label: "Final Acceptance Notification", iso: "2027-06-01T23:59:59" },
];

export const submissionContents = [
  "Chapter title",
  "Abstract",
  "Author details and affiliations",
  "Contact information",
  "Brief biographies",
];

export interface RuleGroup {
  title: string;
  items: string[];
}

export const rules: Record<"submission" | "authors" | "review" | "ethics", RuleGroup> = {
  submission: {
    title: "Submission Requirements",
    items: [
      "Submit **original material only**; AI-generated, plagiarism, self-plagiarism, or previously published work is not accepted.",
      "Provide **written permissions** for any third-party content (tables, figures, images, text excerpts). Any permission costs must be covered by the author.",
      "Each chapter must include an abstract (150–250 words) and 5–6 keywords on the first page for SpringerLink indexing.",
      "Manuscripts must be prepared using the official **Springer Nature Contributed Book Manuscript Templates** (Word or LaTeX svmult class), available via the [Springer Book Manuscript Guidelines](https://www.springernature.com/gp/authors/campaigns/book-authors-manuscript-guidelines).",
      "All illustrations and figures must be supplied as **high-resolution original electronic files** (minimum 300 DPI for halftones, 600 DPI for line art) with descriptive captions and **alternative text (Alt Text)** for accessibility.",
      "Proof corrections must be returned promptly within Springer's production timeline; delays may be treated as approval for publication.",
      "Submissions that fail to meet formatting guidelines, quality standards, or deadlines may be rejected.",
    ],
  },
  authors: {
    title: "Author Qualifications",
    items: [
      "Authors must hold the **legal right and authority** to submit the work.",
      "Submissions must be original and not under **consideration by any other publisher or conference.**",
      "Work must not directly **compete with existing publications** under Springer Nature.",
      "Authors are expected to possess **academic or professional expertise** in the subject area.",
      "**No publication or processing fees** are charged to authors at any stage of the publication process.",
    ],
  },
  review: {
    title: "Review & Editing Process",
    items: [
      "All chapters undergo **double-blind peer review** and editorial evaluation for originality, technical rigor, clarity, and relevance to the volume.",
      "Springer Nature reserves the right to **copyedit manuscripts** for style, grammar, punctuation, and series formatting standards.",
      "Page proofs will be sent electronically to the corresponding contributor for final verification; authors must submit corrections within the specified deadline.",
      "Extensive author-requested alterations at the proof stage (beyond minor typographical fixes) may be declined or billed by the publisher.",
    ],
  },
  ethics: {
    title: "Publication Ethics & Copyright",
    items: [
      "Submissions must adhere to the **Springer Nature Code of Conduct** and be free from plagiarism, data fabrication, libel, or defamatory material (all chapters are screened via Turnitin, iThenticate).",
      "Authors must ensure there are **no violations of copyright, privacy, or proprietary rights**, and declare any potential conflicts of interest or generative AI usage per Springer policy.",
      "Data, results, and references must be **accurate, verifiable, and properly cited** according to Springer reference standards.",
      "If errors or ethical concerns are identified post-submission, authors must **cooperate fully with corrections, errata, or retraction.**",
      "Upon acceptance, the corresponding author must sign the **Springer Nature Contributor Agreement (License to Publish)**, granting Springer an exclusive license to reproduce, publish, distribute, translate, and sell the chapter in print and electronic formats (including SpringerLink).",
    ],
  },
};
