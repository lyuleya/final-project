import { Box, Container, Divider, Link, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { DANCE_NAVIGATION_ITEMS } from "../config/dance-navigation";
import { useI18n } from "../i18n/useI18n";
import { SOCIAL_LINKS } from "../config/contact.config";

export function Footer() {
  const { t } = useI18n();

  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        borderTop: "1px solid",
        borderColor: "grey.200",
        bgcolor: 'background.paper',
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              lg: "1.1fr 1fr 1fr 1.2fr",
            },
            gap: 4,
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              {t("brand")}
            </Typography>

            <Typography color="text.secondary">
              {t("footerBrandDescription")}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}>
            <Typography sx={{ fontWeight: 700 }}>
              {t("footerNavigation")}
            </Typography>

            <Link
              component={RouterLink}
              to="/"
              underline="hover"
              color="inherit"
            >
              {t("allDances")}
            </Link>

            {DANCE_NAVIGATION_ITEMS.map((danceItem) => (
              <Link
                key={danceItem.id}
                component={RouterLink}
                to={danceItem.path}
                underline="hover"
                color="inherit"
              >
                {t(danceItem.labelKey as never)}
              </Link>
            ))}
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}>
            <Typography sx={{ fontWeight: 700 }}>{t("footerLegal")}</Typography>

            <Link
              component={RouterLink}
              to="/about"
              underline="hover"
              color="inherit"
            >
              {t("about")}
            </Link>

            <Link
              component={RouterLink}
              to="/contacts"
              underline="hover"
              color="inherit"
            >
              {t("contacts")}
            </Link>

            <Link
              component={RouterLink}
              to="/privacy-policy"
              underline="hover"
              color="inherit"
            >
              {t("privacyPolicy")}
            </Link>

            <Link
              component={RouterLink}
              to="/terms-of-use"
              underline="hover"
              color="inherit"
            >
              {t("termsOfUse")}
            </Link>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}>
            <Typography sx={{ fontWeight: 700 }}>{t("socialLinks")}</Typography>

            <Link
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              Instagram
            </Link>

            <Link
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              Facebook
            </Link>

            <Link
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              YouTube
            </Link>

            <Link
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              TikTok
            </Link>
          </Box>
        </Box>

        <Divider sx={{ my: 4 }} />

        <Typography color="text.secondary" sx={{ textAlign: "center" }}>
          © 2026 {t("brand")}. {t("allRightsReserved")}
        </Typography>
      </Container>
    </Box>
  );
}