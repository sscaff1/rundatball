'use client';

import { useMemo } from 'react';
import { getMDXComponent } from 'mdx-bundler/client';

export default function MdxContent({ code }: { code: string }) {
  const Component = useMemo(() => {
    if (!code || typeof code !== 'string') {
      return null;
    }
    try {
      const component = getMDXComponent(code);
      return component;
    } catch (error) {
      console.error('Error getting MDX component:', error);
      return null;
    }
  }, [code]);

  if (!Component) {
    return <div>Error loading content</div>;
  }

  // @ts-expect-error - getMDXComponent returns a component that may have complex types
  return <Component />;
}

