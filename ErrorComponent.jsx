function ErrorComponent({message, colorClass}){
  return(
    <section className={`error-part ${colorClass}`}>
     <p className="error-message italic">{message}</p>
    </section>
    )
}
  
    