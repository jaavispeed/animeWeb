import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface Character {
  id: string;
  name: string;
  race: string;
  description: string;
  image: string;
  originPlanet: originPlanet;
  transformations: transformation[];
}

export interface originPlanet {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface transformation {
  id: string;
  name: string;
  image: string;
  ki: string;
}

const apiDragonBall = 'https://dragonball-api.com/api';

@Injectable()
export class DragonBallService {
  private http = inject(HttpClient);

  getGokuCharacter() {
    return this.http.get<Character>(`${apiDragonBall}/characters/1`);
  }
}
