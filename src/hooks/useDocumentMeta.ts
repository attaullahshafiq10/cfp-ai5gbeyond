import { useEffect } from "react";
import { bookTitle, editors, pageDescription, publisher } from "@/data/call";

function ensureMeta(selector: string, attrs: Record<string, string>) {
  let el = document.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement(selector.startsWith("link") ? "link" : "meta");
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

export function useDocumentMeta() {
  useEffect(() => {
    const url = window.location.href;
    ensureMeta('link[rel="canonical"]', { rel: "canonical", href: url });
    ensureMeta('meta[property="og:url"]', { property: "og:url", content: url });
    ensureMeta('meta[name="description"]', { name: "description", content: pageDescription });

    const id = "ld-call-for-publications";
    document.getElementById(id)?.remove();
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.id = id;
    ld.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Book",
      name: bookTitle,
      description: pageDescription,
      publisher: { "@type": "Organization", name: publisher },
      editor: editors.map((e) => ({ "@type": "Person", name: e.name, affiliation: e.affiliation })),
      potentialAction: { "@type": "CreateAction", name: "Submit Chapter Proposal", target: url },
    });
    document.head.appendChild(ld);
    return () => ld.remove();
  }, []);
}
