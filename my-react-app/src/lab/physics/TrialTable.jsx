import { choices, labs, table } from './model.js'
import './physics.css'

export function TrialTable({id,book}) {
  if (!book.rows.length || !labs[id]) return null
  const [heads,...rows] = table(id,book.rows)
  const column = Object.keys(labs[id].fields).length
  const csv = [heads,...rows].map(row => row.join(',')).join('\r\n')
  return <section className="phys-book">
    <h3>Trial notebook</h3>
    <p>{labs[id].prompt} Your prediction was “{book.prediction}”.</p>
    <div className="phys-scroll">
      <table><thead><tr><th>Trial</th>{heads.map(h=><th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((row,i)=><tr key={i}><th>{i+1}</th>{row.map((cell,j)=><td key={j}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
    {rows.length>1 && <p>{book.prediction===choices[labs[id].correct]?'Your prediction fits.':'Compare your prediction with the first two trials.'} {labs[id].output} measured {rows[0][column]} and {rows[1][column]} {labs[id].outUnit} in trials 1 and 2.</p>}
    {book.conclusion && <p><strong>Explanation </strong>{book.conclusion}</p>}
    <a download={id+'.csv'} href={'data:text/csv;charset=utf-8,'+encodeURIComponent(csv)}>Export measurements (CSV)</a>
  </section>
}
