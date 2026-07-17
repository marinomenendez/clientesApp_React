import { useEffect, useState } from "react";
import { ClientsService } from "../services/ClientsService";
import { Client } from "../interfaces/Clients";
import { Link, useHistory } from "react-router-dom";
import { IonButton, IonButtons, IonContent, IonHeader, IonPage, IonTitle, IonToast, IonToolbar, useIonViewDidEnter, useIonViewWillEnter } from "@ionic/react";
import { AuthService } from "../services/AuthService";
import './Clientes.css';
import { Geolocation } from '@capacitor/geolocation';

export default function ClientsPage() {
    
    const [showToast, setShowToast] = useState(false);

    const [mensajeToast, setMensajeToast] = useState("");

    const [search, setSearch] = useState("");

    const [isLogged, setIsLogged] = useState(false);

    const history = useHistory(); //React Router v5 hook for navigation

    const [clients, setClients] = useState<Client[]>([]);

    /* filtrado de clientes por nombre, ignorando mayúsculas y minúsculas */
    const filteredClients = clients.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase()),
    );

    
    //Elementos de estado para la paginación
    const [currentPage, setCurrentPage] = useState(1);
    const recordsPerPage = 5;

    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;
    
    if (filteredClients.length > 0) 
    {
      filteredClients.slice(firstIndex, lastIndex);
    }
    const currentClients = filteredClients.slice(firstIndex, lastIndex);
    const totalPages = Math.ceil(filteredClients.length / recordsPerPage);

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
    
    const checkAuth = async() => {
      const isAuthenticated = await AuthService.isAuthenticated();
      setIsLogged(isAuthenticated);
    }

    const getLocation = async () => {
      const position = await Geolocation.getCurrentPosition();
      console.log("position.coords.latitude: ", position.coords.latitude);
      console.log("position.coords.longitude: ", position.coords.longitude);
    };

    useIonViewDidEnter(() => { //cuando entramos en la página, se ejecuta la función loadClients y checkAuth
      loadClients();
      checkAuth();
      getLocation();
    });

    const borrarCliente = async (id: number) => {
        confirm("¿Estás seguro de que deseas eliminar el cliente con ID " + id + "?") &&
          await ClientsService.deleteClient(id);
          
          setShowToast(true);
          setMensajeToast("Cliente eliminado correctamente");

          loadClients(); // Recargar la lista de clientes después de eliminar
    }
    

    const logout = async () => {
      try {
        await AuthService.logout();

        //cambiar estado de loggedIn a false
        setIsLogged(false);

        history.push("/login");
      } catch (error) {
        console.error(error);
        alert("Error cerrando sesión");
      }
    };

    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonTitle size="large">Aplicación de clientes con React</IonTitle>

            <IonButtons slot="end">
              {!isLogged && <IonButton routerLink="/login">Login</IonButton>}
              {isLogged && <IonButton onClick={logout}>Logout</IonButton>}
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              <IonButton routerLink="/">Inicio</IonButton>
              <IonButton routerLink={`/clients`}>Clientes</IonButton>
              <IonButton routerLink="/new-client">Nuevo cliente</IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={mensajeToast}
          position="top"
          duration={2000}
        />

        <IonContent>
          <div className="container mt-4">
            {/*             <IonButton onClick={() => setShowToast(true)}>
              Mostrar Toast
            </IonButton> */}

            <input
              className="form-control"
              placeholder="Buscar"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <Link to="/new-client" className="btn btn-primary mb-3">
              <i className="bi bi-plus-circle"></i>Nuevo Cliente
            </Link>
            <div className="container-fluid">
              {/* hero para la mejora visualización de la tabla de clientes */}
              <div className="bg-primary text-white p-4 rounded">
                <h2>Gestión de Clientes</h2>
              </div>

              <table className="table table-bordered share-tech-regular">
                <thead>
                  <tr>
                    {/* <th>ID</th> */}
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Teléfono</th>
                    <th>Facturación</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredClients.map((client) => (
                    <tr key={client.id}>
                      {/* <td>{client.id}</td> */}
                      <td>{client.name}</td>
                      <td>{client.email}</td>
                      <td>{client.phone}</td>
                      <td>{client.facturacion}</td>
                      <td>
                        <IonButton
                          routerLink={`/edit-client/${client.id}`}
                          className="action-column"
                        >
                          Editar
                        </IonButton>
                        <IonButton
                          onClick={() => {
                            borrarCliente(Number(client.id));
                          }}
                          className="action-column"
                        >
                          Eliminar
                        </IonButton>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="d-flex justify-content-center mt-3">
              {pageNumbers.map((page) => (
                <button
                  key={page}
                  className={
                    page === currentPage
                      ? "btn btn-primary mx-1"
                      : "btn btn-outline-primary mx-1"
                  }
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>
        </IonContent>
      </IonPage>
    );
}

