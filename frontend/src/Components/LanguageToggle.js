import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";

const LanguageToggle = () => {
  const { language, changeLanguage } = useLanguage();

  const pagePrimary = "#0a1a75";
  const pageAccent = "#8fcee4";
  const selectedBg = pagePrimary;
  const selectedHoverBg = "#132e8f";
  const unselectedBg = "#ffffff";
  const unselectedHoverBg = "#f4f4f4";
  const borderColor = pagePrimary;

  return (
    <ButtonGroup
      variant="contained"
      aria-label="language selection button group"
      sx={{
        borderRadius: "999px",
        overflow: "hidden",
        boxShadow: "0 0 0 1px rgba(255,255,255,0.08)",
      }}
    >
      <Button
        onClick={() => changeLanguage("en")}
        variant={language === "en" ? "contained" : "outlined"}
        sx={{
          bgcolor: language === "en" ? selectedBg : unselectedBg,
          color: language === "en" ? "#ffffff" : pagePrimary,
          borderColor,
          textTransform: "none",
          fontWeight: 600,
          "&:hover": {
            bgcolor: language === "en" ? selectedHoverBg : unselectedHoverBg,
          },
        }}
      >
        English
      </Button>
      <Button
        onClick={() => changeLanguage("hi")}
        variant={language === "hi" ? "contained" : "outlined"}
        sx={{
          bgcolor: language === "hi" ? selectedBg : unselectedBg,
          color: language === "hi" ? "#ffffff" : pagePrimary,
          borderColor,
          textTransform: "none",
          fontWeight: 600,
          "&:hover": {
            bgcolor: language === "hi" ? selectedHoverBg : unselectedHoverBg,
          },
        }}
      >
        हिंदी
      </Button>
    </ButtonGroup>
  );
};

export default LanguageToggle;
