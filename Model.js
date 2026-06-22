class Model{
    #length;
    #includes;
    #symbolsStorage={uppercase:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",
                     lowercase:"abcdefghijklmnopqrstuvwxyz",
                     numbers:"0123456789", symbols:"!@#$%^&*()_+-=[]{}|;:,.<>?"};
    #symbols;
    #password;
    constructor(){
        this.#length=0;
        this.#includes={};
        this.#symbols="";
        this.#password;
    }
    setLength(length){
        this.#length=length;
    }
    setIncludes(includes){
        this.#includes=includes;
    }
    setData(length,includes){
        this.setLength(length);
        this.setIncludes(includes);
        this.buildSymbols();
    }
    getSymbols(){
        return this.#symbols;
    }
    getPassword(){
        return this.#password;
    }
    buildSymbols(){
        let symbols="";
        for(const key in this.#includes){
            if(this.#includes[key]==="selected"){
              symbols+=this.#symbolsStorage[key];
            }
        }
        this.#symbols=symbols;
    }
    generatePassword(){
        
        let password="";
        for(let i=0;i<this.#length;i++){
            const randomIndex=Math.floor(Math.random()*this.#symbols.length);
            password+=this.#symbols[randomIndex]; 
        }
        this.#password=password;
    }

}