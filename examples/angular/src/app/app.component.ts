import { Component } from '@angular/core';

@Component({
    selector: 'app-root',
    standalone: true,
    template: `
        <header class="flex align-items-center justify-content-between p-3 surface-card border-bottom-1 surface-border">
            <strong class="text-lg">AnywhereFlex</strong>
            <span class="text-xs text-primary font-semibold">ANGULAR</span>
        </header>
        <main class="p-5 max-w-screen mx-auto">
            <p class="text-xs font-semibold text-primary mb-2">STARTER</p>
            <h1 class="text-3xl font-bold mb-3">A framework-independent shell.</h1>
            <p class="text-sm mb-4">Import the CSS, compose the layout with utilities and add your own behavior.</p>
            <div class="surface-card border-round shadow-2 p-4 mb-4">
                <div class="text-xs font-semibold text-primary mb-1">NEXT STEP</div>
                <div class="text-xl font-bold mb-1">Replace this card</div>
                <p class="text-sm">Keep the imports and the accessible button pattern, then bring your own components.</p>
            </div>
            <button type="button" class="px-3 py-2 bg-blue-700 text-white border-round">Primary action</button>
        </main>
    `,
})
export class AppComponent {}
