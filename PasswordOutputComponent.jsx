function PasswordOutputComponent({password,icon_copy_link}){
    return(
        <section className="output-part">
       {password==="P4$5WOrD!" && <h1 className="dark-black-text">{password}</h1>}
       {password!="P4$5WOrD!" && <h1 className="white-text">{password}</h1>}
        <img src={icon_copy_link}/>
        </section>
    )
}