import { Link } from 'react-router-dom';
import useTitle from '../useTitle.js';

export default function NotFound() {
  useTitle('Tidak ditemukan');
  return (
    <>
      <h1>Persinggahan ini belum ada</h1>
      <p><Link to="/">Kembali ke peta</Link></p>
    </>
  );
}
