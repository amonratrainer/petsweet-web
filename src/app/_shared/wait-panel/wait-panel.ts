import { Component, inject } from '@angular/core';
import { CommonService } from '@services/common-service';

@Component({
  imports: [],
  selector: 'app-wait-panel',
  styles: ``,
  templateUrl: './wait-panel.html',
})
export class WaitPanel {
  protected readonly commonService = inject(CommonService);
}
