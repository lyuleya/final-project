import { Box } from "@mui/material";
import type { ReactNode } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  createMailToHref,
  getBoldTextValue,
  getLinkParts,
  INLINE_TEXT_TOKEN_PATTERN,
  isBoldTextToken,
  isExternalLink,
} from "../../utils/text-formatting.utils";
import { isValidEmail } from "../../utils/validation.utils";

type FormattedTextProps = {
  text: string;
};

function renderFormattedText(text: string): ReactNode[] {
  return text.split(INLINE_TEXT_TOKEN_PATTERN).map((part, index) => {
    const value = part.trim();

    if (!value) {
      return part;
    }

    if (isBoldTextToken(value)) {
      return (
        <Box
          key={`${value}-${index}`}
          component="strong"
          sx={{ fontWeight: 700 }}
        >
          {getBoldTextValue(value)}
        </Box>
      );
    }

    const link = getLinkParts(value);

    if (link) {
      const linkSx = {
        color: "primary.main",
        fontWeight: 500,
        textDecoration: "none",
        "&:hover": {
          textDecoration: "underline",
        },
      };

      if (isExternalLink(link.path)) {
        return (
          <Box
            key={`${link.path}-${index}`}
            component="a"
            href={link.path}
            target="_blank"
            rel="noopener noreferrer"
            sx={linkSx}
          >
            {link.label}
          </Box>
        );
      }

      return (
        <Box
          key={`${link.path}-${index}`}
          component={RouterLink}
          to={link.path}
          sx={linkSx}
        >
          {link.label}
        </Box>
      );
    }

    if (isValidEmail(value)) {
      return (
        <Box
          key={`${value}-${index}`}
          component="a"
          href={createMailToHref(value)}
          sx={{
            color: "primary.main",
            fontWeight: 500,
            textDecoration: "none",
            wordBreak: "break-word",
            "&:hover": {
              textDecoration: "underline",
            },
          }}
        >
          {value}
        </Box>
      );
    }

    return part;
  });
}

export function FormattedText({ text }: FormattedTextProps) {
  return <>{renderFormattedText(text)}</>;
}
