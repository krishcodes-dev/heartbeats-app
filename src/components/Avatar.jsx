const SIZE_CLASSES = {
  sm: 'w-8 h-8 text-[10px]',
  md: 'w-10 h-10 text-xs',
  lg: 'w-16 h-16 text-body',
  xl: 'w-24 h-24 text-heading',
};

/**
 * Circular avatar (per DESIGN.md: avatars are always circular). Falls back
 * to initials on a tinted primary background when no image is provided.
 */
export default function Avatar({
  src,
  alt = '',
  initials,
  size = 'md',
  ring = false,
  className = '',
}) {
  return (
    <div
      className={`shrink-0 overflow-hidden rounded-full ${SIZE_CLASSES[size]} ${
        ring ? 'ring-2 ring-primary' : ''
      } ${className}`}
    >
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-primary/10 font-semibold text-primary">
          {initials}
        </div>
      )}
    </div>
  );
}
