import { choices } from '../physics/model.js'
import { discoveries } from './topics.js'
import { reading } from './model.js'
import './discovery.css'

export function DiscoveryBook({id,book}) {
  const rows=book.rows.map(v=>reading(id,v))
  if (!rows.length) return null
  const labels=Object.keys(rows[0])
  const csv=[['Trial',...labels],...rows.map((r,i)=>[i+1,...Object.values(r)])]
    .map(line=>line.map(cell=>'"'+String(cell).replaceAll('"','""')+'"').join(',')).join('\r\n')
  const topic=discoveries[id]
  return <section className="dis-book">
    <h3>My observations</h3>
    <p>{topic.prompt} You predicted “{book.prediction}”.</p>
    <div className="dis-scroll"><table>
      <thead><tr><th>Trial</th>{labels.map(name=><th key={name}>{name}</th>)}</tr></thead>
      <tbody>{rows.map((row,i)=><tr key={i}><th>{i+1}</th>{labels.map(label=><td key={label}>{row[label]}</td>)}</tr>)}</tbody>
    </table></div>
    {rows.length>=2 && <p>{choices[topic.correct]===book.prediction?'Your prediction fits the model.':'Revisit your prediction.'} Expected result · {choices[topic.correct]}.</p>}
    {book.conclusion && <p><strong>Explanation </strong>{book.conclusion}</p>}
    <a download={id+'.csv'} href={'data:text/csv;charset=utf-8,'+encodeURIComponent(csv)}>Export readings (CSV)</a>
  </section>
}
