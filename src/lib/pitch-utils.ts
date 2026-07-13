const NOTE_NAMES_EN = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
];

const NOTE_NAMES_ES = [
  "Do",
  "Do#",
  "Re",
  "Re#",
  "Mi",
  "Fa",
  "Fa#",
  "Sol",
  "Sol#",
  "La",
  "La#",
  "Si",
];

export interface PitchResult {
  frequency: number;
  nameEn: string;
  nameEs: string;
  octave: number;
  cents: number;
  targetFrequency: number;
}

export function frequencyToNote(frequency: number): PitchResult {
  const midi = 69 + 12 * Math.log2(frequency / 440);
  const rounded = Math.round(midi);
  const cents = Math.round((midi - rounded) * 100);
  const index = ((rounded % 12) + 12) % 12;
  const octave = Math.floor(rounded / 12) - 1;
  const targetFrequency = 440 * Math.pow(2, (rounded - 69) / 12);

  return {
    frequency,
    nameEn: NOTE_NAMES_EN[index],
    nameEs: NOTE_NAMES_ES[index],
    octave,
    cents,
    targetFrequency,
  };
}
