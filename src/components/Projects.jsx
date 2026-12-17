import { useRef, useState } from "react";
import "./Projects.css";

const projects = [
  {
    title: "AI Ticket-to-PR",
    image: "/projects/ai-ticket-to-pr.png",
    desc: "Turns a ticket into Git workflow output. Upload a screenshot of a Jira, Linear, or GitHub ticket, or type or speak it, and it writes the branch name, commit messages, and PR description.",
    features: [
      "Upload a ticket screenshot (PNG, JPG, or WebP, up to 5 MB)",
      "Or describe the ticket by typing or voice",
      "Generates branch names, commit messages, and a PR description",
    ],
    tech: "Google Gemini 2.5 Flash",
    liveUrl: "https://ai-ticket-to-pr.vercel.app/",
    video: "/projects/ai-ticket-to-pr-promo.mp4",
  },
  {
    title: "DocuChat AI",
    image: "/projects/docuchat-ai.png",
    desc: "A document intelligence chatbot: a web app for asking questions about your documents.",
    liveUrl: "https://ai-document-chatbot-brown.vercel.app/",
    video: "/projects/docuchat-promo.mp4",
  },
];

export default function Projects() {
  const dialog = useRef(null);
  const [shot, setShot] = useState(null);
  const open = (p) => {
    setShot(p);
    dialog.current.showModal();
  };

  return (
    <section id="projects" className="section section-wide">
      <h2>Projects</h2>

      <div className="projects">
        {projects.map((p) => (
          <article key={p.title} className="project">
            <button
              type="button"
              className="project-shot"
              onClick={() => open(p)}
              aria-label={`View ${p.title} screenshot full size`}
            >
              <img
                src={p.image}
                alt={`${p.title} screenshot`}
                width="1280"
                height="800"
                loading="lazy"
              />
            </button>

            <h3>{p.title}</h3>
            {p.tech && <p className="project-tech">{p.tech}</p>}
            <p className="project-desc">{p.desc}</p>

            {p.features && (
              <details>
                <summary>What's in it</summary>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </details>
            )}

            <p className="project-links">
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                Visit the site
              </a>
              {p.video && (
                <a href={p.video} target="_blank" rel="noopener noreferrer">
                  Watch the promo
                </a>
              )}
              {p.githubUrl && (
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer">
                  Source on GitHub
                </a>
              )}
            </p>
          </article>
        ))}
      </div>

      {/* Native dialog: Esc closes it; clicking anywhere closes it too */}
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Project screenshot"
        onClick={() => dialog.current.close()}
      >
        <button type="button" className="lightbox-close" aria-label="Close">
          ✕
        </button>
        {shot && <img src={shot.image} alt={`${shot.title} screenshot`} />}
      </dialog>
    </section>
  );
}
