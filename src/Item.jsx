function Item(props) {
  return (
    <>
      <div className="flex bg-slate-200 justify-between">
        <p className="p-1 pl-3">
          {props.value.codigo_menu} - {props.value.name.toUpperCase()}
        </p>
        <div className="flex w-40">
          <div className="bg-red-700 w-1/2 text-center text-lg text-white">
            R$ {props.value.preco_broto}
          </div>
          <div className="bg-green-700 w-1/2 text-center text-lg text-white">
            R$ {props.value.preco_grande}
          </div>
        </div>
      </div>
      <div className="bg-slate-50 text-left pl-7 p-1">
        <p>{props.value.ingredientes.join(', ')}</p>
      </div>
    </>
  );
}
export default Item;
