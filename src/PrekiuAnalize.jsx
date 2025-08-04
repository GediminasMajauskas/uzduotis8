import React, { useState } from 'react';
import './PrekiuAnalize.css';

const PrekiuAnalize = () => {
  const prekes = [
    { id: 1, kodas: 'PRK001', pavadinimas: 'Tusinukas', kaina: 2.5, savikaina: 1.5, kiekis: 100 },
    { id: 2, kodas: 'PRK002', pavadinimas: 'Sasiuvinys', kaina: 1.2, savikaina: 0.8, kiekis: 200 },
    { id: 3, kodas: 'PRK003', pavadinimas: 'Trintukas', kaina: 0.7, savikaina: 0.4, kiekis: 150 },
    { id: 4, kodas: 'PRK004', pavadinimas: 'Kuprinė', kaina: 25.0, savikaina: 18.0, kiekis: 30 },
    { id: 5, kodas: 'PRK005', pavadinimas: 'Flomasteriai', kaina: 5.5, savikaina: 3.5, kiekis: 60 },
  ];

  const [pasirinktaId, setPasirinktaId] = useState(prekes[0].id);

  const brangiausiaPreke = () => prekes.reduce((max, p) => (p.kaina > max.kaina ? p : max));
  const pigiausiaPreke = () => prekes.reduce((min, p) => (p.kaina < min.kaina ? p : min));
  const kainuVidurkis = () => (prekes.reduce((sum, p) => sum + p.kaina, 0) / prekes.length).toFixed(2);
  const pelnasPrekei = (preke) => ((preke.kaina - preke.savikaina) * preke.kiekis).toFixed(2);

  const pasirinktaPreke = prekes.find(p => p.id === parseInt(pasirinktaId));

  return (
    <div className="prekes-wrapper">
      <h2>🛒 Prekių analizė</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Kodas</th>
            <th>Pavadinimas</th>
            <th>Kaina (€)</th>
            <th>Savikaina (€)</th>
            <th>Kiekis</th>
          </tr>
        </thead>
        <tbody>
          {prekes.map((preke) => (
            <tr key={preke.id}>
              <td>{preke.id}</td>
              <td>{preke.kodas}</td>
              <td>{preke.pavadinimas}</td>
              <td>{preke.kaina}</td>
              <td>{preke.savikaina}</td>
              <td>{preke.kiekis}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="rezultatai">
        <p>💰 <strong>Brangiausia:</strong> {brangiausiaPreke().pavadinimas} ({brangiausiaPreke().kaina} €)</p>
        <p>🧾 <strong>Pigiausia:</strong> {pigiausiaPreke().pavadinimas} ({pigiausiaPreke().kaina} €)</p>
        <p>📊 <strong>Kainų vidurkis:</strong> {kainuVidurkis()} €</p>

        <hr />

        <label htmlFor="preke-select"><strong>Pasirink prekę:</strong></label>
        <select
          id="preke-select"
          value={pasirinktaId}
          onChange={(e) => setPasirinktaId(e.target.value)}
        >
          {prekes.map(p => (
            <option key={p.id} value={p.id}>{p.pavadinimas}</option>
          ))}
        </select>

        <p style={{ marginTop: '10px' }}>
          📦 Galimas pelnas iš <strong>{pasirinktaPreke.pavadinimas}</strong>: <strong>{pelnasPrekei(pasirinktaPreke)} €</strong>
        </p>
      </div>
    </div>
  );
};

export default PrekiuAnalize;