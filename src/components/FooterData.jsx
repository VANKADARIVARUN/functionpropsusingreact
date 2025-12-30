const FooterData=({heading,src})=>{
    return <div id="division">
        
        <h3>{heading}</h3>
        <ul style={{listStyleType:"none"}}>
           {
             src.map(data=><li>{data}</li>)
           }
        </ul>
    </div>
}
export default FooterData;