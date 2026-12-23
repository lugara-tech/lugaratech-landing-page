'use client';

import { openCookiePreferences } from '@/lib/consent';

interface CookiePreferencesButtonProps {
  className?: string;
  label?: string;
}

export default function CookiePreferencesButton({
  className,
  label = 'Preferências de cookies',
}: CookiePreferencesButtonProps) {
  return (
    <button type="button" className={className} onClick={openCookiePreferences}>
      {label}
    </button>
  );
}
