function IncludeComponent({icon_check,text,clickOnIncludes,isSelected}){
    return(
        <section className="include-part">
           
            <div className={
                isSelected==="selected"?
                "little-square-selected":
                "little-square-unselected"
               }
                 onClick={clickOnIncludes}>
                <img src={icon_check} 
                className={
                    isSelected==="selected"?
                    "check-icon-visible":
                    "check-icon-unvisible"
                }/>
            </div>
        
        
            <p className="regular small-text">{text}</p>
         </section>   
    )
}