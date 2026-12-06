class Stop {
    constructor(json) {
        this.id = json ? json.id : 0;
        this.orden = json ? json.orden : 1;
        this.nombre = json ? json.nombre : "";
        this.ruta = json && json.ruta
            ? new Route(json.ruta)
            : new Route();
        this.latitud = json ? json.latitud : null;
        this.longitud = json ? json.longitud : null;
        this.tiempo = json ? json.tiempo : null;
        this.descripcion = json ? json.descripcion : "";
    }
}
