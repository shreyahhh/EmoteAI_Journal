'use client';

// Deterministic pseudo-randomness from an entry's id, so a star lands in the
// same spot every time the sky re-renders instead of jumping around.
function hashTo01(input, salt) {
  let h = 0;
  const s = input + salt;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return (Math.abs(h) % 1000) / 1000;
}

function layoutFor(entry, index) {
  const left = 8 + hashTo01(entry.id, 'x') * 84;
  const row = index % 5;
  const top = 6 + row * 17 + hashTo01(entry.id, 'y') * 10;
  const size = 10 + entry.intensity * 22;
  const delay = hashTo01(entry.id, 'd') * 4;
  return { left, top, size, delay };
}

export default function Sky({ entries, loaded, onSelect }) {
  if (loaded && entries.length === 0) {
    return (
      <section className="relative z-10 flex-1 flex items-center justify-center px-8 text-center">
        <p className="font-serif text-emote-section text-ink-faint max-w-xs">
          Your sky is empty. Write one honest line below — it'll become your first star.
        </p>
      </section>
    );
  }

  return (
    <section className="relative z-10 flex-1 min-h-[52vh] mx-4 my-2">
      {entries.map((entry, index) => {
        const { left, top, size, delay } = layoutFor(entry, index);
        return (
          <button
            key={entry.id}
            onClick={() => onSelect(entry)}
            aria-label={`${entry.mood} entry from ${new Date(entry.createdAt).toLocaleDateString()}`}
            className="absolute rounded-full hover:scale-125 transition-transform duration-300 star-twinkle"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              backgroundColor: entry.color,
              boxShadow: `0 0 ${size * 1.6}px ${size * 0.5}px ${entry.color}55`,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </section>
  );
}
