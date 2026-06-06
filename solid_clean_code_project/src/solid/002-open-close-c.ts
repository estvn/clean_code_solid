//import axios from 'axios';

// ocp open close principle (OCP) - Principio de abierto/cerrado
// este principio permite que una clase sea fácilmente extendible sin necesidad de modificar su código fuente.
// es decir, una clase debe ser abierta a extensiones pero cerrada a modificaciones.
export class HttpClient {

    async get(url: string) {
        const response = await fetch(url);
        const data = await response.json();
        return { data, status: response.status };
    }
}
