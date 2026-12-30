// Custom condensed lettering on a 100-unit cap height.
const glyphs = {
  A: "M0 100 14 0H43L57 100H36L34 81H22L20 100ZM24 65H32L28 22Z",
  B: "M0 0H29Q54 0 54 22V34Q54 45 44 49Q55 52 55 66V77Q55 100 31 100H0ZM21 16V41H26Q33 41 33 34V23Q33 16 26 16ZM21 57V84H26Q34 84 34 76V65Q34 57 26 57Z",
  H: "M0 0H21V40H34V0H55V100H34V58H21V100H0Z",
  I: "M0 0H21V100H0Z",
  N: "M0 0H21L37 54V0H55V100H35L18 46V100H0Z",
  V: "M0 0H21L28 75 36 0H57L43 100H14Z",
  D: "M0 0H28Q55 0 55 26V74Q55 100 28 100H0ZM21 17V83H26Q34 83 34 74V26Q34 17 26 17Z",
  W: "M0 0H20L25 66 32 0H49L56 66 61 0H81L69 100H46L40 47 34 100H12Z",
  L: "M0 0H21V82H45V100H0Z",
};
const lines = [
  { word: "ABHINAV", offsets: [0, 61, 121, 182, 209, 268, 319] },
  { word: "DADWAL", offsets: [0, 58, 119, 178, 260, 321] },
];

export function Wordmark() {
  return (
    <h1 className="wordmark" aria-label="Abhinav Dadwal.">
      <svg aria-hidden="true" viewBox="0 0 393 209" fill="currentColor" fillRule="evenodd">
        {lines.map(({ word, offsets }, line) => (
          <g key={word} transform={line ? "translate(0 109)" : "scale(1.045 1)"}>
            {[...word].map((letter, i) => (
              <path key={i} transform={`translate(${offsets[i]})`} d={glyphs[letter as keyof typeof glyphs]} />
            ))}
          </g>
        ))}
        <path fill="var(--red)" d="M372 188h21v21h-21z" />
      </svg>
    </h1>
  );
}
