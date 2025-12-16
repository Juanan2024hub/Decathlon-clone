import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';


@Component({
    selector: 'app-shell',
    imports: [RouterOutlet, RouterLink],
    templateUrl: './shell.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShellComponent {
    year = new Date().getFullYear();
    
  }
