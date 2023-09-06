import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/servicios/auth.service';
import { UserService } from 'src/app/servicios/user.service';

declare function runMyScript(alertText: string,type:string): void;

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})


export class LoginComponent implements OnInit, AfterViewInit {

   datos={
    email: '',
    password: ''
  }

  email='dannyggg23';
  clave='';
  constructor( private userService : UserService,private authService: AuthService,private router: Router ) { }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    // Código para ejecutar después de que la vista del componente esté lista
    this.loadScripts();
  }

  private loadScripts(): void {
    const scriptSources = [
      "assets/theme/zeta/assets/js/jquery-3.5.1.min.js",
      "assets/theme/zeta/assets/js/scrollbar/simplebar.js",
      "assets/theme/zeta/assets/js/bootstrap/bootstrap.bundle.min.js",
      "assets/theme/zeta/assets/js/icons/feather-icon/feather.min.js",
      "assets/theme/zeta/assets/js/notify/bootstrap-notify.min.js",

            "assets/theme/zeta/assets/js/icons/feather-icon/feather-icon.js",
            "assets/theme/zeta/assets/js/config.js",

            "assets/theme/zeta/assets/js/script.js",
            "assets/theme/zeta/assets/js/theme-customizer/customizer.js",

            "assets/theme/zeta/assets/js/notify/index.js",
            "assets/theme/zeta/assets/js/sidebar-menu.js",

    ];

    scriptSources.forEach((source) => {
      const script = document.createElement('script');
      script.src = source;
      document.body.appendChild(script);
    });
  }

  login(){

    this.userService.login(this.datos).subscribe((data) => {


      const { user, token } = data;
      // Guardar el token y los datos del usuario en el servicio de autenticación
      this.authService.setAuthToken(token);
      this.authService.setUser(user);

      // Redireccionar al home

      this.router.navigate(['/inicio']);


    }, (error) => {
      console.log(error, 'error');
      console.log(error.error.message, 'error');
      runMyScript(error.error.message,'danger');
    }
      );
  }

}
