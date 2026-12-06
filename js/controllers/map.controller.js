app.controller("MapController", function($scope, $timeout) {
    let miMapa = null;
    let marcadores = [];
    let lineaRuta = null;

    $scope.ciudadSeleccionada = null;
    $scope.rutaSeleccionada = null;

    $scope.$on("city:changed", (event, city) => {
        $scope.ciudadSeleccionada = city;
        $scope.rutaSeleccionada = null;
    });

    $scope.$on("route:changed", (event, route) => {
        $scope.rutaSeleccionada = route;
    });

    $scope.$on("stops:changed", (event, stops) => {
        if ($scope.rutaSeleccionada) {
            $scope.actualizarMapa(stops || []);
        }
    });

    $scope.actualizarMapa = (stops) => {
        // Esperamos 100ms a que AngularJS muestre el contenedor con ng-show
        $timeout(() => {
            const contenedorMapa = document.getElementById("mapa-rutas");
            if (!contenedorMapa) return;

            const centroInicial = $scope.ciudadSeleccionada
                ? [Number($scope.ciudadSeleccionada.latitud), Number($scope.ciudadSeleccionada.longitud)]
                : [6.2442, -75.5812];

            if (!miMapa) {
                miMapa = L.map("mapa-rutas").setView(centroInicial, 13);

                L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                    attribution: "© OpenStreetMap contributors"
                }).addTo(miMapa);
            } else {
                marcadores.forEach(m => miMapa.removeLayer(m));
                marcadores = [];
                if (lineaRuta) {
                    miMapa.removeLayer(lineaRuta);
                    lineaRuta = null;
                }
            }

            // Evita el mapa en blanco/gris al cambiar de vista o mostrar con ng-show
            miMapa.invalidateSize();

            const paradasOrdenadas = [...stops].sort((a, b) => a.orden - b.orden);
            const coordenadas = [];

            paradasOrdenadas.forEach(stop => {
                const lat = Number(stop.latitud);
                const lng = Number(stop.longitud);
                if (isNaN(lat) || isNaN(lng)) return;

                coordenadas.push([lat, lng]);

                const tiempoTexto = stop.tiempo ? `<br><small>Tiempo: ${stop.tiempo} min</small>` : "";
                const descTexto = stop.descripcion ? `<br><small>${stop.descripcion}</small>` : "";

                const marcador = L.marker([lat, lng])
                    .addTo(miMapa)
                    .bindPopup(`<strong>${stop.orden}. ${stop.nombre}</strong>${tiempoTexto}${descTexto}`);

                marcadores.push(marcador);
            });

            if (coordenadas.length > 1) {
                lineaRuta = L.polyline(coordenadas, { color: "#0d6efd", weight: 4 }).addTo(miMapa);
            }

            if (coordenadas.length > 0) {
                miMapa.fitBounds(L.latLngBounds(coordenadas), { padding: [40, 40], maxZoom: 15 });
            } else {
                miMapa.setView(centroInicial, 13);
            }
        }, 100);
    };
});
