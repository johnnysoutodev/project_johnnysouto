import { PLATFORM_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { describe, expect, it } from 'vitest';
import { CookieConsentBanner } from './cookie-consent-banner';

describe('CookieConsentBanner', () => {
  function create(): ComponentFixture<CookieConsentBanner> {
    const fixture = TestBed.createComponent(CookieConsentBanner);
    fixture.detectChanges();
    return fixture;
  }

  function banner(fixture: ComponentFixture<CookieConsentBanner>) {
    return fixture.debugElement.query(By.css('.cookie-consent'));
  }

  function clickOk(fixture: ComponentFixture<CookieConsentBanner>): void {
    fixture.debugElement.query(By.css('.cookie-consent__ok')).nativeElement.click();
    fixture.detectChanges();
  }

  it('mostra o aviso ao carregar o site', () => {
    const fixture = create();

    expect(banner(fixture)).toBeTruthy();
  });

  it('tem um único botão, "Ok"', () => {
    const fixture = create();
    const buttons = fixture.debugElement.queryAll(By.css('button'));

    expect(buttons).toHaveLength(1);
    expect(buttons[0].nativeElement.textContent.trim()).toBe('Ok');
  });

  it('clicar em "Ok" fecha o aviso', () => {
    const fixture = create();

    clickOk(fixture);

    expect(banner(fixture)).toBeNull();
  });

  it('mostra o aviso de novo no próximo acesso, mesmo depois do "Ok"', () => {
    clickOk(create());
    TestBed.resetTestingModule();

    const nextVisit = create();

    expect(banner(nextVisit)).toBeTruthy();
  });

  it('nunca renderiza no servidor (SSR/prerender)', () => {
    TestBed.overrideProvider(PLATFORM_ID, { useValue: 'server' });

    const fixture = create();

    expect(banner(fixture)).toBeNull();
  });
});
