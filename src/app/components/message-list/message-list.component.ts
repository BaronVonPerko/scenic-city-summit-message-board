import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessagesService } from '../../services/messages.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-message-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Message Grid Container -->
    <div class="w-full">
      @if (messages() && messages()!.length > 0) {
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          @for (message of messages(); track message.id) {
            <div class="bg-surface-container/90 backdrop-blur-sm border border-white/10 rounded-xl p-md flex flex-col gap-md transition-all duration-300 hover:border-blue-500/40 hover:bg-surface-container-high hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] group">
              <!-- Card Header / Profile Info -->
              <div class="flex items-center gap-sm mb-1">
                <img
                  alt="User avatar"
                  class="w-8 h-8 rounded-full bg-surface-container-highest border border-white/10 object-cover"
                  [src]="getAvatarUrl(message.username)"
                />
                <span class="text-label-md text-blue-400">@{{ formatUsername(message.username) }}</span>
              </div>
              
              <!-- Message Text -->
              <p class="text-body-md text-on-surface-variant flex-grow whitespace-pre-wrap break-words">
                {{ message.message }}
              </p>
              
              <!-- Tag Badges -->
              <div class="flex flex-wrap gap-xs">
                @for (tag of getTags(message); track tag.label) {
                  <span class="px-3 py-1 rounded-full text-label-sm border" [ngClass]="tag.bgClass + ' ' + tag.textClass">
                    {{ tag.label }}
                  </span>
                }
              </div>
              
              <!-- Timestamp Footer -->
              <div class="flex justify-between items-center pt-md border-t border-white/10">
                <span class="text-label-sm text-slate-500">{{ getRelativeTime(message.timestamp) }}</span>
              </div>
            </div>
          }
        </div>
      } @else if (messages() === undefined) {
        <!-- Loading State -->
        <div class="flex flex-col items-center justify-center py-16 space-y-3">
          <div class="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p class="text-sm text-slate-400 font-medium animate-pulse">Loading messages...</p>
        </div>
      } @else {
        <!-- Empty State -->
        <div class="text-center py-16 px-4 bg-surface-container-low/50 border border-dashed border-white/10 rounded-3xl">
          <div class="mx-auto w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center mb-4 text-blue-400 border border-white/10">
            <span class="material-symbols-outlined text-2xl">forum</span>
          </div>
          <h3 class="text-sm font-semibold text-on-surface mb-1">No messages yet</h3>
          <p class="text-xs text-on-surface-variant max-w-xs mx-auto">Be the first to start the conversation by sending a new message!</p>
        </div>
      }
    </div>
  `,
  styles: []
})
export class MessageListComponent {
  private readonly messagesService = inject(MessagesService);
  
  // Real-time messages as an Angular Signal
  protected readonly messages = toSignal(this.messagesService.getMessages());

  // Deterministic avatar URLs from the prototype
  private readonly avatarUrls = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDQ2PyZUhOe-Ukjw2Cx33h_q5LSuN1dqmUPdqfqoVby4i8LgTs5yB61FgOKkX7iVKUaAViCVp9HMkNJUTLfOgwUWFRYbAUe3zVEAEs9NViqnUDbErdra7is7NBMOpIFtrhpl9fqIE9diniMr-jXWun4gtnRvajT76YWcGE3m3oHEnlRQdeJvjGSpAi9N7IeG8ljm24YoMvQfJZm-4vXwDx09nGD1VczOYtYyuMOlcD0C61IS-BmYvlJdtnRUNv3J_9AX-_IIYTGBOQ',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA5O4Br216vxYiE2lsOQRQcXmqe6yfkwrh-hQSIVJmv2GChASkS2ceYYrPwYTkYO0VOCrDwWCh-FFU8OZPAZZ3fDnbPO5E3OfVkoNC1_haA6ZupW1RYxr4lJ_XHeZjlyFUvm5CT7jhCozcewZSY5DcwcQe4qDwMNbzqXILjMLwAA0DqlE07rM65hZBlGKuej6NBh36sNzOpZXBCk0eE5bNBn1_CEPMmt0x9YABDXQJOlhTJXnuVJfqT-cUd15FwfC68p9n-OkOblZQ',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDvDvTGFOOFuSqad417GFNfYJSq8o6fpoGSJv3xypiG3Haup7YljFPC-MY955Lok1mGfQ-PEP1-OhOezoAmJclyl2YFniQQQE8mwOjAtJpxlZlLsTNn6oR8EBvOZsbFMQhQLs2j-TIXJPpJLASvRx4zPkTj94oHUXGWTfgT80Tshz0D0tHV6k0MInoGOqaUyofza-GoGDnyvZI0lOM2YjuKMg7XPiV6K6QfcLlUIQ1UPXDi2J6Ld3ijhqWwLZs5bGQwT4UHbsowKBs',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC7mbBncYHWXhnpJQblh_3Buxxz3j84w6KWDtQW_8mvFcGuZUuXI8dPZSXv7z_fycXIBJYvx94BPV8NZZ6_OxucL3sSYFNu1drgYXicsDlFNd4PnoG5zOviSbMtXJOxgKkcWwJfyHXGJjPlsWcEK27xmbGH4RVRlBQT5wTkCCbQRn4EFzPywsF6R12hUNl2bmPF8XhJvPcdblQeygI6QbZWtlB19ErMURQW3npkn5Q0qbxhri0V3A9QpFsBbKZk6qQTv7ohXcx5Sh8',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDN6bMOEBbT32kykrRY8AJQFsBeeljWc3I0pahVDorgiPsAHcIrWWoZ8-3bJmj6mGY8FKF5yrX5tZ7Cr4mMQ1e603AbDGhSKUpJm3TBimGjD9DnRBRCiSobWqn9HqcbqhszGDjSnBDUD-TeasnPpQ7-iFLnw5IJV5XEMsVBql2k-aHadD5eMcgcP_8yOLovs6_Rd9gtf0RafyjAogAloGZTP3i-n-mY6NBAqP-X8fq6qO_4AUT_bvljgtf40ySBEkPG9g5FU0HMJMU',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCUYoZAWHyLPXzysbNdviHgB8rf6uqzTOfAQi3YIJ0rW-xJSUmCF2WEXWTciVbDVYiQmopK1v36jtjt-EDuzZjGAfYC6TnvQ4CfI90qP5EwTsR31DFx7fJCLtMbOTuZ8d7Ds45gi8GDDrQNkDoF5Uq6_UtX9eGxIKwRXOMK0ROmslYyfXJ3Hu2AGfg_L0b2Jy--MI4DIOkncm2rvkqFpG75MFu8uYubbPssTTxINZsVgIQQQYFtTWSarXU-NbaBLo7-bR4ma0_RJuA'
  ];
  
  getFormattedDate(timestamp: any): Date | null {
    if (!timestamp) return null;
    if (typeof timestamp.toDate === 'function') {
      return timestamp.toDate();
    }
    return new Date(timestamp);
  }

  getRelativeTime(timestamp: any): string {
    const date = this.getFormattedDate(timestamp);
    if (!date) return 'some time ago';
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }

  formatUsername(username: string): string {
    if (!username) return 'anonymous';
    // Remove spaces, convert to lowercase for handle style
    return username.trim().toLowerCase().replace(/\s+/g, '_');
  }

  getAvatarUrl(username: string): string {
    if (!username) return this.avatarUrls[0];
    let hash = 0;
    for (let i = 0; i < username.length; i++) {
      hash = username.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % this.avatarUrls.length;
    return this.avatarUrls[index];
  }

  getTags(message: any): { label: string, bgClass: string, textClass: string }[] {
    const text = (message.message || '').toLowerCase();
    const tags: { label: string, bgClass: string, textClass: string }[] = [];
    
    if (text.includes('rust')) {
      tags.push({ label: 'Tech Talk', bgClass: 'bg-blue-500/10 border-blue-500/20', textClass: 'text-blue-400' });
      tags.push({ label: 'Rust', bgClass: 'bg-teal-500/10 border-teal-500/20', textClass: 'text-teal-400' });
    } else if (text.includes('serverless') || text.includes('orchestration') || text.includes('function') || text.includes('tech') || text.includes('workshop')) {
      tags.push({ label: 'Tech Talk', bgClass: 'bg-blue-500/10 border-blue-500/20', textClass: 'text-blue-400' });
      tags.push({ label: 'Inspired', bgClass: 'bg-teal-500/10 border-teal-500/20', textClass: 'text-teal-400' });
    } else if (text.includes('ethics') || text.includes('ai') || text.includes('keynote') || text.includes('privacy')) {
      tags.push({ label: 'Tech Talk', bgClass: 'bg-blue-500/10 border-blue-500/20', textClass: 'text-blue-400' });
      tags.push({ label: 'Ethical AI', bgClass: 'bg-teal-500/10 border-teal-500/20', textClass: 'text-teal-400' });
    } else if (text.includes('ui') || text.includes('design') || text.includes('glassmorphic') || text.includes('app')) {
      tags.push({ label: 'Inspired', bgClass: 'bg-teal-500/10 border-teal-500/20', textClass: 'text-teal-400' });
      tags.push({ label: 'UI Design', bgClass: 'bg-secondary/10 border-secondary/20', textClass: 'text-secondary' });
    } else if (text.includes('hike') || text.includes('outdoor') || text.includes('walk') || text.includes('coffee') || text.includes('mixer') || text.includes('community')) {
      tags.push({ label: 'Networking', bgClass: 'bg-blue-500/10 border-blue-500/20', textClass: 'text-blue-400' });
      tags.push({ label: 'Community', bgClass: 'bg-secondary/10 border-secondary/20', textClass: 'text-secondary' });
    } else {
      tags.push({ label: 'Community', bgClass: 'bg-secondary/10 border-secondary/20', textClass: 'text-secondary' });
      tags.push({ label: 'Summit', bgClass: 'bg-blue-500/10 border-blue-500/20', textClass: 'text-blue-400' });
    }
    return tags;
  }
}
