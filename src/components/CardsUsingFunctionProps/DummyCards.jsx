const DummyCards=({img,title,price,cate})=>{
    return<div>
        <img src={img} alt={title} style={{width:"250px",height:"15vw",objectFit:"cover"}}/>
        <p>{title}</p>
        <p>{price}</p>
        <p>{cate}</p>
    </div>
}
export default DummyCards;