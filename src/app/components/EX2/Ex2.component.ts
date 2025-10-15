import { Component,input,Input,signal,computed } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'EX2',
    templateUrl: './Ex2.component.html',
    styleUrls: ['./Ex2.component.css'],
    standalone: true,
    imports: [FormsModule],
})
export class EX2Component {

  //  Inputs avec signal 
  
  price =signal(0);
  quantity = signal(1);
  tva = signal(18);
  set_price(value:number)
   {
    this.price.set(value);
   }
   set_quantity(value:number)
   {
    this.quantity.set(value);
   }
   set_tva(value:number)
   {
    this.tva.set(value);
   }
  ttc_calc =computed(()=>{
    return this.price()*(1-this.disc_calc())*this.tva()/100+this.price();
  }) ;
  total_calc=computed(()=>{
    return this.ttc_calc()*this.quantity();
  }) ;


  disc_calc=computed(()=>{
    if(this.quantity()<=10)
         return 0;
    else if(this.quantity()<=15)
        return 20/100;
    else
        return 30/100;

  }) ;

}