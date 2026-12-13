// Font classes (variables come from lib/fonts.ts via next/font) and animations
// used by the auth pages. Rendered by <AuthShell>.
export const authCss = `
.f-body { font-family: var(--font-inter), system-ui, sans-serif; }
.f-head { font-family: var(--font-bricolage), var(--font-inter), system-ui, sans-serif; }
.f-logo { font-family: var(--font-bodoni), Didot, "Times New Roman", serif; }
@keyframes m-rise {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes m-draw { to { stroke-dashoffset: 0; } }
@keyframes m-pop {
  0% { opacity: 0; transform: scale(0.6); }
  60% { transform: scale(1.08); }
  100% { opacity: 1; transform: scale(1); }
}
.m-rise { animation: m-rise 0.55s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
.m-pop { animation: m-pop 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.m-check {
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
  animation: m-draw 0.45s 0.3s ease-out forwards;
}
@media (prefers-reduced-motion: reduce) {
  .m-rise, .m-pop { animation: none; }
  .m-check { animation: none; stroke-dashoffset: 0; }
}
  @keyframes m-swing {
  0% { opacity: 0; transform: rotate(-9deg) translateY(-12px); }
  12% { opacity: 1; }
  30% { transform: rotate(5deg); }
  52% { transform: rotate(-2.5deg); }
  72% { transform: rotate(1.2deg); }
  100% { opacity: 1; transform: rotate(0); }
}
.m-swing { transform-origin: 50% 0; animation: m-swing 2.2s 0.5s ease-in-out both; }
@media (prefers-reduced-motion: reduce) {
  .m-swing { animation: none; }
}
`;
