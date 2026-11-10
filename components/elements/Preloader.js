/*
 * Page loader: the Aktivacity logo is revealed by a lime light-line wiping across it,
 * a soft shine passes over it, and a thin progress line counts 0 → 100 underneath.
 * Colours follow the light / dark theme. Styles: public/assets/css/preloader.css
 */
export default function Preloader({ done = false }) {
    return (
        <div className={`akt-loader${done ? ' is-done' : ''}`} role="status" aria-label="Loading Aktivacity" aria-hidden={done}>
            <div className="akt-loader__center">
                <div className="akt-loader__logo">
                    <img src="/assets/img/logo/aktivacity.png" alt="" width="666" height="375" />
                    <span className="akt-loader__beam" aria-hidden="true" />
                    <span className="akt-loader__shine" aria-hidden="true" />
                </div>

                <div className="akt-loader__progress" aria-hidden="true">
                    <span className="akt-loader__label">Loading</span>
                    <span className="akt-loader__track"><span /></span>
                    <span className="akt-loader__count" />
                </div>
            </div>

            <p className="akt-loader__tag" aria-hidden="true">AI <i>·</i> Creative <i>·</i> Technology</p>
        </div>
    )
}
