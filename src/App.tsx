import { menuItems } from "./data/db"
import {MenuItem} from "./components/MenuItem"
import {ConsumoItem} from "./components/ConsumoItem"
import { useOrder } from "./hooks/useOrder"
import {TotalConsum} from "./components/TotalConsum"
import {TipForm} from "./components/TipForm"

function App() {
 
  const {order, addItem, removeItem, tip, setTip, placeOrder} = useOrder()
  return (
    <>
    <header className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 text-white text-center">
           <h1 className=" text-shadow-2xs">Calculadora de Propinas y consumos</h1>
    </header>
    {/* md = Apartir de 768 px crea dos columnas */}
    <main className="max-w-7xl mx-auto py-20 grid md:grid-cols-2">
      <div className="">
        <h2 className="text-4xl font-black">Menú</h2>
        <div className="space-y-3 mt-4">
        {menuItems.map(item =>(
          <MenuItem
            key={item.id}
            item={item}
            addItem={addItem}
            />
       

        ))}
        </div>
      </div>
      
      <div className='mt-1 space-y-3 border border-dashed border-slate-300 p-5'>
        {order.length > 0?(
        <>
          <ConsumoItem
            order={order}
            removeItem={removeItem}/>
          <TipForm
            setTip={setTip}
            tip={tip}/>
          <TotalConsum
            order={order}
            tip={tip}
            placeOrder={placeOrder}/>
        </>  
        ):(<p className='text-center'>No hay elementos en el consumo</p>)}
      </div>
      

    </main>
    </>
  )
}

export default App
