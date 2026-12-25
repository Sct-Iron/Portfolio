export default function BubbleBackground() {
  return (
    <div className="bubble-background" aria-hidden="true">
      {Array.from({ length: 14 }, (_, index) => (
        <span className={`bubble bubble-${index + 1}`} key={index} />
      ))}
    </div>
  )
}
