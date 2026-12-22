// Card helpers: write the pointer position (and a small tilt) onto the card
// as CSS variables. The CSS does the drawing, so React never re-renders.
export function onCardMove(e) {
  const card = e.currentTarget
  const rect = card.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top

  card.style.setProperty('--mx', `${x}px`)
  card.style.setProperty('--my', `${y}px`)
  card.style.setProperty('--ry', `${(x / rect.width - 0.5) * 10}deg`)
  card.style.setProperty('--rx', `${(0.5 - y / rect.height) * 10}deg`)
}

export function onCardLeave(e) {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}