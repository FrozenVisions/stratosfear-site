import { useEffect, useState, type FormEvent } from "react";
import { renderMarkdown } from "../../../shared/markdown.ts";
import { DRAFT_POST, infoById, publishedPosts } from "../content/pages.ts";
import { SiteFooter } from "../components/SiteFooter.tsx";

function applyMeta(title: string, description: string) {
  document.title = title;
  const tag = document.querySelector('meta[name="description"]');
  if (tag) tag.setAttribute("content", description);
}

export function InfoPage({ id }: { id: string }) {
  const page = infoById(id);
  useEffect(() => {
    if (page) applyMeta(page.title, page.description);
  }, [page]);
  if (!page) return null;
  return (
    <main className="prose-page" id="content">
      <article className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(page.body) }} />
      {id === "contact" ? <ContactForm /> : null}
      {id === "blog" && publishedPosts().length === 0 ? <p className="note">No posts are published yet.</p> : null}
      <SiteFooter />
    </main>
  );
}

export function PostPage({ slug }: { slug: string }) {
  const post = DRAFT_POST.slug === slug && !DRAFT_POST.draft ? DRAFT_POST : null;
  const hidden = !post;
  useEffect(() => {
    applyMeta(hidden ? "Not published | Stratosfear Records" : (post?.title ?? "Stratosfear Records"), post?.description ?? "");
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.append(robots);
    }
    robots.setAttribute("content", hidden ? "noindex" : "index");
  }, [hidden, post]);
  return (
    <main className="prose-page" id="content">
      {hidden ? (
        <article className="prose">
          <h1>Not published</h1>
          <p>This note is still a draft.</p>
        </article>
      ) : (
        <article className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }} />
      )}
      <SiteFooter />
    </main>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:chris@wholelottavinyl.co.uk?subject=${encodeURIComponent("Stratosfear Records")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return (
    <form className="contact-form" onSubmit={submit}>
      <label>
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Message
        <textarea name="message" required rows={5} />
      </label>
      <button type="submit" className="btn-primary">
        Email Chris
      </button>
      {sent ? <p className="note">Your email app should open with the message.</p> : null}
    </form>
  );
}
