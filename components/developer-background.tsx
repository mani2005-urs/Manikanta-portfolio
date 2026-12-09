const codeSnippets = [
  { text: 'def predict(features):', className: 'left-[6%] top-[24%]' },
  { text: 'SELECT * FROM loans;', className: 'right-[7%] top-[20%] hidden md:block' },
  { text: 'model.fit(X_train, y_train)', className: 'left-[8%] bottom-[22%] hidden sm:block' },
  { text: '<App />', className: 'right-[12%] bottom-[28%]' },
  { text: 'import numpy as np', className: 'left-[46%] top-[12%] hidden lg:block' },
  { text: 'async def get_prediction():', className: 'right-[30%] bottom-[12%] hidden md:block' },
]

export function DeveloperBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="developer-glow absolute inset-0" />
      <div className="developer-grid absolute -inset-16" />
      {codeSnippets.map((snippet) => (
        <span
          key={snippet.text}
          className={`code-float absolute font-mono text-xs text-muted-foreground/50 sm:text-sm ${snippet.className}`}
        >
          {snippet.text}
        </span>
      ))}
    </div>
  )
}
