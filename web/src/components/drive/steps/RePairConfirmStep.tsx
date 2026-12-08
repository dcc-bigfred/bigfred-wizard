/**
 * The chosen login already has handsets of this kind on this station. A new one can
 * be added next to them; one of them can be paired again, which unpairs it first.
 */
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";

import type { RemoteHandset } from "../../../api/types";
import { handsetName } from "../../../drive/handsets";

export default function RePairConfirmStep({
  handsets,
  busy,
  onBack,
  onAdd,
  onRepair,
}: {
  handsets: RemoteHandset[];
  busy: boolean;
  onBack: () => void;
  onAdd: () => void;
  onRepair: (clientKey: string) => void;
}) {
  const { t } = useTranslation();
  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        {t("drive.alreadyPairedTitle")}
      </Typography>
      <Typography sx={{ mb: 3, fontSize: "1.15rem" }}>{t("drive.alreadyPairedAsk")}</Typography>
      <Stack spacing={2} sx={{ mb: 3 }}>
        <Button variant="contained" size="large" disabled={busy} onClick={onAdd}>
          {busy ? <CircularProgress size={22} color="inherit" /> : t("drive.addHandset")}
        </Button>
        {handsets.map((h) => (
          <Button
            key={h.clientKey}
            variant="outlined"
            size="large"
            disabled={busy}
            onClick={() => onRepair(h.clientKey)}
          >
            {t("drive.repairHandset", { name: handsetName(h) })}
          </Button>
        ))}
      </Stack>
      <Button disabled={busy} onClick={onBack}>
        {t("drive.keepExisting")}
      </Button>
    </Box>
  );
}
