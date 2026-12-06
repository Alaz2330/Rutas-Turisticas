app.service("RouteService", function ($http) {
    const URL = "http://localhost:8080/api/rutas/"
    const URLBYCITY = "http://localhost:8080/api/rutas/ciudad/"

    this.list = () => {
        return $http.get(URL).then( response => response.data);
    }

    this.listByCity = (cityId) => {
        return $http.get(`${URLBYCITY}${cityId}`).then( response => response.data);
    }

    this.create = (route) => {
        return $http.post(URL, route).then(response => response.data);
    };

    this.update = (route) => {
        return $http.put(URL, route).then(response => response.data);
    };

    this.delete = (id) => {
        return $http.delete(`${URL}${id}`).then(response => response.data);
    };
})