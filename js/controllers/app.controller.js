app.controller("TouristicRoutesController", function($scope) {
    $scope.selectedCity = null;
    $scope.selectedRoute = null;

    // Decidi utilizar $on para escuchar la seleccion y propagarla en los controladores hijos,
    // si podia hacer uso de la seleccion y la vista mostrara en seleccion el objeto.
    // Ademas queria explorar un poco mas el manejo de eventos
    $scope.$on("city:select", (event, city) => {
        $scope.selectedCity = city;
        $scope.selectedRoute = null;
        $scope.$broadcast("city:changed", city);
    });

    $scope.$on("route:select", (event, route) => {
        $scope.selectedRoute = route;
        $scope.$broadcast("route:changed", route);
    });

    $scope.$on("stops:loaded", (event, stops) => {
        $scope.$broadcast("stops:changed", stops);
    });
});