import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import type { BracketConnection } from '../../../types/bracket.types.js';
import styles from './BracketConnections.module.css';

type BracketConnectionsProps = {
  connections: BracketConnection[];
  containerRef: RefObject<HTMLDivElement | null>;
};

type ConnectionPath = {
  id: string;
  d: string;
};

export function BracketConnections({ connections, containerRef }: BracketConnectionsProps) {
  const [paths, setPaths] = useState<ConnectionPath[]>([]);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const updatePaths = () => {
      const containerRect = container.getBoundingClientRect();

      const cards = container.querySelectorAll<HTMLElement>('[data-tie-id]');

      const cardMap = new Map<string, HTMLElement>();

      cards.forEach((card) => {
        const tieId = card.dataset.tieId;

        if (tieId) {
          cardMap.set(tieId, card);
        }
      });

      const nextPaths: ConnectionPath[] = [];

      for (const connection of connections) {
        const fromCard = cardMap.get(connection.fromTieId);
        const toCard = cardMap.get(connection.toTieId);

        if (!fromCard || !toCard) {
          continue;
        }

        const fromRect = fromCard.getBoundingClientRect();
        const toRect = toCard.getBoundingClientRect();

        const startX = fromRect.right - containerRect.left;
        const startY = fromRect.top - containerRect.top + fromRect.height / 2;

        const endX = toRect.left - containerRect.left;
        const endY = toRect.top - containerRect.top + toRect.height / 2;

        const middleX = (startX + endX) / 2;

        nextPaths.push({
          id: `${connection.fromTieId}-${connection.toTieId}`,
          d: `M ${startX} ${startY} H ${middleX} V ${endY} H ${endX}`,
        });
      }

      setPaths(nextPaths);
    };

    updatePaths();

    const observer = new ResizeObserver(updatePaths);

    observer.observe(container);

    container
      .querySelectorAll<HTMLElement>('[data-tie-id]')
      .forEach((card) => observer.observe(card));

    return () => {
      observer.disconnect();
    };
  }, [connections, containerRef]);

  return (
    <svg className={styles.connections} aria-hidden="true">
      {paths.map((path) => (
        <path
          key={path.id}
          d={path.d}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
