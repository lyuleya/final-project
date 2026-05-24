import { Box, List, ListItem, Typography } from "@mui/material";
import type {
  ContentData,
  ContentSection,
} from "../../types/content-data.types";
import { FormattedText } from "./FormattedText";

type ContentRendererProps = {
  content: ContentData;
};

function renderParagraphs(paragraphs?: string[]) {
  if (!paragraphs?.length) {
    return null;
  }

  return paragraphs.map((paragraph, index) => (
    <Typography
      key={`${paragraph}-${index}`}
      color="text.secondary"
      sx={{
        mb: 1.25,
        lineHeight: 1.7,
      }}
    >
      <FormattedText text={paragraph} />
    </Typography>
  ));
}

function renderList(items?: string[]) {
  if (!items?.length) {
    return null;
  }

  return (
    <List
      sx={{
        listStyleType: "disc",
        pl: 3,
        py: 0,
      }}
    >
      {items.map((item, index) => (
        <ListItem
          key={`${item}-${index}`}
          sx={{
            display: "list-item",
            pl: 0,
            py: 0.25,
          }}
        >
          <Typography
            component="span"
            color="text.secondary"
            sx={{
              lineHeight: 1.7,
            }}
          >
            <FormattedText text={item} />
          </Typography>
        </ListItem>
      ))}
    </List>
  );
}

function renderSection(section: ContentSection, index: number) {
  return (
    <Box key={`${section.title ?? "section"}-${index}`} component="section">
      {section.title && (
        <Typography
          variant="h5"
          component="h2"
          sx={{
            mb: 1.5,
            color: "text.primary",
          }}
        >
          {section.title}
        </Typography>
      )}

      {renderParagraphs(section.paragraphs)}

      {renderList(section.list)}

      {renderParagraphs(section.additionalParagraphs)}
    </Box>
  );
}

export function ContentRenderer({ content }: ContentRendererProps) {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 3,
      }}
    >
      {content.updatedAt && (
        <Typography variant="body2" color="text.secondary">
          <FormattedText text={content.updatedAt} />
        </Typography>
      )}

      {content.intro?.length ? (
        <Box>{renderParagraphs(content.intro)}</Box>
      ) : null}

      {content.sections?.map(renderSection)}
    </Box>
  );
}
