import { reading, topics } from './model.js'
import { choices } from '../physics/model.js'
import './biology.css'

export function BiologyBook({id,book}) {
  if (!book.rows.length) return null
  const results=book.rows.map(row=>reading(id,row))
  const headers=Object.keys(results[0])
  const csv=[['Trial',...headers],...results.map((row,i)=>[i+1,...Object.values(row)])].map(line=>line.join(',')).join('\r\n')
  return <section className="bio-book">
    <h3>Observation notebook</h3>
    <p>{topics[id].prompt} You predicted “{book.prediction}”.</p>
    <div className="bio-scroll">
      <table><thead><tr><th>Trial</th>{headers.map(name=><th key={name}>{name}</th>)}</tr></thead>
        <tbody>{results.map((row,i)=><tr key={i}><th>{i+1}</th>{headers.map(name=><td key={name}>{row[name]}</td>)}</tr>)}</tbody>
      </table>
    </div>
    {results.length>=2 && <p>{book.prediction===choices[topics[id].correct]?'The comparison supports your prediction.':'Look again at the first two observations. How did the result differ from your prediction?'}</p>}
    {book.conclusion && <p><strong>Explanation </strong>{book.conclusion}</p>}
    <a download={id+'.csv'} href={'data:text/csv;charset=utf-8,'+encodeURIComponent(csv)}>Export observations (CSV)</a>
  </section>
}
