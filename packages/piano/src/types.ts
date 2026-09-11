export interface NoteEvent {
  /** MIDI note number, 0–127 */
  note: number;
  /** octave index as shown on the octave switch */
  octave: number;
  velocity: number;
}
