
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { environment } from '../../environments/environment';
import { JogoApi, RespostaApi } from '../modelos/jogo-api';
import { Jogo } from '../modelos/jogo';

@Injectable({
  providedIn: 'root'
})
export class Jogos {

  private apiUrl = environment.apiUrl;
  private apiKey = environment.apiKey;

  constructor(private http: HttpClient) {}

  pesquisarJogos(nome: string): Observable<JogoApi[]> {

    const parametros = new HttpParams()
      .set('key', this.apiKey)
      .set('search', nome)
      .set('page_size', 20);

    return this.http.get<RespostaApi>(
      `${this.apiUrl}/games`,
      { params: parametros }
    ).pipe(
      map(resposta => resposta.results)
    );

  }

  listarPopulares(): Observable<JogoApi[]> {

    const parametros = new HttpParams()
      .set('key', this.apiKey)
      .set('ordering', '-added')
      .set('page_size', 20);

    return this.http.get<RespostaApi>(
      `${this.apiUrl}/games`,
      { params: parametros }
    ).pipe(
      map(resposta => resposta.results)
    );

  }

  buscarDetalhes(id: number): Observable<JogoApi> {

    const parametros = new HttpParams()
      .set('key', this.apiKey);

    return this.http.get<JogoApi>(
      `${this.apiUrl}/games/${id}`,
      { params: parametros }
    );

  }

  converterJogo(jogo: JogoApi): Jogo {

    return {

      id: crypto.randomUUID(),
      idApi: jogo.id,

      nome: jogo.name,
      capa: jogo.background_image || '',
      descricao: '',

      plataformas: jogo.platforms?.map(
        item => item.platform.name
      ) || [],

      plataformaEscolhida: '',

      generos: jogo.genres.map(
        genero => genero.name
      ),

      dataLancamento: jogo.released || '',

      avaliacaoApi: jogo.rating,
      avaliacao: null,

      status: 'Quero jogar',

      tags: [],
      observacoes: '',

      dataAdicao: new Date().toISOString()

    };

  }

}
