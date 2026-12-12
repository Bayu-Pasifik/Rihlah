import { sources } from '../content';
import useTitle from '../useTitle.js';

export default function Sources() {
  useTitle('Rujukan');
  return (
    <>
      <h1>Rujukan</h1>
      <p>Sumber yang dipakai pada episode yang sudah terbit. Nomor halaman dan hadis dilengkapi saat review.</p>
      <ul>{Object.entries(sources).map(([key, text]) => <li key={key}>{text}</li>)}</ul>
    </>
  );
}
