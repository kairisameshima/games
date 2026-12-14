/** Anything events can be pushed onto, so each part of the sim can write into the world's wider event list. */
export interface EventSink<Event> {
  push(event: Event): number;
}
