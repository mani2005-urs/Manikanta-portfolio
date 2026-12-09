'use client'

import { useEffect, useState } from 'react'

const TYPE_INTERVAL_MS = 90
const DELETE_INTERVAL_MS = 45
const HOLD_DURATION_MS = 1600

type TypingTextProps = {
  words: readonly string[]
}

export function TypingText({ words }: TypingTextProps) {
  const [wordIndex, setWordIndex] = useState(0)
  const [visibleCount, setVisibleCount] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  const currentWord = words[wordIndex]

  useEffect(() => {
    const isFullyTyped = !isDeleting && visibleCount === currentWord.length
    const isFullyDeleted = isDeleting && visibleCount === 0

    if (isFullyTyped) {
      const holdTimer = setTimeout(() => setIsDeleting(true), HOLD_DURATION_MS)
      return () => clearTimeout(holdTimer)
    }

    if (isFullyDeleted) {
      setIsDeleting(false)
      setWordIndex((index) => (index + 1) % words.length)
      return
    }

    const stepTimer = setTimeout(
      () => setVisibleCount((count) => count + (isDeleting ? -1 : 1)),
      isDeleting ? DELETE_INTERVAL_MS : TYPE_INTERVAL_MS,
    )
    return () => clearTimeout(stepTimer)
  }, [visibleCount, isDeleting, currentWord, words.length])

  return (
    <span className="inline-flex items-baseline">
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true" className="brand-gradient-text">
        {currentWord.slice(0, visibleCount)}
      </span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[1em] w-[3px] translate-y-[0.15em] animate-pulse rounded-full bg-accent"
      />
    </span>
  )
}
