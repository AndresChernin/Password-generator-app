class Controller{
    #length;
    #includes;
    constructor(){
        this.#length=0;
        this.#includes={};
    }
    get length(){
        return this.#length;
    }
    set length(value){
        this.#length=value;
    }
    get includes(){
        return this.#includes;
    }
    set includes(includes){
        this.#includes=includes;
    }
    countChosenIncludes(){
       let selectedTypes = 0;

       for (const key in this.#includes) {
           if (this.#includes[key] === "selected") {
                        selectedTypes++;
           }
        }

      return selectedTypes;
    }
    liveStrenthCalculation(){
        let selectedTypes = this.countChosenIncludes();
        if(selectedTypes===0 || this.#length===0){
                return "";
        }
        const score = this.#length + selectedTypes * 4;
        console.log(`electedTypes:${selectedTypes}`);
        console.log(`score:${score}`);
        if (score < 10 && score>4) {
            return "EASY";
        }

        if (score < 16 && score>=10) {
            return "MEDIUM";
        }
        if (score < 23 && score>=16) {
            return "MEDIUM1";
        }

        if (score >= 23) {
            return "STRONG";
        }
        
    }
        validateEmptyInputs(){
            const errors={length:"",includes:""};
            if(this.#length===0){
              errors.length="Password length must be bigger than zero";
            }
            let selectedTypes = this.countChosenIncludes();
            if(selectedTypes===0){
                errors.includes="You must choose at least one property";
            }
            console.log(`errors:${(JSON.stringify(errors))}`);
            return errors;
        }
    }