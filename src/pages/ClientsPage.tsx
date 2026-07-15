import { useEffect, useState } from "react";
import { ClientsService } from "../services/ClientsService";
import { Client } from "../interfaces/Clients";
import { Link, useHistory } from "react-router-dom";
import { IonButton, IonButtons, IonContent, IonHeader, IonPage, IonTitle, IonToolbar, useIonViewWillEnter } from "@ionic/react";


export default function ClientsPage() {

    const history = useHistory(); //React Router v5 hook for navigation

    const [clients, setClients] = useState<Client[]>([]);
    
    //Elementos de estado para la paginación
    const [currentPage, setCurrentPage] = useState(1);
    const recordsPerPage = 5;

    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;
    
    const currentClients = clients.slice(firstIndex, lastIndex);
    const totalPages = Math.ceil(clients.length / recordsPerPage);

    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }


    const loadClients = async() => {
        const datos = await ClientsService.getClients();
        setClients(datos);
    }

/*     useEffect(() => {
        loadClients();}, []
    ) */

    useIonViewWillEnter(() => {
      loadClients();
    });

    const borrarCliente = async (id: number) => {
        confirm("¿Estás seguro de que deseas eliminar el cliente con ID " + id + "?") &&
          await ClientsService.deleteClient(id);
          loadClients(); // Recargar la lista de clientes después de eliminar
    }

    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>

            <IonTitle size="large">Aplicación de clientes con React</IonTitle>

            <IonButtons slot="end">
              <IonButton routerLink='/'>Inicio</IonButton>
              <IonButton routerLink={`/clients`}>Clientes</IonButton>
              <IonButton routerLink='/new-client'>Nuevo cliente</IonButton>
            </IonButtons>

          </IonToolbar>
        </IonHeader>

        <IonContent>
          <div className="container mt-4">
            <h2>Clientes</h2>
            <Link to="/new-client" className="btn btn-primary mb-3">
              Nuevo Cliente
            </Link>
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Teléfono</th>
                  <th>Facturación</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {currentClients.map((client) => (
                  <tr key={client.id}>
                    <td>{client.id}</td>
                    <td>{client.name}</td>
                    <td>{client.email}</td>
                    <td>{client.phone}</td>
                    <td>{client.facturacion}</td>
                    <td> 
                      <IonButton routerLink={`/edit-client/${client.id}`}>Editar</IonButton>
                      <IonButton onClick={() => borrarCliente(Number(client.id))}>Eliminar</IonButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="d-flex justify-content-center mt-3">
              {
              pageNumbers.map( page => (
              <button
                key={page}
                className={ page === currentPage ? "btn btn-primary mx-1": "btn btn-outline-primary mx-1" }
                onClick={() => setCurrentPage(page)} >
                {page}
              </button>
              ))
              }
            </div>

          </div>
        </IonContent>
      </IonPage>
    );
}