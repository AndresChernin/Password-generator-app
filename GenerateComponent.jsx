function GenerateComponent({icon_arrow, generateFunction, resetFunction}){
    return(
        <section className="generate-part">
            <button className="button-part     bold"
             onClick={generateFunction} >
                GENERATE
                <img src={icon_arrow}
                className="icon-arrow-part"
                />
            </button>
            <button className="button-part     bold"
             onClick={resetFunction} >
                RESET
            </button>
        </section>
    )
}