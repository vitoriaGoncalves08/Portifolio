import { Component, inject, signal } from '@angular/core';
import { I18nService } from '../core/i18n.service';
import { DATA } from '../data/portfolio.data';
import { CountUpDirective } from '../shared/count-up.directive';
import { Logo } from '../shared/logo';
import { LogoProcess } from './logo-process';
import { RevealDirective } from '../shared/reveal.directive';

type Tab = 'pro' | 'me';

/**
 * Sobre, em duas abas:
 * - Profissional: texto, números e idiomas.
 * - No Profissional, "sobre este portfólio": apresenta a logo e abre, logo abaixo, a construção dela (app-logo-process).
 * - Pessoal: "Fora do código" como um mural no estilo Pinterest — um cartão por tema, só com as fotos em colagem;
 *   o título e o que o hobby traz para o código sobem sobre as fotos ao passar o mouse (no celular, ao tocar).
 * Fotos dos temas: DATA.hobbies[].photos (public/assets/personal).
 */
@Component({
  selector: 'app-about',
  imports: [CountUpDirective, RevealDirective, Logo, LogoProcess],
  template: `
    <section id="about" class="sec">
      <div class="wrap">
        <h2 appReveal>{{ i18n.t('nav_about') }}</h2>

        <div class="about-switch" appReveal [revealIndex]="1">
          <div class="pill-tabs" role="tablist" [attr.aria-label]="i18n.t('nav_about')" [style.--n]="tabs.length">
            <span class="pill-ind" [style.--i]="tabs.indexOf(tab())" aria-hidden="true"></span>
            @for (t of tabs; track t) {
              <button type="button" role="tab" [id]="'about-tab-' + t" [attr.aria-controls]="'about-panel-' + t"
                      [attr.aria-selected]="tab() === t" [attr.tabindex]="tab() === t ? 0 : -1"
                      (click)="setTab(t)" (keydown.arrowright)="move(1)" (keydown.arrowleft)="move(-1)">
                {{ i18n.t(t === 'pro' ? 'about_tab_pro' : 'about_tab_me') }}
              </button>
            }
          </div>
          <code class="git mono" aria-hidden="true">$ git checkout <b>{{ i18n.t(tab() === 'pro' ? 'about_cmd_pro' : 'about_cmd_me') }}</b><i class="caret"></i></code>
        </div>

        @if (tab() === 'pro') {
          <div class="tab-panel" role="tabpanel" id="about-panel-pro" aria-labelledby="about-tab-pro">
          <div class="about-pro">
            <div class="pro-text">
              <h3>{{ i18n.t('about_pro_t') }}</h3>
              <p>{{ i18n.t('about_pro') }}</p>
              <!-- sobre este portfólio e a logo: abre logo abaixo a construção da logo -->
              <div class="pro-brand">
                <app-logo class="pb-logo" />
                <div class="pb-body">
                  <span class="mono me-k">{{ i18n.t('pb_k') }}</span>
                  <p>{{ i18n.t('pb_text') }}</p>
                  <button type="button" class="lp-toggle" [class.on]="lp()" aria-controls="lp-body" [attr.aria-expanded]="lp()" (click)="toggleLp()">
                    <span class="mono lp-tg-c" aria-hidden="true"><span class="sl">$</span> git log logo.svg</span>
                    <span class="lp-tg-l">{{ i18n.t(lp() ? 'lp_close' : 'lp_open') }}</span><i aria-hidden="true">↓</i>
                  </button>
                </div>
              </div>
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
          <app-logo-process [open]="lp()" />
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
                <article class="board" [attr.data-n]="h.photos?.length ?? 0" [style.--d]="i" [class.on]="meOn() === i"
                         tabindex="0" [attr.aria-label]="i18n.tr(h.t)"
                         (click)="meOn.set(meOn() === i ? -1 : i)" (keydown.enter)="meOn.set(meOn() === i ? -1 : i)">
                  <div class="cover">
                    @for (p of h.photos ?? []; track p) {<img [src]="p" [alt]="i18n.tr(h.t)" loading="lazy" />}
                  </div>
                  <!-- sobe sobre as fotos ao passar o mouse (no celular: o título fica à mostra e o resto abre ao tocar) -->
                  <div class="b-meta">
                    <strong>{{ i18n.tr(h.t) }}</strong>
                    <div class="b-rest">
                      @if (h.tech) {<small class="mono">{{ i18n.tr(h.tech) }}</small>}
                      <span class="mono b-take">// {{ i18n.t('expo_take') }}</span>
                      <ul class="b-gains">@for (g of h.gains; track $index) {<li>{{ i18n.tr(g) }}</li>}</ul>
                    </div>
                  </div>
                </article>
              }
            </div>
          </div>
        }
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
  /** quadro do mural aberto pelo toque (celular) ou pelo teclado */
  protected readonly meOn = signal(-1);

  protected toggleLp(): void {
    this.lp.update((v) => !v);
    if (this.lp()) setTimeout(() => document.getElementById('lp-body')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
  }

  protected setTab(t: Tab): void {
    this.tab.set(t);
    this.lp.set(false);
  }

  protected move(step: number): void {
    const i = (this.tabs.indexOf(this.tab()) + step + this.tabs.length) % this.tabs.length;
    this.setTab(this.tabs[i]);
    document.getElementById('about-tab-' + this.tabs[i])?.focus();
  }
}
