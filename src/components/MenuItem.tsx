import type {MenuItemType} from "../types/type"

type MenuItemProps = {
    item: MenuItemType
    addItem: (item:MenuItemType) => void
}

export function MenuItem({item, addItem}: MenuItemProps) {
  return (
    <>
    <button className="border p-4 rounded-lg w-full
                       text-left hover:bg-fuchsia-300
                       transition flex justify-between"
                       onClick={() => addItem(item)}>
    <p>{item.name}</p>
    <p className="font-black">${item.price}</p>
    </button>
  </>
  )
}

