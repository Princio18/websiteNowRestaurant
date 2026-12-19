import { useState } from 'react';

const initials = (text) => text.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

/** Image with a graceful gradient + initials fallback when the file is missing. */
export function Img({
  src, alt = '', label, className = '', width = 1200, height = 800,
  loading = 'lazy', style, ...rest
}) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div
        className={`img-fallback ${className}`.trim()}
        role="img"
        aria-label={alt}
        style={{ aspectRatio: `${width} / ${height}`, ...style }}
        {...rest}
      >
        <span>{initials(label || alt || '')}</span>
      </div>
    );
  }
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      style={style}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}

export default Img;
