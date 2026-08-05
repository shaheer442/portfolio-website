import { useState, useEffect } from 'react';

const LINES = 
[
  { prompt: '$', text: 'whoami' },
  { output: 'Shaheer Ahmed' },
  { prompt: '$', text: 'cat focus.txt' },
  { output: 'Backend engineering & database systems' },
  { prompt: '$', text: 'cat mission.txt' },
  { output: 'Writing code that is clean, efficient, and built to scale, not just built to work.' },
];

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (visibleLines >= LINES.length) return;

    const currentLine = LINES[visibleLines];
    const fullText = currentLine.prompt ? currentLine.text : currentLine.output;

    if (charIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setCharIndex((c) => c + 1);
      }, currentLine.prompt ? 45 : 12);
      return () => clearTimeout(timeout);
    } else {
      const pause = setTimeout(() => {
        setVisibleLines((v) => v + 1);
        setCharIndex(0);
      }, currentLine.prompt ? 300 : 450);
      return () => clearTimeout(pause);
    }
  }, [charIndex, visibleLines]);

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__intro">
          <div className="eyebrow">~/home/shaheer</div>
          <h1>
            Turning logic <br />into working <span className="hero__accent">software.</span>
          </h1>
          <p className="hero__sub">
            Computer Science undergraduate... focused on backend development — with growing interests in data analytics and cybersecurity
          </p>
          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">view projects</a>
            <a href="#contact" className="btn btn--ghost">get in touch</a>
          </div>
        </div>

        <div className="hero__terminal">
          <div className="terminal">
            <div className="terminal__bar">
              <span className="terminal__dot terminal__dot--red"></span>
              <span className="terminal__dot terminal__dot--yellow"></span>
              <span className="terminal__dot terminal__dot--green"></span>
              <span className="terminal__title">shaheer@portfolio: ~</span>
            </div>
            <div className="terminal__body">
              {LINES.slice(0, visibleLines).map((line, i) =>
                line.prompt ? (
                  <div key={i} className="terminal__row">
                    <span className="terminal__prompt">{line.prompt}</span>
                    <span className="terminal__cmd">{line.text}</span>
                  </div>
                ) : (
                  <div key={i} className="terminal__output">{line.output}</div>
                )
              )}

              {visibleLines < LINES.length && (
                <div className={LINES[visibleLines].prompt ? 'terminal__row' : 'terminal__output'}>
                  {LINES[visibleLines].prompt && <span className="terminal__prompt">{LINES[visibleLines].prompt}</span>}
                  <span className={LINES[visibleLines].prompt ? 'terminal__cmd' : ''}>
                    {(LINES[visibleLines].prompt ? LINES[visibleLines].text : LINES[visibleLines].output).slice(0, charIndex)}
                  </span>
                  <span className="terminal__cursor">▍</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}