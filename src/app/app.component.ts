import { Component, signal } from '@angular/core';
import { MessageFormComponent } from './components/message-form/message-form.component';
import { MessageListComponent } from './components/message-list/message-list.component';

@Component({
  selector: 'app-root',
  imports: [MessageFormComponent, MessageListComponent],
  template: `
    <div class="bg-background text-on-surface font-body-md min-h-screen flex flex-col">
      <!-- TopAppBar -->
      <header class="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl border-b border-blue-500/20 shadow-[0_4px_20px_rgba(15,23,42,0.5)]">
        <div class="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
          <div class="flex items-center gap-3">
            <span class="material-symbols-outlined text-blue-400" style="font-variation-settings: 'FILL' 1;">filter_hdr</span>
            <h1 class="text-2xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent font-space-grotesk tracking-tight">Scenic City Summit</h1>
          </div>
          <div class="flex items-center gap-4">
            <div class="hidden md:flex flex-col items-end mr-4">
              <span class="text-label-sm text-blue-400">Chattanooga, TN</span>
              <span class="text-[10px] text-slate-500 font-medium">June 2026</span>
            </div>
            <button class="transition-all duration-300 hover:bg-white/5 p-2 rounded-full">
              <span class="material-symbols-outlined text-slate-400" data-icon="account_circle">account_circle</span>
            </button>
          </div>
        </div>
      </header>

      <main class="flex-grow pt-32 pb-24 px-6 max-w-7xl mx-auto w-full">
        <!-- Hero Background Visual -->
        <div class="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div class="absolute inset-0 bg-slate-950/40 z-10 backdrop-brightness-[0.6]"></div>
          <div class="absolute top-0 right-0 w-[800px] h-[600px] bg-secondary/10 blur-[120px] rounded-full z-20 opacity-50"></div>
          <div class="absolute bottom-0 left-0 w-[600px] h-[600px] bg-tertiary/10 blur-[120px] rounded-full z-20 opacity-50"></div>
          <img alt="Atmospheric photograph of the Chattanooga riverfront featuring the Tennessee River and the historic Walnut Street Bridge at twilight" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNNU-gtlfXk-Z45D8nWT-1UjGP653AAWEUuFDADoE6X1iu9sq4BbQ7MpkXEUz_k9avOKi727eqwELdIJYVvTlrRksddvm7puTJUUtnsFGWuQI9Aw1Z6oWJlN12RF3hnOds3xKJAX0jIxqAbNCpA_B4sryGBnOkNGP63TqE0U-PBB_0MB1RAUqPl-rQnUx5hjGuCKIafdnUJ2a-7BQchowd2cL-RGlclEwPvlIL0Zct0AVla9VK2oHg_ttkWLvzhVSa5CbUls5xRaM"/>
        </div>

        <!-- Summit Shoutout (Composer) -->
        <section class="mb-xl">
          <app-message-form />
        </section>

        <!-- Messages Grid -->
        <section class="w-full">
          <app-message-list />
        </section>
      </main>

      <!-- Professional Footer -->
      <footer class="bg-black text-on-surface border-t border-neutral-700 font-['Space_Grotesk'] text-sm">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto py-12 px-6">
          <!-- Brand Info -->
          <div class="space-y-4">
            <div class="flex items-center gap-3">
              <span class="material-symbols-outlined text-sky-400" style="font-variation-settings: 'FILL' 1;">filter_hdr</span>
              <span class="text-lg font-bold text-white">Scenic City Summit</span>
            </div>
            <p class="text-neutral-400 leading-relaxed">
              Celebrating technology, innovation, and community in the heart of Chattanooga, TN. Join us for an unforgettable conference experience.
            </p>
          </div>
          <!-- Links -->
          <div class="space-y-4">
            <h4 class="text-white font-bold tracking-tight">Navigation</h4>
            <ul class="space-y-2 text-neutral-400">
              <li><a class="hover:text-sky-500 hover:underline transition-all" href="#">Schedule</a></li>
              <li><a class="hover:text-sky-500 hover:underline transition-all" href="#">Speakers</a></li>
              <li><a class="hover:text-sky-500 hover:underline transition-all" href="#">Sponsors</a></li>
              <li><a class="hover:text-sky-500 hover:underline transition-all" href="#">Venue</a></li>
            </ul>
          </div>
          <!-- Legal -->
          <div class="space-y-4">
            <h4 class="text-white font-bold tracking-tight">Resources</h4>
            <ul class="space-y-2 text-neutral-400">
              <li><a class="hover:text-sky-500 hover:underline transition-all" href="#">Contact</a></li>
              <li><a class="hover:text-sky-500 hover:underline transition-all" href="#">Code of Conduct</a></li>
              <li><a class="hover:text-sky-500 hover:underline transition-all" href="#">Privacy Policy</a></li>
            </ul>
          </div>
          <!-- Social -->
          <div class="space-y-4">
            <h4 class="text-white font-bold tracking-tight">Connect</h4>
            <div class="flex gap-4">
              <a class="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-sky-400 hover:border-sky-400 transition-all group" href="#">
                <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
              </a>
              <a class="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-sky-400 hover:border-sky-400 transition-all" href="#">
                <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
              </a>
              <a class="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-sky-400 hover:border-sky-400 transition-all" href="#">
                <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
              </a>
            </div>
            <p class="text-xs text-neutral-500 pt-2 font-medium">© 2026 Scenic City Summit. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <!-- BottomNavBar (Mobile Only) -->
      <nav class="lg:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-slate-950/90 backdrop-blur-lg border-t border-white/10 rounded-t-2xl z-50 shadow-2xl">
        <div class="flex flex-col items-center justify-center bg-blue-500/20 text-blue-400 rounded-xl px-3 py-1">
          <span class="material-symbols-outlined">forum</span>
          <span class="text-[10px] font-medium font-space-grotesk">Board</span>
        </div>
        <div class="flex flex-col items-center justify-center text-slate-500">
          <span class="material-symbols-outlined">chat_bubble</span>
          <span class="text-[10px] font-medium font-space-grotesk">Chat</span>
        </div>
        <div class="flex flex-col items-center justify-center text-slate-500">
          <span class="material-symbols-outlined">event</span>
          <span class="text-[10px] font-medium font-space-grotesk">Events</span>
        </div>
        <div class="flex flex-col items-center justify-center text-slate-500">
          <span class="material-symbols-outlined">person</span>
          <span class="text-[10px] font-medium font-space-grotesk">Profile</span>
        </div>
      </nav>

      <!-- Floating Action Button -->
      <button class="fixed bottom-24 right-6 lg:bottom-12 lg:right-12 w-14 h-14 bg-gradient-to-tr from-blue-500 to-teal-400 text-on-primary rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group z-40">
        <span class="material-symbols-outlined text-2xl group-hover:rotate-90 transition-transform duration-300">add</span>
      </button>
    </div>
  `,
  styles: [],
})
export class App {
  protected readonly title = signal('scenic-city-summit-message-board');
}
