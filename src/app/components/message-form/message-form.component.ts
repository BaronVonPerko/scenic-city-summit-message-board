import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { MessagesService } from '../../services/messages.service';

@Component({
  selector: 'app-message-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-surface-container-low/90 backdrop-blur-md border border-blue-500/20 rounded-xl p-lg shadow-2xl relative overflow-hidden group">
      <div class="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-400 to-teal-400"></div>
      
      <!-- Composer Header -->
      <div class="flex items-center gap-md mb-md">
        <div class="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center border border-white/10">
          <span class="material-symbols-outlined text-blue-400">campaign</span>
        </div>
        <h2 class="font-headline-md text-on-surface">Summit Shoutout</h2>
      </div>

      <!-- Form Body -->
      <form #messageForm="ngForm" (ngSubmit)="onSubmit(messageForm)" class="space-y-md" novalidate>
        <div class="flex flex-col gap-md">
          <!-- Username Input -->
          <div>
            <input
              type="text"
              id="username"
              name="username"
              required
              [(ngModel)]="username"
              #usernameModel="ngModel"
              placeholder="Your Name"
              [disabled]="isSubmitting()"
              class="w-full bg-surface-container-highest border border-outline-variant focus:border-blue-400 focus:ring-1 focus:ring-blue-400 rounded-lg px-md py-sm text-body-md placeholder:text-outline outline-none transition-all"
              [ngClass]="{
                'border-rose-500 focus:border-rose-500 focus:ring-rose-500': usernameModel.invalid && (usernameModel.touched || submitted)
              }"
            />
            <div
              *ngIf="usernameModel.invalid && (usernameModel.touched || submitted)"
              class="text-xs text-rose-400 mt-1 font-medium pl-1"
            >
              Please enter your name.
            </div>
          </div>

          <!-- Message Area -->
          <div>
            <textarea
              id="body"
              name="body"
              required
              [(ngModel)]="messageBody"
              #bodyModel="ngModel"
              placeholder="Share an insight, a tech tip, or just say hello to fellow attendees..."
              [disabled]="isSubmitting()"
              rows="3"
              class="w-full bg-surface-container-highest border border-outline-variant focus:border-blue-400 focus:ring-1 focus:ring-blue-400 rounded-lg p-md text-body-md placeholder:text-outline outline-none transition-all resize-none"
              [ngClass]="{
                'border-rose-500 focus:border-rose-500 focus:ring-rose-500': bodyModel.invalid && (bodyModel.touched || submitted)
              }"
            ></textarea>
            <div
              *ngIf="bodyModel.invalid && (bodyModel.touched || submitted)"
              class="text-xs text-rose-400 mt-1 font-medium pl-1"
            >
              Please enter a message.
            </div>
          </div>
        </div>

        <!-- Submission Status Alerts -->
        <div *ngIf="error()" class="p-3 bg-rose-950/50 border border-rose-500/30 rounded-lg text-xs text-rose-300 flex items-center space-x-2 font-medium">
          <span>❌</span>
          <span>{{ error() }}</span>
        </div>
        <div *ngIf="success()" class="p-3 bg-emerald-950/50 border border-emerald-500/30 rounded-lg text-xs text-emerald-300 flex items-center space-x-2 font-medium">
          <span>✅</span>
          <span>Message posted successfully!</span>
        </div>

        <!-- Controls/Submit Row -->
        <div class="flex flex-col sm:flex-row justify-between items-center gap-md">
          <div class="flex gap-sm">
            <span class="text-label-sm text-slate-400 flex items-center gap-1 cursor-pointer hover:text-blue-400 transition-colors">
              <span class="material-symbols-outlined text-sm">attachment</span> Add Image
            </span>
          </div>
          <button
            type="submit"
            [disabled]="isSubmitting()"
            class="w-full sm:w-auto px-lg py-sm rounded-full bg-gradient-to-r from-blue-500 to-teal-500 text-on-primary font-label-md transition-all duration-300 hover:shadow-[0_0_20px_rgba(78,222,163,0.3)] active:scale-95 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <span *ngIf="isSubmitting()" class="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></span>
            {{ isSubmitting() ? 'Posting...' : 'Post Shoutout' }}
          </button>
        </div>
      </form>
    </div>
  `,
  styles: []
})
export class MessageFormComponent {
  private readonly messagesService = inject(MessagesService);

  // Form states
  username = '';
  messageBody = '';
  submitted = false;

  // Signal status controls
  readonly isSubmitting = signal(false);
  readonly error = signal<string | null>(null);
  readonly success = signal<boolean>(false);

  async onSubmit(form: NgForm): Promise<void> {
    this.submitted = true;
    this.error.set(null);
    this.success.set(false);

    if (form.invalid) {
      return;
    }

    this.isSubmitting.set(true);

    try {
      await this.messagesService.addMessage(this.username, this.messageBody);
      this.success.set(true);
      this.messageBody = ''; // Clear message body
      form.controls['body']?.reset(''); // Reset form control specifically for message
      this.submitted = false; // Reset submit status for visual pristine check
    } catch (err: any) {
      this.error.set(err?.message || 'An error occurred while posting your message. Please try again.');
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
