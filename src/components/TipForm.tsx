

const tipOptions = [
  {
    id: 'tip-10',
    value: .10,
    label: '10%'
  },
  {
    id: 'tip-20',
    value: .20,
    label: '20%'
  },
  {
    id: 'tip-50',
    value: .50,
    label: '50%'
  },
]
type TipProps = {
  setTip: React.Dispatch<React.SetStateAction<number>>
}

export function TipForm({tip, setTip}:TipProps) {
  return (
    <div>
      <h3 className=" ">
        <form action="">
          {tipOptions.map(tip =>(
            <div key={tip.id} className="flex gap-2.5">
              <label htmlFor={tip.id}>{tip.label}</label>
              <input
                  id={tip.id}
                  type="radio"
                  name="tip"
                  value={tip.value}
                  onChange={e => setTip(Number(e.target.value))} />

            </div>
          ))}
          
        </form>
        
      </h3>
    </div>
  )
}
