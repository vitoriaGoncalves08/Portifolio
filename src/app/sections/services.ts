import { Component, computed, inject, signal } from '@angular/core';
import { I18nService } from '../core/i18n.service';
import { DATA } from '../data/portfolio.data';
import { Cmd } from '../shared/cmd';
import { RevealDirective } from '../shared/reveal.directive';
import { TechChip } from '../shared/tech-chip';

/**
 * Serviços: faixa escura com ondas, frase que acende palavra por palavra e uma "janela de editor":
 * à esquerda o explorador de arquivos (um serviço por arquivo), à direita o arquivo aberto com descrição,
 * número em destaque, o que eu entrego (linhas "+" como num diff) e a stack.
 */
@Component({
  selector: 'app-services',
  imports: [Cmd, RevealDirective, TechChip],
  template: `
    <section id="services" class="sec wine">
      <div class="wave top" aria-hidden="true"><svg viewBox="0 0 2880 90" preserveAspectRatio="none"><path d="M0 45 Q360 -5 720 45 T1440 45 T2160 45 T2880 45 L2880 0 L0 0 Z" /></svg></div>
      <div class="wave bot" aria-hidden="true"><svg viewBox="0 0 2880 90" preserveAspectRatio="none"><path d="M0 45 Q360 -5 720 45 T1440 45 T2160 45 T2880 45 L2880 0 L0 0 Z" /></svg></div>
      <div class="wrap">
        <p class="statement" [attr.aria-label]="i18n.t('statement')">
          @for (w of words(); track $index) {<span class="w" aria-hidden="true">{{ w }}</span>{{ ' ' }}}
        </p>
        <h2 appReveal>{{ i18n.t('nav_services') }}</h2>
        <app-cmd c="vitoria" a="--help" />

        <div class="ide" appReveal>
          <div class="ide-bar" aria-hidden="true"><b></b><b></b><b></b><span class="mono">~/{{ i18n.t('svc_dir') }}</span></div>
          <div class="ide-body">
            <div class="ide-tree" role="tablist" [attr.aria-label]="i18n.t('nav_services')">
              <span class="mono tree-root" aria-hidden="true">▾ {{ i18n.t('svc_dir') }}/</span>
              @for (s of data.services; track $index; let i = $index) {
                <button type="button" role="tab" [id]="'svc-tab-' + i" aria-controls="svc-pane"
                        [attr.aria-selected]="sel() === i" [attr.tabindex]="sel() === i ? 0 : -1"
                        (click)="sel.set(i)" (keydown.arrowdown)="move(1)" (keydown.arrowup)="move(-1)"
                        (keydown.arrowright)="move(1)" (keydown.arrowleft)="move(-1)">
                  <span class="f-n mono" aria-hidden="true">0{{ i + 1 }}</span>
                  <span class="f-t">{{ i18n.tr(s.t) }}<small class="mono">{{ s.file }}</small></span>
                </button>
              }
            </div>
            @if (cur(); as s) {
              <article class="ide-pane" id="svc-pane" role="tabpanel" [attr.aria-labelledby]="'svc-tab-' + sel()">
                <span class="mono pane-path" aria-hidden="true">{{ i18n.t('svc_dir') }} / <b>{{ s.file }}</b></span>
                <h3>{{ i18n.tr(s.t) }}</h3>
                <p class="pane-d">{{ i18n.tr(s.d) }}</p>
                @if (s.m) {
                  <div class="pane-metric"><b>{{ s.m.n }}</b><span>{{ i18n.tr(s.m.l) }}</span></div>
                }
                <div class="pane-cols">
                  @if (s.res?.length) {
                    <div>
                      <span class="mono pane-k"><span class="sl">//</span> {{ i18n.t('svc_deliver') }}</span>
                      <ul class="pane-list">@for (r of s.res; track $index) {<li><i class="mono" aria-hidden="true">+</i>{{ i18n.tr(r) }}</li>}</ul>
                    </div>
                  }
                  @if (s.stack?.length) {
                    <div>
                      <span class="mono pane-k"><span class="sl">//</span> stack</span>
                      <div class="chips">@for (t of s.stack; track t) {<app-tech-chip [name]="t" />}</div>
                    </div>
                  }
                </div>
              </article>
            }
          </div>
        </div>
      </div>
    </section>`,
})
export class Services {
  protected readonly i18n = inject(I18nService);
  protected readonly data = DATA;
  protected readonly words = computed(() => this.i18n.t('statement').split(' '));
  /** serviço aberto no "editor" */
  protected readonly sel = signal(0);
  protected readonly cur = computed(() => DATA.services[this.sel()]);

  protected move(step: number): void {
    const n = DATA.services.length;
    const i = (this.sel() + step + n) % n;
    this.sel.set(i);
    document.getElementById('svc-tab-' + i)?.focus();
  }
}
