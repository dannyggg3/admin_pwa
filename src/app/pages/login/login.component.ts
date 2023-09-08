import { AlertasService } from './../../servicios/alertas/alertas.service';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/servicios/auth.service';
import { UserService } from 'src/app/servicios/user.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit, AfterViewInit {
  datos = {
    email: '',
    password: '',
  };

  email = 'dannyggg23';
  clave = '';
  constructor(
    private userService: UserService,
    private authService: AuthService,
    private router: Router,
    private alertasService: AlertasService
  ) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    // Código para ejecutar después de que la vista del componente esté lista
    this.loadScripts();
    this.loadCustomCss('assets/tema/assets/vendor/css/pages/page-auth.css');
  }

  private loadCustomCss(url: string) {
    const linkElement = document.createElement('link');
    linkElement.rel = 'stylesheet';
    linkElement.type = 'text/css';
    linkElement.href = url;
    document.head.appendChild(linkElement);
  }

  private loadScripts(): void {
    const scriptSources = [''];

    scriptSources.forEach((source) => {
      const script = document.createElement('script');
      script.src = source;
      document.body.appendChild(script);
    });
  }

  login() {
    this.userService.login(this.datos).subscribe(
      (retorno) => {

        const { correctProcess, data,authorisation,message } = retorno;

        console.log(retorno, 'retorno');
        console.log(authorisation.token, 'token');
        console.log(data, 'data');


          if(retorno){
            if(correctProcess){

              this.authService.setAuthToken(authorisation.token);
              this.authService.setUser(data);
              this.alertasService.alertSuccess('Bienvenido','');
              this.router.navigate(['/inicio']);


            }else{

              this.alertasService.alertDanger('Error',message);

            }
          }
      },
      (error) => {
        this.alertasService.alertDanger('Error',error.error.message);
      }
    );
  }
}
