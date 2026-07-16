import { useEffect } from "react";
import { useParams } from "react-router";
import { ClientsService } from "../services/ClientsService";

import { useState } from "react";
//import { useNavigate } from "react-router-dom"; //react-router-dom 5

import { useHistory } from "react-router";
import { IonButton, IonButtons, IonContent, IonHeader, IonInput, IonPage, IonTitle, IonToolbar, useIonViewWillEnter } from "@ionic/react";
import { cleanup } from "@testing-library/react";
import './EditClientes.css';


export default function EditClientPage() {

    const [client, setClient] = useState({
        name: "",
        email: "",
        phone: "",
        facturacion: 0.0
    });

    const {id}= useParams<{id: string}>();

    const history = useHistory(); //React Router v5 hook for navigation

    /*useEffect(() => {
        loadClient();
    }, [])*/

    useIonViewWillEnter(() => {
      loadClient();
    });
    
    const loadClient = async() => {
        const dato = await ClientsService.getClient(Number(id));
        setClient(dato);
    }

    const update=async() => { 
        //llamada al servicio para actualizar el cliente
        await ClientsService.updateClient(Number(id), client);
        
        //redireccionar a la página de clientes
        history.push('/clients');
    }


    return(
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
            <div className="container mt-4 formulario-centrado">
                <h2>Actualizar cliente</h2>
                <IonInput value={id}></IonInput>
                <IonInput value={client.name} onIonInput={(e) => setClient({...client, name: e.detail.value??""})}></IonInput>
                <IonInput value={client.email} onIonInput={(e) => setClient({...client, email: e.detail.value??""})}></IonInput>
                <IonInput value={client.phone} onIonInput={(e) => setClient({...client, phone: e.detail.value??""})}></IonInput>
                <IonInput value={client.facturacion} onIonInput={(e) => setClient({...client, facturacion: Number(e.detail.value??0)})}></IonInput>

                <IonButton className="edit-client-boton" onClick={update}>Actualizar</IonButton>
            </div>
        </IonContent>
      </IonPage>    
    
    
    );



}


