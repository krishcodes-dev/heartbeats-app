const SHADOW = {
  1: 'shadow-level-1',
  2: 'shadow-level-2',
  3: 'shadow-level-3',
};

/**
 * Generic floating card surface. Cards replace traditional page sections
 * per DESIGN.md ("Every meaningful piece of information belongs inside a
 * floating card").
 */
export default function Card({
  children,
  elevation = 2,
  padded = true,
  className = '',
  as: Tag = 'div',
  ...props
}) {
  return (
    <Tag
      className={`rounded-lg border border-surface-dim/40 bg-surface ${SHADOW[elevation]} ${
        padded ? 'p-6' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
