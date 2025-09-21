'use client';

import React, { useState, useEffect } from 'react';

export default function ClientOnly({ children }: { children: React.ReactNode }) {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return null; // On the server and during the initial client render, return nothing.
  }

  return <>{children}</>; // After mounting, render the children.
}
