export default function TensionPredictorPage() {
  return (
    <div
      className="container max-w-3xl mx-auto px-4 py-16 text-center"
      data-ocid="tension_predictor.page"
    >
      <div className="bg-card border border-border rounded-xl p-12 space-y-4">
        <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto">
          <span className="text-2xl">⚙️</span>
        </div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          AI Stitch-Vision Tension Predictor
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Advanced thread tension analytics for industrial embroidery machines.
          This feature is coming soon.
        </p>
        <p className="text-sm text-muted-foreground">
          Contact us at{" "}
          <a
            href="mailto:dhruvmonofil@gmail.com"
            className="text-primary hover:underline"
          >
            dhruvmonofil@gmail.com
          </a>{" "}
          for a personalized consultation.
        </p>
      </div>
    </div>
  );
}
