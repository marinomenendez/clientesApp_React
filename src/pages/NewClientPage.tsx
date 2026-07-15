import { useState } from "react";
//import { useNavigate } from "react-router-dom"; //react-router-dom 5
import { ClientsService } from "../services/ClientsService";
import { useHistory } from "react-router";
import { IonButton, IonButtons, IonContent, IonHeader, IonInput, IonPage, IonTitle, IonToolbar } from "@ionic/react";

export default function NewClientPage() {

  //const navigate = useNavigate(); //React Router v6 hook for navigation
  const history = useHistory(); //React Router v5 hook for navigation

  const [client, setClient] = useState({
    name: "",
    email: "",
    phone: "",
    facturacion: 0.0
  });


  const guardar=async() => { 
      //llamada al servicio para actualizar el cliente
      await ClientsService.addClient(client);
      
      //redireccionar a la página de clientes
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
                <h2>Nuevo cliente</h2>
                <h3>Formulario diseñado con componenentes de Ionic React</h3>
                <IonInput  placeholder="Nombre" onIonChange={(e) => setClient({ ...client, name: e.detail.value??"" }) }/>
                <IonInput  placeholder="Email" onIonChange={(e) => setClient({ ...client, email: e.detail.value??"" }) }/>
                <IonInput  placeholder="Teléfono" onIonChange={(e) => setClient({ ...client, phone: e.detail.value??"" }) }/>
                <IonInput  placeholder="Facturación" onIonChange={(e) => setClient({ ...client, facturacion: Number(e.detail.value??0) }) }/>

                <IonButton onClick={guardar}>Guardar</IonButton>

          </div>
        </IonContent>
      </IonPage>


  );
}
