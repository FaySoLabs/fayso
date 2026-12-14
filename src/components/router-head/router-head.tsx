import { component$ } from "@qwik.dev/core";
import { useDocumentHead, useLocation } from "@qwik.dev/router";

/**
 * The RouterHead component is placed inside of the document `<head>` element.
 */
export const RouterHead = component$(() => {
  const head = useDocumentHead();
  const loc = useLocation();

  return (
    <>
      <title>{head.title}</title>

      <link rel="canonical" href={loc.url.href} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="apple-touch-icon" href="/brand/14-app-icon-original.svg" />
      <meta name="theme-color" content="#FBFBFD" media="(prefers-color-scheme: light)" />
      <meta name="theme-color" content="#080B1A" media="(prefers-color-scheme: dark)" />

      {head.meta.map((m) => (
        <meta key={m.key} {...m} />
      ))}

      {head.links.map((l) => (
        <link key={l.key} {...l} />
      ))}

      {head.styles.map((s) => (
        <style key={s.key} {...s.props}>
          {s.style ?? ""}
        </style>
      ))}

      {head.scripts.map((s) => (
        <script key={s.key} {...s.props}>
          {s.script ?? ""}
        </script>
      ))}
    </>
  );
});
