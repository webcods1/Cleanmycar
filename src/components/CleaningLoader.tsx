const CleaningLoader = () => {
  return (
    <div className="cleaning-loader-overlay" role="status" aria-label="Loading Clean My Car">
      <div className="wash-loader" aria-hidden="true">
        <div className="wash-loader-bubbles">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="wash-loader-car">
          <span className="wash-loader-shine" />
          <span className="wash-loader-window wash-loader-window-left" />
          <span className="wash-loader-window wash-loader-window-right" />
          <span className="wash-loader-wheel wash-loader-wheel-left" />
          <span className="wash-loader-wheel wash-loader-wheel-right" />
        </div>
        <div className="wash-loader-sponge">
          <span />
        </div>
      </div>
      <span className="sr-only">Loading Clean My Car</span>
    </div>
  );
};

export default CleaningLoader;
