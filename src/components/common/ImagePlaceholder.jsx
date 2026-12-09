export default function ImagePlaceholder({ src, alt, className = '' }) {
  return (
    <div className={`img-placeholder ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.display = 'none'
          e.currentTarget.parentElement.classList.add('img-placeholder--missing')
        }}
      />
      <span className="img-placeholder__fallback">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 16.5 8.5 11l3 3.5L15 10l5 7H4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="8" cy="8.5" r="1.4" fill="currentColor" />
        </svg>
        {alt}
      </span>
    </div>
  )
}
