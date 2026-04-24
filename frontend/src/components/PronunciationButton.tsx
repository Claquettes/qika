export function PronunciationButton({ text }: { text: string }) {
  return (
    <button
      className="rounded bg-emerald-100 px-2 py-1 text-xs"
      onClick={() => {
        if (!('speechSynthesis' in window)) return
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = 'zh-CN'
        speechSynthesis.speak(utterance)
      }}
    >
      Speak
    </button>
  )
}
