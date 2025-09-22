/*
Copyright 2024 New Vector Ltd.

SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE in the repository root for full details.
*/

import { type FC } from "react";
import { useTranslation } from "react-i18next";
import { Root as Form } from "@vector-im/compound-web";

import { FieldRow, InputField } from "../input/Input";
import {
  useSetting,
  videoResolution,
  videoFramerate,
  videoBitrate,
  audioQuality,
  audioStereo,
  screenshareQuality,
  screenshareFramerate,
  screenshareBitrate,
} from "./settings";

export const MediaQualitySettingsTab: FC = () => {
  const { t } = useTranslation();

  const [resolution, setResolution] = useSetting(videoResolution);
  const [framerate, setFramerate] = useSetting(videoFramerate);
  const [bitrate, setBitrate] = useSetting(videoBitrate);
  const [quality, setQuality] = useSetting(audioQuality);
  const [stereo, setStereo] = useSetting(audioStereo);
  const [ssQuality, setSSQuality] = useSetting(screenshareQuality);
  const [ssFramerate, setSSFramerate] = useSetting(screenshareFramerate);
  const [ssBitrate, setSSBitrate] = useSetting(screenshareBitrate);

  return (
    <Form>
      <h3>{t("settings.media_quality.video_section")}</h3>
      <FieldRow>
        <InputField
          id="video-resolution"
          label={t("settings.media_quality.video_resolution")}
          type="select"
          value={resolution}
          onChange={(e) => setResolution(e.target.value as "low" | "medium" | "high")}
        >
          <option value="low">{t("settings.media_quality.resolution_low")}</option>
          <option value="medium">{t("settings.media_quality.resolution_medium")}</option>
          <option value="high">{t("settings.media_quality.resolution_high")}</option>
        </InputField>
      </FieldRow>
      <FieldRow>
        <InputField
          id="video-framerate"
          label={t("settings.media_quality.video_framerate")}
          type="select"
          value={framerate.toString()}
          onChange={(e) => setFramerate(parseInt(e.target.value) as 15 | 30 | 60)}
        >
          <option value="15">15 fps</option>
          <option value="30">30 fps</option>
          <option value="60">60 fps</option>
        </InputField>
      </FieldRow>
      <FieldRow>
        <InputField
          id="video-bitrate"
          label={t("settings.media_quality.video_bitrate")}
          description={t("settings.media_quality.video_bitrate_description")}
          type="number"
          placeholder={t("settings.media_quality.auto_bitrate")}
          value={bitrate?.toString() || ""}
          onChange={(e) => setBitrate(e.target.value ? parseInt(e.target.value) : null)}
          min="100"
          max="10000"
          step="100"
        />
      </FieldRow>

      <h3>{t("settings.media_quality.audio_section")}</h3>
      <FieldRow>
        <InputField
          id="audio-quality"
          label={t("settings.media_quality.audio_quality")}
          type="select"
          value={quality}
          onChange={(e) => setQuality(e.target.value as "low" | "medium" | "high" | "music")}
        >
          <option value="low">{t("settings.media_quality.quality_low")}</option>
          <option value="medium">{t("settings.media_quality.quality_medium")}</option>
          <option value="high">{t("settings.media_quality.quality_high")}</option>
          <option value="music">{t("settings.media_quality.quality_music")}</option>
        </InputField>
      </FieldRow>
      <FieldRow>
        <InputField
          id="audio-stereo"
          label={t("settings.media_quality.audio_stereo")}
          description={t("settings.media_quality.audio_stereo_description")}
          type="checkbox"
          checked={stereo}
          onChange={(e) => setStereo(e.target.checked)}
        />
      </FieldRow>

      <h3>{t("settings.media_quality.screenshare_section")}</h3>
      <FieldRow>
        <InputField
          id="screenshare-quality"
          label={t("settings.media_quality.screenshare_quality")}
          type="select"
          value={ssQuality}
          onChange={(e) => setSSQuality(e.target.value as "medium" | "high" | "ultra")}
        >
          <option value="medium">{t("settings.media_quality.resolution_medium")}</option>
          <option value="high">{t("settings.media_quality.resolution_high")}</option>
          <option value="ultra">{t("settings.media_quality.resolution_ultra")}</option>
        </InputField>
      </FieldRow>
      <FieldRow>
        <InputField
          id="screenshare-framerate"
          label={t("settings.media_quality.screenshare_framerate")}
          type="select"
          value={ssFramerate.toString()}
          onChange={(e) => setSSFramerate(parseInt(e.target.value) as 15 | 30 | 60)}
        >
          <option value="15">15 fps</option>
          <option value="30">30 fps</option>
          <option value="60">60 fps</option>
        </InputField>
      </FieldRow>
      <FieldRow>
        <InputField
          id="screenshare-bitrate"
          label={t("settings.media_quality.screenshare_bitrate")}
          description={t("settings.media_quality.screenshare_bitrate_description")}
          type="number"
          placeholder={t("settings.media_quality.auto_bitrate")}
          value={ssBitrate?.toString() || ""}
          onChange={(e) => setSSBitrate(e.target.value ? parseInt(e.target.value) : null)}
          min="500"
          max="20000"
          step="500"
        />
      </FieldRow>
    </Form>
  );
};