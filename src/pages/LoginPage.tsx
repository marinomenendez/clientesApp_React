import { useState } from "react";
import { useHistory } from "react-router";
import { AuthService } from "../services/AuthService";
import { IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonInput } from "@ionic/react";

export default function LoginPage() {

  const history = useHistory();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      await AuthService.login(email, password);
      history.push("/clients");
    } catch {
      alert("Credenciales incorrectas");
    }
  };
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
                    <h2>Login</h2>

                    <IonInput placeholder="Email" onIonChange={(e) => setEmail(e.detail.value ?? "") } />
                    <IonInput placeholder="Password" type="password" onIonChange={(e) => setPassword(e.detail.value ?? "") } />

                    <IonButton onClick={login}>Sign In</IonButton>
    
              </div>
            </IonContent>
          </IonPage>
  );
  
}
