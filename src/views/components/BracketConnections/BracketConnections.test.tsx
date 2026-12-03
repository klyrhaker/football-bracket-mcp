import { render } from '@testing-library/react';
import { createRef } from 'react';
import { BracketConnections } from './BracketConnections.js';

describe('BracketConnections', () => {
  test('should render connection path', () => {
    const containerRef = createRef<HTMLDivElement>();

    const { container } = render(
      <div ref={containerRef}>
        <article data-tie-id="tie-1" />
        <article data-tie-id="tie-2" />

        <BracketConnections
          containerRef={containerRef}
          connections={[
            {
              fromTieId: 'tie-1',
              toTieId: 'tie-2',
            },
          ]}
        />
      </div>,
    );

    expect(container.querySelectorAll('svg path')).toHaveLength(1);
  });

  test('should not render paths without connections', () => {
    const containerRef = createRef<HTMLDivElement>();

    const { container } = render(
      <div ref={containerRef}>
        <BracketConnections containerRef={containerRef} connections={[]} />
      </div>,
    );

    expect(container.querySelectorAll('svg path')).toHaveLength(0);
  });

  test('should not render path when card is missing', () => {
    const containerRef = createRef<HTMLDivElement>();

    const { container } = render(
      <div ref={containerRef}>
        <article data-tie-id="tie-1" />

        <BracketConnections
          containerRef={containerRef}
          connections={[
            {
              fromTieId: 'tie-1',
              toTieId: 'tie-2',
            },
          ]}
        />
      </div>,
    );

    expect(container.querySelectorAll('svg path')).toHaveLength(0);
  });
});
