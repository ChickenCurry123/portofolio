"use client";

import { useTransition } from "./TransitionProvider";

export default function TransitionLink({
  href,
  children,
  className,
  ...props
}) {
  const { navigate } = useTransition();

  const handleClick = (e) => {
    // Biarkan browser menangani modifier click / middle click
    if (
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }

    // Jangan intercept external links
    if (href.startsWith("http://") || href.startsWith("https://")) {
      return;
    }

    e.preventDefault();
    navigate(href);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={className}
      {...props}
    >
      {children}
    </a>
  );
}
