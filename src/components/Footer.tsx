import {profile} from "../content";

export default function Footer() {
  return (
    <footer className="border-t border-fog/15 bg-ink-deep/40 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-10">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p className="font-mono text-xs">built with react · vite · tailwind</p>
      </div>
    </footer>
  );
}
