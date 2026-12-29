const VH = String.raw`/\dvh(?![A-Za-z0-9])|(^|[\s:!"'\u0060])(min-|max-)?h-screen\b/`;
const APOSTROPHE = String.raw`/[A-Za-z]'(s|t|d|m|re|ve|ll)\b/`;

const matching = (pattern, message, targets) => targets.map((target) => ({ selector: `${target}=${pattern}]`, message }));

export const uiRules = [
  {
    selector: "JSXOpeningElement[name.type='JSXIdentifier'][name.name=/^[a-z]/][name.name!='iframe'] > JSXAttribute[name.name='title']",
    message: "No browser title= tooltip on an element: use Tooltip.",
  },
  ...matching(VH, "Use svh for a section in a scrolling page and dvh for an app shell or sheet, not vh or h-screen: the mobile Safari toolbar covers 100vh (layout.dvh).", ["Literal[value", "TemplateElement[value.raw"]),
  ...matching(APOSTROPHE, "Use the typographic apostrophe ’ in copy, not ' (type.curly-quotes).", ["Literal[value", "JSXText[value"]),
];
