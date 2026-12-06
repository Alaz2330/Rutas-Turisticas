class Type{
    constructor(json) {
        this.id = json ? json.id : 0;
        this.nombre = json ? json.nombre : "";
    }
}