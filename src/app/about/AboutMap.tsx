export function AboutMap() {
  return (
    <figure className="about-page__map">
      <svg viewBox="0 0 360 144" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="about-land-dots" width="2.8" height="2.8" patternUnits="userSpaceOnUse">
            <circle cx=".8" cy=".8" r=".55" fill="var(--enterprise-purple-light)" opacity=".57" />
            <circle cx="2.2" cy="2.2" r=".32" fill="var(--enterprise-white)" opacity=".36" />
          </pattern>
        </defs>
        <path d="M12 17L35 13L55 10L80 7L101 14L121 29L113 38L99 57L84 65L93 68L99 75L92 73L74 59L61 50L54 32L36 24L20 25Z M99 73L112 71L127 78L145 90L135 106L123 122L113 138L105 123L108 102L99 88Z M106 6L125 0L154 4L161 13L138 24L125 21Z M170 47L172 39L183 32L176 25L188 23L197 14L219 12L242 14L268 6L305 9L345 15L360 21L340 28L325 36L317 45L304 54L288 73L279 78L271 60L262 75L250 61L237 56L229 69L221 67L215 54L207 45L195 44L182 39Z M163 69L168 55L181 48L199 51L212 52L224 71L231 72L221 93L214 106L199 118L189 106L192 90L181 78L170 78Z M292 106L301 98L316 95L323 94L333 107L330 120L314 117L296 118Z M276 78L287 81L299 76L310 84L324 87L330 92L306 92L291 91L279 87Z M228 96L231 99L226 109L223 105Z" fill="url(#about-land-dots)" />
        <circle className="about-page__map-pulse" cx="260.8" cy="75.1" r="3.2" />
        <circle cx="260.8" cy="75.1" r="1.25" fill="var(--enterprise-accent)" />
      </svg>
      <figcaption className="type-small about-page__map-caption">Sri Lanka</figcaption>
    </figure>
  );
}
