import type { OrderItemType, MenuItemType } from '../types/type'
import {formatCurrency} from '../helpers/index'
type orderProps = {
  order: OrderItemType[]
  removeItem: (itemId: MenuItemType["id"]) => void
}
export function ConsumoItem({order, removeItem}:orderProps) {
    return (
    <div>
        <h2 className='font-black text-4xl'>Consumo</h2>
        <div className='space-y-3 mt-5'>
            {order.length === 0 ? (
                <p className='text-center'>No hay elementos en el consumo</p>
            ) : (
                order.map(item =>(
                   
                    <div key={item.id} className='flex justify-between border-t items-center border-fuchsia-200 last-of-type:border-b'>
                        <div>
                            <p className='text-lg'>
                                {item.name} - {formatCurrency(item.price)}
                            </p>
                            <p className='font-black'>Cantidad {item.quantity} - {formatCurrency(item.price * item.quantity)}</p>
                        </div>
                        <button className='bg-red-500 h-8 w-8 rounded-full text-white'
                        onClick={() => removeItem(item.id)}>
                            x
                        </button>
                    </div>

                ))
            )}
        </div>
    </div>
  )
}
