const Icon: React.FC<{ children: React.ReactNode }> = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const SunIcon: React.FC = () => (
  <Icon>
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
  </Icon>
);

export const MoonIcon: React.FC = () => (
  <Icon>
    <path d="M20 14.2A8.3 8.3 0 0 1 9.8 4 8.3 8.3 0 1 0 20 14.2z" />
  </Icon>
);

export const GearIcon: React.FC = () => (
  <Icon>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M10.2 2.8h3.6l.5 2.6 1.7 1 2.5-.9 1.8 3.1-2 1.8v2l2 1.8-1.8 3.1-2.5-.9-1.7 1-.5 2.6h-3.6l-.5-2.6-1.7-1-2.5.9-1.8-3.1 2-1.8v-2l-2-1.8 1.8-3.1 2.5.9 1.7-1z" />
  </Icon>
);
