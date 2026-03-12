import { HttpClient } from '@angular/common/http';  
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../models/api-response';

@Injectable({
  providedIn: 'root',
})
export class RickAndMortyService {
  
  constructor (private http: HttpClient) {}

  getCharacters(page: number = 1): Observable<ApiResponse> {
  return this.http.get<ApiResponse>(`https://rickandmortyapi.com/api/character?page=${page}`);
  }

  getCharacterById(id: number): Observable<any> {
    return this.http.get<any>(`https://rickandmortyapi.com/api/character/${id}`);
  }
}
