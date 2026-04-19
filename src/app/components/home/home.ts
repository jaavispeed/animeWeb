import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DragonBallService, Character } from '@app/services/dragon-ball-service';
import { tap, finalize } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  providers: [DragonBallService],
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private dragonBallService = inject(DragonBallService);

  cargando = signal(false);

  gokuCharacter = signal<Character | null>(null);

  ngOnInit(): void {
    this.getCharacterGoku();
  }

  getCharacterGoku() {
    this.cargando.set(true);
    this.dragonBallService
      .getGokuCharacter()
      .pipe(
        tap((response) => {
          this.gokuCharacter.set(response);
        }),
        finalize(() => this.cargando.set(false)),
      )
      .subscribe();
  }
}
