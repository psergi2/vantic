import { Track } from '../types';
import { financeTrack } from './finance';

// Registry of all available tracks. Add new subject tracks here.
export const ALL_TRACKS: Track[] = [financeTrack];

export function getTrackById(id: string): Track | undefined {
  return ALL_TRACKS.find((t) => t.id === id);
}

export function getPathById(trackId: string, pathId: string) {
  return getTrackById(trackId)?.paths.find((p) => p.id === pathId);
}

export function getLessonById(trackId: string, pathId: string, lessonId: string) {
  return getPathById(trackId, pathId)?.lessons.find((l) => l.id === lessonId);
}
