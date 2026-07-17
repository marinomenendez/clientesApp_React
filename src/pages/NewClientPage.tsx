import { useState } from "react";
import { ClientsService } from "../services/ClientsService";
import { useHistory } from "react-router"; //react-router-dom 5
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
} from "@ionic/react";
//import {useNavigate} from "react-router-dom";

export default function NewClientPage() {

  //console.log("nuevo cliente");
  //const navigate =useNavigate();//React Router 6
  const history = useHistory();
  const [client, setClient] = useState({ name: "", email: "", phone: "", facturacion: 0.0 });

  const save = async () => {
    if (!client.name || !client.email || !client.phone) {
      alert("Por favor, complete todos los campos.");
      return;
    }
    await ClientsService.addClient(client);
    //navigate('/clients');
    history.push("/clients");
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Novedades</IonTitle>
          <IonButtons>
            <IonButton routerLink="/">Inicio</IonButton>
            <IonButton routerLink="/home">HOme</IonButton>
            <IonButton routerLink="/clients">Ver clientes</IonButton>
            <IonButton routerLink="/nuevo">Añadir cliente</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Mi empresa</IonTitle>
          </IonToolbar>
        </IonHeader>
        <div className="card" style={{ padding: "20px", margin: "20px" }}>
          <h2>Nuevo Cliente</h2>
          <input placeholder="nombre"
            onChange={(e) => setClient({ ...client, name: e.target.value })}
          />
          <input placeholder="email"
            onChange={(e) => setClient({ ...client, email: e.target.value })}
          />
          <input placeholder="phone"
            onChange={(e) => setClient({ ...client, phone: e.target.value })}
          />
          <button onClick={save}>Guardar</button>
        </div>
      </IonContent>
    </IonPage>
  ); //cierra return
}