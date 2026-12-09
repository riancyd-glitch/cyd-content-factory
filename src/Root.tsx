import { Composition } from 'remotion';
import { SHORTS } from './scripts';
import { ShortVideo, durationOf } from './Short';
import { StoryboardVideo, calcStoryboard } from './Storyboard';
import type { SbProps } from './Storyboard';
import { FootageEdit, calcFootage } from './FootageEdit';
import type { FeProps } from './FootageEdit';

const feSample: FeProps = { total: 3, clips: [], vo: [], texts: [{ start: 0, dur: 3, text: 'Contoh', style: 'hook' }], captions: [] };

const sample: SbProps = { base: 'sample', subtitles: true, sb: { id: 'SB_sample', channel: 'taukah-kamu', format: 'shorts', title: 'Contoh', hook: 'Contoh hook', scenes: [{ narration: 'Contoh narasi', onscreen: 'Contoh teks', duration_sec: 4 }] } };

export function Root() {
  return (
    <>
      {SHORTS.map((s) => (
        <Composition key={s.id} id={s.id} component={ShortVideo} durationInFrames={durationOf(s)} fps={30} width={1080} height={1920} defaultProps={{ short: s }} />
      ))}
      <Composition id="Storyboard" component={StoryboardVideo} calculateMetadata={calcStoryboard} durationInFrames={300} fps={30} width={1080} height={1920} defaultProps={sample} />
      <Composition id="FootageEdit" component={FootageEdit} calculateMetadata={calcFootage} durationInFrames={90} fps={30} width={1080} height={1920} defaultProps={feSample} />
    </>
  );
}
