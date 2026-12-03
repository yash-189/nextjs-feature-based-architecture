import { createCn } from "cn/config";

// The type scale's names (theme/globals.css, --text-*) must be listed here,
// or merging would read "text-title-md" as a colour and drop it next to
// "text-muted-foreground".
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-md",
            "headline-md",
            "headline-sm",
            "title-md",
            "title-sm",
            "body-lg",
            "body-md",
            "body-sm",
            "label-lg",
            "label-sm",
            "field",
          ],
        },
      ],
    },
  },
});
