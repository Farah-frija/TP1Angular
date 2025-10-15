import { Directive, ElementRef, HostBinding, HostListener,signal, WritableSignal,computed } from '@angular/core';

@Directive({
    selector: '[appRainbowWriter]',
    standalone: true,
       host: {
        '(keyup)': 'onKeyUp()',
        '[style.color]': 'currentColor',
        '[style.border-color]': 'currentColor'}
})
export class RainbowWriterDirective {
  // Tableau de couleurs arc-en-ciel
  colors = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet', 
           'purple', 'pink', 'cyan', 'magenta', 'lime'];
  


  // HostBindings pour la couleur du texte et de la bordure
  
  currentColor=this.colors[0]

  // Méthode pour obtenir un index aléatoire
  getRandomIndex() {
    return (Math.floor(Math.random() * this.colors.length));
  }

  // Méthode pour changer la couleur


onKeyUp() {
    
     this.currentColor=(this.colors[this.getRandomIndex()])
  }
}