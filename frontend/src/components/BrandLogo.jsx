// The Lock In identity is type, not a picture: the wordmark set wide in the app's face. The small
// mark, for places too narrow for the name, is two plates closing on a bar. Both take the text
// colour, so they follow the theme and any brand skin. Never mirrored in RTL.

const RECTS = [[0, 0, 5, 16], [7, 3, 3, 10], [10, 6.5, 8, 3], [18, 3, 3, 10], [23, 0, 5, 16]]

/** The mark alone, `height` px high (width follows, 28:16). `color` only for a one-colour use. */
export function BrandMark({ height = 24, color = 'currentColor', className, style }) {
  return (
    <svg className={className} viewBox="0 0 28 16" width={height * 28 / 16} height={height}
      fill={color} aria-hidden="true" focusable="false" style={{ flex: 'none', ...style }}>
      {RECTS.map(([x, y, w, h]) => <rect key={x} x={x} y={y} width={w} height={h} />)}
    </svg>
  )
}

/** The wordmark at `size` px type. */
export default function BrandLogo({ size = 34, as: Tag = 'span', className = '', style }) {
  return (
    <Tag className={('wordmark ' + className).trim()} dir="ltr" style={{ fontSize: size * .72, whiteSpace: 'nowrap', ...style }}>
      Lock <b>In</b>
    </Tag>
  )
}
