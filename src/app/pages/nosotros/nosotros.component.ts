import { Component } from '@angular/core';
import { IRnosotros } from 'src/app/interfaces/nosotros';
import { AlertasService } from 'src/app/servicios/alertas/alertas.service';
import { NosotrosService } from 'src/app/servicios/nosotros/nosotros.service';

@Component({
  selector: 'app-nosotros',
  templateUrl: './nosotros.component.html',
  styleUrls: ['./nosotros.component.css']
})
export class NosotrosComponent {



  mision:string='';
  vision:string='';
  historia:string='';

  constructor( private nosotros: NosotrosService,private alertasService: AlertasService) { }


  ngOnInit(): void {
    this.load();
  }


  load(){
    this.nosotros.get().subscribe((data: any) => {
      const r= data as IRnosotros;
      if(r && r.correctProcess){
        this.mision=r.data.mision;
        this.vision=r.data.vision;
        this.historia=r.data.historia;
      }
    });
  }

  editar(){
    const data= new FormData();
    data.append('mision', this.mision);
    data.append('vision', this.vision);
    data.append('historia', this.historia);

    this.nosotros.update(data, 1).subscribe((data: any) => {
      const r= data as IRnosotros;
      if(r && r.correctProcess){
        this.alertasService.alertSuccess('correcto',r.message);
        this.load();
      }
    });
  }

}
