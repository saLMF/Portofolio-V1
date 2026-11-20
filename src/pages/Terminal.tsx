import {Fragment, useEffect, useRef, useState} from "react";
import type {KeyboardEvent, ReactNode} from "react";
import {profile, projects, sections, skills, socials, tools} from "../content";

type Line = {id: number; node: ReactNode};

const MAX_LINES = 60;
const COMMANDS = ["help", "whoami", "ls", "cd", "projects", "stack", "contact", "clear", "sudo"];
const QUICK = ["help", "whoami", "projects", "stack", "contact"];

let nextId = 0;
const line = (node: ReactNode): Line => ({id: nextId++, node});

const BOOT: Line[] = [
  line(<span className="text-muted">fmf-portfolio v2 — type &apos;help&apos; to get started</span>),
];

const scrollToId = (id: string) =>
  document
    .getElementById(id)
    ?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });

/** Runs one command. Returns output lines, or "clear". */
function run(cmd: string, args: string[]): ReactNode[] | "clear" {
  switch (cmd) {
    case "help":
      return [
        "commands:",
        "  whoami            who I am",
        "  ls                list sections",
        "  cd <section>      jump to about | work | stack | contact  (cd .. goes home)",
        "  projects          list my work",
        "  stack             skills and tools",
        "  contact           where to find me",
        "  clear             clear the screen",
      ];

    case "whoami":
      return [
        <span className="text-paper">{profile.name}</span>,
        `${profile.roles.join(" · ")}`,
        `${profile.major} — ${profile.university}`,
      ];

    case "ls":
      return [sections.map((s) => `${s}/`).join("   ")];

    case "cd": {
      const target = args[0];
      if (!target) return ["usage: cd <section>"];
      if (target === ".." || target === "~") {
        scrollToId("top");
        return ["→ ~"];
      }
      if ((sections as readonly string[]).includes(target)) {
        scrollToId(target);
        return [`→ ${target}/`];
      }
      return [`cd: no such section: ${target}`];
    }

    case "projects":
      return projects.map((p) => (
        <Fragment key={p.title}>
          <span className="text-paper">{p.title}</span> —{" "}
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber underline underline-offset-4"
          >
            {new URL(p.href).host}
          </a>
        </Fragment>
      ));

    case "stack":
      return [
        "skills:",
        ...skills.map((s) => `  ${s.name.padEnd(11)} ${s.level}`),
        `tools: ${tools.map((t) => t.name).join(", ")}`,
      ];

    case "contact":
      return [
        ...socials.map((s) => (
          <Fragment key={s.label}>
            {s.label.padEnd(10)}
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber underline underline-offset-4"
            >
              {s.handle}
            </a>
          </Fragment>
        )),
        "or use the form: cd contact",
      ];

    case "clear":
      return "clear";

    case "sudo":
      return ["visitor is not in the sudoers file. this incident will be reported. 😄"];

    default:
      return [
        <span className="text-amber">
          command not found: {cmd}. try &apos;help&apos;.
        </span>,
      ];
  }
}

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(BOOT);
  const [value, setValue] = useState("");
  const history = useRef<string[]>([]);
  const historyPos = useRef(-1); // -1 = not browsing history
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the newest output in view (scrolls the terminal box, not the page).
  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines]);

  const exec = (raw: string) => {
    const input = raw.trim();
    if (!input) return;
    history.current.push(input);
    historyPos.current = -1;

    const [cmd = "", ...args] = input.split(/\s+/);
    const out = run(cmd.toLowerCase(), args);
    const echo = line(
      <>
        <span className="text-amber">visitor@fmf</span>
        <span className="text-muted">:~$ </span>
        {input}
      </>,
    );

    setLines((prev) => (out === "clear" ? [] : [...prev, echo, ...out.map((n) => line(n))].slice(-MAX_LINES)));
    setValue("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const h = history.current;
    if (e.key === "ArrowUp" && h.length) {
      e.preventDefault();
      historyPos.current = Math.min(historyPos.current + 1, h.length - 1);
      setValue(h[h.length - 1 - historyPos.current]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      historyPos.current = Math.max(historyPos.current - 1, -1);
      setValue(historyPos.current === -1 ? "" : h[h.length - 1 - historyPos.current]);
    } else if (e.key === "Tab") {
      const matches = COMMANDS.filter((c) => c.startsWith(value.trim().toLowerCase()));
      if (value.trim() && matches.length === 1) {
        e.preventDefault();
        setValue(matches[0] + " ");
      }
    }
  };

  return (
    <div className="terminal" onClick={() => inputRef.current?.focus()}>
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-line" aria-hidden />
        <span className="size-2.5 rounded-full bg-line" aria-hidden />
        <span className="size-2.5 rounded-full bg-amber/70" aria-hidden />
        <span className="ml-auto font-mono text-xs text-muted">fmf — zsh</span>
      </div>

      <div
        ref={bodyRef}
        role="log"
        aria-label="Terminal output"
        className="h-72 overflow-y-auto px-4 py-3 font-mono text-sm leading-relaxed text-paper/90"
      >
        {lines.map((l) => (
          <div key={l.id} className="whitespace-pre-wrap break-words">
            {l.node}
          </div>
        ))}
      </div>

      <form
        className="flex items-center gap-2 border-t border-line px-4 py-3 font-mono text-sm"
        onSubmit={(e) => {
          e.preventDefault();
          exec(value);
        }}
      >
        <span className="text-amber" aria-hidden>
          $
        </span>
        <input
          ref={inputRef}
          aria-label="Terminal command"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="type 'help'"
          className="flex-1 bg-transparent text-paper outline-none placeholder:text-muted/60"
        />
      </form>

      <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
        {QUICK.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => exec(c)}
            className="chip transition-colors hover:border-amber hover:text-amber"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
