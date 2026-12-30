// Shown above every page, so nobody mistakes this demo for a real business.
export default function DemoBar() {
  return (
    <p className="bg-ink px-6 py-2 text-center text-sm text-tint">
      Demo website. This business is made up.{" "}
      <a href="https://www.voltion.com.au/contact/" className="font-medium underline underline-offset-4 hover:no-underline">Get your own from Voltion</a>
    </p>
  );
}
