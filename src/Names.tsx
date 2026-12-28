import { PRICE } from "./content";

/* Product and company names are always set in the serif face. If the product is renamed, change them here. */
const NAMES = /(NERO SYSTEMS|Nero (?:AI|Browser|Code)|Nero)/;

/** Text with every name in the serif face and {price} filled in. One wrapper keeps the sentence whole inside flex rows and buttons.
    The word joiner (U+2060) keeps an ending on the same line as its word: "Nero-ны", "Windows-қа". */
export function Names({ children }: { children: string }) {
  const text = children.replace("{price}", PRICE).replace(/([A-Za-z]-)(?=[\u0400-\u04ff])/g, "$1\u2060");
  return (
    <span>
      {text.split(NAMES).map((part, index) =>
        index % 2 ? (
          <span key={index} className="name">
            {part}
          </span>
        ) : (
          part.replace(/^-(?!\u2060)/, "-\u2060")
        ),
      )}
    </span>
  );
}
