function StrengthComponent({strength}){
    let activeCount = 0;
    let activeClass = "";

    if (strength === "EASY") {
        activeCount = 1;
        activeClass = "red-rectangle";
    }
    else if (strength === "MEDIUM") {
        activeCount = 2;
        activeClass = "orange-rectangle";
    }
    else if (strength === "MEDIUM1") {
        activeCount = 3;
        activeClass = "orange-rectangle";
    }
    else if (strength === "STRONG") {
        activeCount = 4;
        activeClass = "green-rectangle";
    }
    return(
        <section className="strength-component-part">
          <div className="strength-component-inner-part">
            <p className="hell-black-text  small-text regular">STRENGTH</p>
          
               <div className="strength-container">
                  {strength==="MEDIUM1" &&
                    <h2 className="regular middle-text">MEDIUM</h2>
                  }
                   {strength!="MEDIUM1" &&
                    <h2 className="regular middle-text">{strength}</h2>
                   }

                    <div className="strength-part">
                         {[0,1,2,3].map(index => (
                            <div
                                key={index}
                                className={
                                    index < activeCount
                                        ? `rectangle ${activeClass}`
                                        : "rectangle"
                                }
                            />
                        ))}
                    </div>
                </div>
            </div>    
        </section>
    )
}