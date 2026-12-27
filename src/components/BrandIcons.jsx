/**
 * Official GitHub & LinkedIn brand marks with original brand colors.
 */
export function GitHubLogo({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="brand-icon brand-icon-github"
    >
      <circle cx="12" cy="12" r="12" fill="#181717" />
      <path
        fill="#FFFFFF"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 4.2c-4.42 0-8 3.58-8 8 0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.42 7.42 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 20 12.2c0-4.42-3.58-8-8-8Z"
      />
    </svg>
  );
}

export function LinkedInLogo({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="brand-icon brand-icon-linkedin"
    >
      <rect width="24" height="24" rx="4.5" fill="#0A66C2" />
      <path
        fill="#FFFFFF"
        d="M7.55 9.65h2.3v7.4h-2.3v-7.4Zm1.15-3.68a1.33 1.33 0 1 1 0 2.66 1.33 1.33 0 0 1 0-2.66ZM11.3 9.65h2.2v1.01h.03c.31-.58 1.06-1.2 2.18-1.2 2.33 0 2.76 1.53 2.76 3.52v4.07h-2.3v-3.61c0-.86-.02-1.97-1.2-1.97-1.2 0-1.38.94-1.38 1.91v3.67h-2.29v-7.4Z"
      />
    </svg>
  );
}
