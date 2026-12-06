app.service("StopService", function ($http) {
    const URL = "http://localhost:8080/api/paradas/";
    const URLBYROUTE = "http://localhost:8080/api/paradas/ruta/";

    this.list = () => {
        return $http.get(URL).then(response => response.data);
    };

    this.listByRoute = (routeId) => {
        return $http.get(`${URLBYROUTE}${routeId}`).then(response => response.data);
    };

    this.create = (stop) => {
        return $http.post(URL, stop).then(response => response.data);
    };

    this.update = (stop) => {
        return $http.put(URL, stop).then(response => response.data);
    };

    this.delete = (id) => {
        return $http.delete(`${URL}${id}`).then(response => response.data);
    };
});
