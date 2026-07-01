import type { SVGProps } from "react";

type SocialIconProps = SVGProps<SVGSVGElement>;

export function InstagramIcon(props: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon(props: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.5 3c.3 2.4 1.6 4.2 4 4.8v3.4c-1.5 0-2.9-.5-4-1.3v6.8c0 3.8-3 6.8-6.8 6.8S3 20.5 3 16.7s3-6.8 6.7-6.8c.3 0 .7 0 1 .1v3.8a3 3 0 0 0-1-.2c-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3V3h4.8z" />
    </svg>
  );
}

export function WhatsAppIcon(props: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2C6.5 2 2 6.2 2 11.5c0 1.9.5 3.7 1.5 5.3L2 22l5.4-1.4c1.5.8 3.2 1.3 4.9 1.3 5.5 0 10-4.2 10-9.5S17.5 2 12 2zm0 17.2c-1.5 0-3-.4-4.2-1.1l-.3-.2-3.2.8.9-3.1-.2-.3c-.8-1.3-1.2-2.8-1.2-4.3 0-4.4 3.7-8 8.2-8s8.2 3.6 8.2 8-3.7 8.2-8.2 8.2zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.7.8-.8 1-.1.1-.3.2-.5.1-.2-.1-.9-.3-1.7-1-.6-.6-1.1-1.2-1.2-1.4-.1-.2 0-.3.1-.4.1-.1.2-.3.3-.4.1-.1.1-.2.2-.3.1-.1 0-.2 0-.3 0-.1-.5-1.3-.7-1.8-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.5.2-.2.2-.7.7-.7 1.7 0 1 .7 2 1 2.1.1.2 1.8 2.7 4.3 3.8.6.3 1.1.4 1.5.7.6.3 1.1.3 1.5.2.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.1-.4-.2z" />
    </svg>
  );
}
