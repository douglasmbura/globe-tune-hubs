import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

const linkClass = 'text-primary underline underline-offset-2 hover:text-primary/80';

/** Renders text with [label](/internal) and [label](https://external) links. */
export const RichText = ({ text }: { text: string }) => {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    parts.push(
      href.startsWith('/')
        ? <Link key={m.index} to={href} className={linkClass}>{label}</Link>
        : <a key={m.index} href={href} className={linkClass} target="_blank" rel="noopener noreferrer">{label}</a>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</>;
};

