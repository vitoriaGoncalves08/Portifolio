import { Component, input } from '@angular/core';

/**
 * Linha de "terminal" decorativa embaixo do título de cada seção, ex.: `$ git log --oneline`.
 * O `$` e o argumento ficam na cor de destaque escolhida no botão de tema.
 */
@Component({
  selector: 'app-cmd',
  host: { class: 'cmd mono', 'aria-hidden': 'true' },
  template: `<span class="ps">$</span> {{ c() }} @if (a()) {<b>{{ a() }}</b>}`,
})
export class Cmd {
  /** comando, ex.: "git log" */
  readonly c = input.required<string>();
  /** argumento destacado, ex.: "--oneline" */
  readonly a = input('');
}
