import "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "lord-icon": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          src?: string;
          trigger?:
            | "hover"
            | "click"
            | "loop"
            | "loop-on-hover"
            | "morph"
            | "boomerang"
            | "in";
          target?: string;
          colors?: string;
          stroke?: "light" | "regular" | "bold" | string;
          state?: string;
          speed?: string;
          delay?: string;
        },
        HTMLElement
      >;
    }
  }
}
