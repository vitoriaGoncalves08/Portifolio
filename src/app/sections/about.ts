import { Component, inject, signal } from '@angular/core';
import { I18nService } from '../core/i18n.service';
import { DATA } from '../data/portfolio.data';
import { CountUpDirective } from '../shared/count-up.directive';
import { LogoProcess } from './logo-process';
import { RevealDirective } from '../shared/reveal.directive';

type Tab = 'pro' | 'me';

/**
 * Sobre, em duas abas:
 * - Profissional: texto, números e idiomas.
 * - Botão "Do papel ao vetor": abre, abaixo das abas, a construção da logo (app-logo-process).
 * - Pessoal: "Fora do código" como um mural no estilo Pinterest — um cartão por tema, com as fotos em colagem
 *   e, embaixo, o que o hobby traz para o código. Não abre nada ao clicar.
 * Fotos dos temas: DATA.hobbies[].photos (public/assets/personal).
 */
@Component({
  selector: 'app-about',
  imports: [CountUpDirective, RevealDirective, LogoProcess],
  template: `
    <section id="about" class="sec">
      <div class="wrap">
        <h2 appReveal>{{ i18n.t('nav_about') }}</h2>

        <div class="about-switch" appReveal [revealIndex]="1">
          <div class="pill-tabs" role="tablist" [attr.aria-label]="i18n.t('nav_about')">
            <span class="pill-ind" [class.right]="tab() === 'me'" aria-hidden="true"></span>
            @for (t of tabs; track t) {
              <button type="button" role="tab" [id]="'about-tab-' + t" [attr.aria-controls]="'about-panel-' + t"
                      [attr.aria-selected]="tab() === t" [attr.tabindex]="tab() === t ? 0 : -1"
                      (click)="tab.set(t)" (keydown.arrowright)="move(1)" (keydown.arrowleft)="move(-1)">
                {{ i18n.t(t === 'pro' ? 'about_tab_pro' : 'about_tab_me') }}
              </button>
            }
          </div>
          <code class="git mono" aria-hidden="true">$ git checkout <b>{{ i18n.t(tab() === 'pro' ? 'about_cmd_pro' : 'about_cmd_me') }}</b><i class="caret"></i></code>
          <!-- abre, logo abaixo do Sobre, a construção da logo -->
          <button type="button" class="lp-toggle" [class.on]="lp()" aria-controls="lp-body" [attr.aria-expanded]="lp()" (click)="toggleLp()">
            <span class="lp-tg-t">{{ i18n.t('lp_title') }}</span>
            <span class="lp-tg-l mono">{{ i18n.t(lp() ? 'lp_close' : 'lp_open') }}</span><i aria-hidden="true">↓</i>
          </button>
        </div>

        @if (tab() === 'pro') {
          <div class="tab-panel about-pro" role="tabpanel" id="about-panel-pro" aria-labelledby="about-tab-pro">
            <div class="pro-text">
              <h3>{{ i18n.t('about_pro_t') }}</h3>
              <p>{{ i18n.t('about_pro') }}</p>
            </div>
            <div class="pro-facts">
              <div class="stats">
                @for (s of data.stats; track $index) {
                  <div class="stat"><b [appCountUp]="s.n"></b><span>{{ i18n.tr(s.l) }}</span></div>
                }
              </div>
              <h3>{{ i18n.t('langs_t') }}</h3>
              <ul class="plain">
                @for (l of data.languages; track $index) {<li>{{ i18n.tr(l) }}</li>}
              </ul>
            </div>
          </div>
        } @else {
          <div class="tab-panel about-me" role="tabpanel" id="about-panel-me" aria-labelledby="about-tab-me">
            <div class="me-head">
              <span class="mono me-k">{{ i18n.t('expo_k') }}</span>
              <h3>{{ i18n.t('about_hobby_t') }}</h3>
              <p>{{ i18n.t('expo_lead') }}</p>
            </div>
            <!-- mural: um cartão por tema, com todas as fotos em colagem e o que o hobby traz para o código -->
            <div class="boards">
              @for (h of data.hobbies; track $index; let i = $index) {
                <article class="board" [attr.data-n]="h.photos?.length ?? 0" [style.--d]="i">
                  <div class="cover">
                    @for (p of h.photos ?? []; track p) {<img [src]="p" [alt]="i18n.tr(h.t)" loading="lazy" />}
                  </div>
                  <div class="b-meta">
                    <strong>{{ i18n.tr(h.t) }}</strong>
                    @if (h.tech) {<small class="mono">{{ i18n.tr(h.tech) }}</small>}
                    <span class="mono b-take"><span class="sl">//</span> {{ i18n.t('expo_take') }}</span>
                    <ul class="b-gains">@for (g of h.gains; track $index) {<li>{{ i18n.tr(g) }}</li>}</ul>
                  </div>
                </article>
              }
            </div>
          </div>
        }

        <app-logo-process [open]="lp()" />
      </div>
    </section>`,
})
export class About {
  protected readonly i18n = inject(I18nService);
  protected readonly data = DATA;
  protected readonly tabs: Tab[] = ['pro', 'me'];
  protected readonly tab = signal<Tab>('pro');
  /** painel "Do papel ao vetor" aberto */
  protected readonly lp = signal(false);

  protected toggleLp(): void {
    this.lp.update((v) => !v);
    if (this.lp()) setTimeout(() => document.getElementById('lp-body')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
  }

  protected move(step: number): void {
    const i = (this.tabs.indexOf(this.tab()) + step + this.tabs.length) % this.tabs.length;
    this.tab.set(this.tabs[i]);
    document.getElementById('about-tab-' + this.tabs[i])?.focus();
  }
}
