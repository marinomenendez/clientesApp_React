import { useState } from "react";
//import { useNavigate } from "react-router-dom"; //react-router-dom 5
import { ClientsService } from "../services/ClientsService";
import { useHistory } from "react-router";
import { IonButton, IonButtons, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from "@ionic/react";

export default function NewClientPage() {

  //const navigate = useNavigate(); //React Router v6 hook for navigation
  const history = useHistory(); //React Router v5 hook for navigation

  const [client, setClient] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const save = async () => {
    await ClientsService.addClient(client);
    //navigate("/clients");
    history.push('/clients');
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
            <h2>Nuevo Cliente</h2>
            <input
              placeholder="Nombre" onChange={(e) =>
                setClient({ ...client, name: e.target.value })
              }
            />
            <input
              placeholder="Email" onChange={(e) =>
                setClient({ ...client, email: e.target.value })
              }
            />
            <input
              placeholder="Teléfono" onChange={(e) =>
                setClient({ ...client, phone: e.target.value })
              }
            />
            <button onClick={save}>Guardar</button>
          </div>
        </IonContent>
      </IonPage>


  );
}
