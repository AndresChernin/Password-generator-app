function InputComponent({icon_check,length,onSliderChange,
                         clickOnIncludes,includeValues}){
    return(
        <section className="input-component-part">
         <div className="input-component-inner-container">
            <div className="length-part">
                <p className="regular small-text">Character Length</p>
                <p className="regular green-color">{length}</p>
            </div>
            <input
             type="range"
             min="0"
             max="20"
             value={length}
             className="password-range-slider"
             onChange={onSliderChange}
              style={{
                background: `linear-gradient(
                to right,
                var(--icons-button-color) 0%,
                var(--icons-button-color) ${length * 5}%,
                var(--body-background-color) ${length * 5}%,
                var(--body-background-color) 100%
              )`
           }}
             />
             <IncludeComponent 
                icon_check={icon_check}
                text="Include Uppercase Letters"
                clickOnIncludes={()=>clickOnIncludes("uppercase")}
                isSelected={includeValues.uppercase}  
                 />
             <IncludeComponent
                icon_check={icon_check} 
                text="Include Lowercase Letters" 
                clickOnIncludes={()=>clickOnIncludes("lowercase")}
                isSelected={includeValues.lowercase}/>
             <IncludeComponent
                icon_check={icon_check}
                text="Include Numbers"
                clickOnIncludes={()=>clickOnIncludes("numbers")}
                isSelected={includeValues.numbers} />
             <IncludeComponent 
                icon_check={icon_check}
                text="Include Symbols"
                clickOnIncludes={()=>clickOnIncludes("symbols")}
                isSelected={includeValues.symbols} />
         </div>
        </section>
     )
}