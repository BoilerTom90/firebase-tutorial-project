import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthGuard } from '@angular/fire/auth-guard';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { BehaviorSubject, of } from 'rxjs';
import { routes } from 'src/app/app.routes';
import { LoginPageComponent } from 'src/app/pages/login-page/login-page.component';
import { ChatService } from 'src/app/services/chat.service';

import { ChatPageComponent } from './chat-page.component';

describe('ChatPageComponent', () => {
  let fixture: ComponentFixture<ChatPageComponent>;
  type Message = { id: string; uid: string; text: string; timestamp: Date | null };
  let messages: BehaviorSubject<Message[]>;

  beforeEach(() => {
    messages = new BehaviorSubject<Message[]>([
      { id: 'message', uid: 'user', text: 'Hello', timestamp: null },
    ]);

    TestBed.configureTestingModule({
      imports: [ChatPageComponent],
      providers: [{
        provide: ChatService,
        useValue: {
          loadMessages: () => messages.asObservable(),
          user$: of({ uid: 'user' }),
        },
      }],
    });
    fixture = TestBed.createComponent(ChatPageComponent);
  });

  it('renders the message when its timestamp becomes available', () => {
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).not.toContain('Hello');
    expect(fixture.nativeElement.querySelector('span.text-neutral-500')).toBeNull();

    const date = new Date(2026, 11, 21, 8, 35, 52);
    messages.next([{ id: 'message', uid: 'user', text: 'Hello', timestamp: date }]);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Hello');
    expect(fixture.nativeElement.querySelector('span.text-neutral-500').textContent.trim())
      .toBe(date.toLocaleString());
  });
});

describe('lazy chat routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        { provide: AuthGuard, useValue: { canActivate: () => true } },
        { provide: ChatService, useValue: { loadMessages: () => of([]), user$: of(null) } },
      ],
    });
  });

  it('loads the login page for both login routes', async () => {
    const harness = await RouterTestingHarness.create();
    expect(await harness.navigateByUrl('/', LoginPageComponent)).toBeTruthy();
    expect(await harness.navigateByUrl('/login', LoginPageComponent)).toBeTruthy();
  });

  it('loads the chat page', async () => {
    const harness = await RouterTestingHarness.create();
    expect(await harness.navigateByUrl('/chat', ChatPageComponent)).toBeTruthy();
  });
});
