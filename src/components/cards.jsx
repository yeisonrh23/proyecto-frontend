const Cards = ({title,description,img,color}) => {
  return (
    <div className="shadow-[0_15px_30px_-11px_rgba(131,166,210,0.5)] 
    rounded-sm p-6 h-[222px] relative overflow-hidden xl:max-w-[350px]">
      <div className={`${color} h-[3px] w-full absolute top-0 left-0`}></div>/*
      Cada tarjeta necesita un distinto color es por eso que colocamos el parametro de color con backtstigs*/
      <h2 className="font-semibold texto-[1.25rem]">{title}</h2>
      <p className="text-Grey-400 text-[.8215rem]">{description}</p> 
      <img className="absolute bottom-[24px] right-[24px]" src={img} alt="icon"></img>
    </div>
  )
}
/*Aqui tenemos los divs de cada tarjeta*/
export default Cards
