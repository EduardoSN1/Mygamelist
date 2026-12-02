
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import { Menu } from '../../componentes/menu/menu';
import { Jogos } from '../../servicos/jogos';
import { Armazenamento } from '../../servicos/armazenamento';
import { JogoApi } from '../../modelos/jogo-api';

@Component({
  selector: 'app-pesquisa',
  standalone: true,
  imports: [Menu, FormsModule],
  templateUrl: './pesquisa.html',
  styleUrl: './pesquisa.css'
})
export class Pesquisa implements OnInit {

  termoPesquisa: string = '';

  jogos: JogoApi[] = [];

  carregando: boolean = false;

  erro: string = '';

  titulo: string = 'Jogos populares';

  constructor(
    private jogosService: Jogos,
    private armazenamento: Armazenamento,
    private detector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.carregarPopulares();

  }

  carregarPopulares(): void {

    this.carregando = true;
    this.erro = '';
    this.titulo = 'Jogos populares';

    this.jogosService.listarPopulares().subscribe({

      next: (resultado) => {

        this.jogos = resultado;
        this.carregando = false;
        this.detector.detectChanges();

      },

      error: (erro) => {

        console.error(erro);

        this.erro = 'Não foi possível carregar os jogos.';
        this.carregando = false;
        this.detector.detectChanges();

      }

    });

  }

  pesquisar(): void {

    if (!this.termoPesquisa.trim()) {

      this.carregarPopulares();
      return;

    }

    this.carregando = true;
    this.erro = '';
    this.titulo = 'Resultados da pesquisa';

    this.jogosService
      .pesquisarJogos(this.termoPesquisa.trim())
      .subscribe({

        next: (resultado) => {

          this.jogos = resultado;
          this.carregando = false;
          this.detector.detectChanges();

        },

        error: (erro) => {

          console.error(erro);

          this.erro = 'Erro ao pesquisar jogos.';
          this.carregando = false;
          this.detector.detectChanges();

        }

      });

  }

  obterGeneros(jogo: JogoApi): string {

    return jogo.genres
      .map(genero => genero.name)
      .join(' • ');

  }

  jogoAdicionado(idApi: number): boolean {

    return this.armazenamento.listarJogos().some(
      jogo => jogo.idApi === idApi
    );

  }

  adicionar(jogoApi: JogoApi): void {

    const jogo = this.jogosService.converterJogo(jogoApi);

    const sucesso = this.armazenamento.adicionarJogo(jogo);

    if (sucesso) {

      alert(`${jogo.nome} adicionado à biblioteca!`);

    } else {

      alert('Este jogo já está na sua biblioteca!');

    }

  }

}
