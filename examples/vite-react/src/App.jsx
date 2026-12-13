export default function App() {
    return (
        <>
            <header className="flex align-items-center justify-content-between p-3 surface-card border-bottom-1 surface-border">
                <strong className="text-lg">AnywhereFlex</strong>
                <span className="text-xs text-primary font-semibold">VITE + REACT</span>
            </header>
            <main className="p-5 max-w-screen mx-auto">
                <p className="text-xs font-semibold text-primary mb-2">STARTER</p>
                <h1 className="text-3xl font-bold mb-3">A framework-independent shell.</h1>
                <p className="text-sm mb-4">Import the CSS, compose the layout with utilities and add your own behavior.</p>
                <div className="surface-card border-round shadow-2 p-4 mb-4">
                    <div className="text-xs font-semibold text-primary mb-1">NEXT STEP</div>
                    <div className="text-xl font-bold mb-1">Replace this card</div>
                    <p className="text-sm">Keep the imports and the accessible button pattern, then bring your own components.</p>
                </div>
                <button type="button" className="px-3 py-2 bg-blue-700 text-white border-round">Primary action</button>
            </main>
        </>
    );
}
