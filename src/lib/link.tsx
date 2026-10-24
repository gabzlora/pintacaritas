import { Link as RouterLink, NavLink, type LinkProps } from "react-router-dom";
import type { ReactNode } from "react";

type Props = Omit<LinkProps, "to"> & {
  to: string;
  hash?: string;
  search?: Record<string, string | number | undefined>;
  activeProps?: { className?: string };
  children?: ReactNode;
};

export function Link({ to, hash, search, activeProps, className, children, ...rest }: Props) {
  let href = to;
  if (search) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(search)) {
      if (value != null) query.set(key, String(value));
    }
    const serialized = query.toString();
    if (serialized) href += `?${serialized}`;
  }
  if (hash) href += `#${hash}`;

  if (activeProps) {
    return (
      <NavLink
        to={href}
        className={({ isActive }) =>
          [className, isActive ? activeProps.className : ""].filter(Boolean).join(" ")
        }
        {...rest}
      >
        {children}
      </NavLink>
    );
  }

  return (
    <RouterLink to={href} className={className} {...rest}>
      {children}
    </RouterLink>
  );
}
