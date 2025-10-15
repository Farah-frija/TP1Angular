import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RainbowWriterDirective } from '../../directives/highlight.directive';
@Component({
    selector: 'Ex1',
    templateUrl: './Ex1.component.html',
    styleUrls: ['./Ex1.component.css'],
    standalone: true,
    imports: [FormsModule,RainbowWriterDirective],
})
export class RainbowComponent {

}