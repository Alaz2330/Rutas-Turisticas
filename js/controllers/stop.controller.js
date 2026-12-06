app.controller("StopController", function($scope, StopService) {
    $scope.stops = [];
    $scope.selectedRoute = null;
    $scope.formStop = {};
    $scope.showForm = false;

    $scope.loadStops = (routeId) => {
        StopService.listByRoute(routeId).then(data => {
            $scope.stops = data.map(stopJson => new Stop(stopJson));
            $scope.$emit("stops:loaded", $scope.stops);
        }).catch(e => {
            console.error("Error cargando paradas:", e);
        });
    };

    $scope.$on("route:changed", (event, route) => {
        $scope.selectedRoute = route;
        $scope.showForm = false;

        if (route) {
            $scope.loadStops(route.id);
        } else {
            $scope.stops = [];
            $scope.$emit("stops:loaded", []);
        }
    });

    $scope.$on("city:changed", () => {
        $scope.selectedRoute = null;
        $scope.stops = [];
        $scope.showForm = false;
        $scope.$emit("stops:loaded", []);
    });

    $scope.newStop = () => {
        $scope.formStop = new Stop();
        $scope.formStop.ruta = $scope.selectedRoute;
        $scope.formStop.orden = $scope.stops.length + 1;
        $scope.showForm = true;
    };

    $scope.editStop = (stop) => {
        $scope.formStop = angular.copy(stop);
        $scope.showForm = true;
    };

    $scope.cancelForm = () => {
        $scope.formStop = {};
        $scope.showForm = false;
    };

    $scope.save = () => {
        $scope.formStop.ruta = $scope.selectedRoute;

        const request = $scope.formStop.id
            ? StopService.update($scope.formStop)
            : StopService.create($scope.formStop);

        request.then(() => {
            $scope.cancelForm();
            $scope.loadStops($scope.selectedRoute.id);
        }).catch(e => {
            console.error("Error guardando parada:", e);
        });
    };

    $scope.deleteStop = (stop) => {
        if (!confirm(`¿Seguro que deseas eliminar la parada "${stop.nombre}"?`)) {
            return;
        }

        StopService.delete(stop.id).then(() => {
            $scope.loadStops($scope.selectedRoute.id);
        }).catch(e => {
            console.error("Error eliminando parada:", e);
        });
    };
});
