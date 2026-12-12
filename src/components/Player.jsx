import { asset } from '../content';

export default function Player({ ref, episode, onTime, onEnded }) {
  if (!episode.video) {
    return (
      <div className="layar layar-kosong" role="note">
        <p>Video episode ini sedang diproduksi. Kisahnya sudah bisa dibaca di bawah.</p>
      </div>
    );
  }
  return (
    <video
      ref={ref}
      className="layar"
      controls
      playsInline
      preload="none"
      poster={episode.poster ? asset(episode.poster) : undefined}
      onTimeUpdate={(e) => onTime(e.currentTarget.currentTime)}
      onEnded={onEnded}
    >
      <source src={asset(episode.video)} type="video/mp4" />
      {episode.captions && <track default kind="captions" srcLang="id" label="Indonesia" src={asset(episode.captions)} />}
    </video>
  );
}
