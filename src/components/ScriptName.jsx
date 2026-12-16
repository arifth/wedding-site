// Renders a name with each word's first letter enlarged (script fonts make a small "A" look like "a").
export default function ScriptName({ text }) {
  return text.split(' ').map((word, i) => (
    <span key={i}>
      {i > 0 && ' '}
      {/^\p{L}/u.test(word) ? <><span className="cap">{word[0]}</span>{word.slice(1)}</> : <span className="gold">{word}</span>}
    </span>
  ))
}
