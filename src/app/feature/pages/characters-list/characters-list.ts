import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Character } from '../../../models/character';

import { finalize } from 'rxjs/operators';
import { RickAndMortyService } from '../../../core/services/rick-and-morty-service';

@Component({
  selector: 'app-characters-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './characters-list.html',
  styleUrls: ['./characters-list.css'],
})
export class CharactersList implements OnInit {

  protected characters: Character[] = [];
  protected isloading = false;
  protected hasMore = true;
  protected hasError = false;

  searchTerm: string = '';

  private currentPage = 1;

  constructor(private readonly rickAndMortyService: RickAndMortyService) {}

  ngOnInit(): void {
    this.loadCharacters();
  }

  protected loadCharacters(): void {
    this.isloading = true;

    this.rickAndMortyService
      .getCharacters(this.currentPage)
      .pipe(finalize(() => (this.isloading = false)))
      .subscribe({
        next: (response: any) => {
          this.characters = [...this.characters, ...response.results];
          this.currentPage += 1;
          this.hasMore = Boolean(response.info.next);
          this.hasError = false;
        },
        error: () => {
          this.hasError = true;
        },
      });
  }

  searchCharacters() {
    const term = this.searchTerm.toLowerCase();

    this.characters = this.characters.filter(character =>
      character.name.toLowerCase().includes(term)
    );
  }

}