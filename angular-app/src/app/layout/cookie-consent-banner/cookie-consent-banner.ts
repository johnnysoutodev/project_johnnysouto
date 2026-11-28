import { Component, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Aviso de cookies - widget global (mesmo grupo de `ScrollToTop`, montado direto em
 * `app.html`), nao faz parte de nenhuma secao de conteudo.
 *
 * So informativo (28/11/2026, a pedido do Johnny): o GA4 carrega sempre em producao
 * (`index.html`), sem depender de escolha do usuario, e o aviso aparece em TODO acesso
 * ao site, com um unico botao "Ok". O "Ok" so fecha o aviso nesta visita - nada e
 * gravado (nem `localStorage`, nem cookie), entao o proximo carregamento da pagina
 * mostra o aviso de novo. Navegacao interna (ancoras) nao recarrega o `App`, entao o
 * aviso nao volta a cada clique dentro da mesma visita.
 *
 * Aparece em qualquer dominio (producao, preview da Vercel, `localhost`), pro Johnny
 * conseguir testar num preview antes do merge.
 */
@Component({
  selector: 'app-cookie-consent-banner',
  templateUrl: './cookie-consent-banner.html',
  styleUrl: './cookie-consent-banner.scss',
})
export class CookieConsentBanner {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly dismissed = signal(false);

  /** So no browser (nunca no HTML prerenderizado: o botao "Ok" nao funcionaria antes da
   * hidratacao) e so ate o usuario clicar em "Ok" nesta visita. */
  protected readonly showBanner = computed(() => this.isBrowser && !this.dismissed());

  protected dismiss(): void {
    this.dismissed.set(true);
  }
}
