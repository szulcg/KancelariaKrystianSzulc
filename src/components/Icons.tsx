import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Phone handset used next to the office number. */
export function PhoneIcon(props: IconProps): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M6.6 3.5c.3-.7 1.1-1 1.8-.8l2.2.6c.6.2 1 .8.9 1.4l-.4 2.4c-.1.6-.5 1.1-1.1 1.3l-1.2.4a12.4 12.4 0 0 0 6.4 6.4l.4-1.2c.2-.6.7-1 1.3-1.1l2.4-.4c.6-.1 1.2.3 1.4.9l.6 2.2c.2.7-.1 1.5-.8 1.8l-1.6.7c-.8.3-1.6.4-2.4.2C10.2 17.6 6.4 13.8 5.7 8.1c-.2-.8-.1-1.6.2-2.4l.7-1.6Z"
      />
    </svg>
  );
}

/** Envelope used next to the office email. */
export function MailIcon(props: IconProps): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M3 6.8A2.8 2.8 0 0 1 5.8 4h12.4A2.8 2.8 0 0 1 21 6.8v10.4a2.8 2.8 0 0 1-2.8 2.8H5.8A2.8 2.8 0 0 1 3 17.2V6.8Zm2.1-.3 6.4 4.6c.3.2.7.2 1 0l6.4-4.6H5.1Z"
      />
    </svg>
  );
}
