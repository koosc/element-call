/*
Copyright 2024 New Vector Ltd.

SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE in the repository root for full details.
*/

import { type ChangeEvent, type FC, useCallback, useId } from "react";
import { useTranslation } from "react-i18next";
import { Root as Form, InlineField, Label, RadioControl, Separator } from "@vector-im/compound-web";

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

  const videoResolutionId = useId();
  const videoFramerateId = useId();
  const audioQualityId = useId();
  const screenshareQualityId = useId();
  const screenshareFramerateId = useId();

  const onResolutionChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setResolution(e.target.value as "low" | "medium" | "high");
  }, [setResolution]);

  const onFramerateChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setFramerate(parseInt(e.target.value) as 15 | 30 | 60);
  }, [setFramerate]);

  const onQualityChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setQuality(e.target.value as "low" | "medium" | "high" | "music");
  }, [setQuality]);

  const onSSQualityChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setSSQuality(e.target.value as "medium" | "high" | "ultra");
  }, [setSSQuality]);

  const onSSFramerateChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setSSFramerate(parseInt(e.target.value) as 15 | 30 | 60);
  }, [setSSFramerate]);

  return (
    <Form>
      <h4>{t("settings.media_quality.video_section")}</h4>
      
      <h5>{t("settings.media_quality.video_resolution")}</h5>
      <InlineField
        name={videoResolutionId}
        control={
          <RadioControl
            checked={resolution === "low"}
            onChange={onResolutionChange}
            value="low"
          />
        }
      >
        <Label>{t("settings.media_quality.resolution_low")}</Label>
      </InlineField>
      <InlineField
        name={videoResolutionId}
        control={
          <RadioControl
            checked={resolution === "medium"}
            onChange={onResolutionChange}
            value="medium"
          />
        }
      >
        <Label>{t("settings.media_quality.resolution_medium")}</Label>
      </InlineField>
      <InlineField
        name={videoResolutionId}
        control={
          <RadioControl
            checked={resolution === "high"}
            onChange={onResolutionChange}
            value="high"
          />
        }
      >
        <Label>{t("settings.media_quality.resolution_high")}</Label>
      </InlineField>

      <h5>{t("settings.media_quality.video_framerate")}</h5>
      <InlineField
        name={videoFramerateId}
        control={
          <RadioControl
            checked={framerate === 15}
            onChange={onFramerateChange}
            value="15"
          />
        }
      >
        <Label>15 fps</Label>
      </InlineField>
      <InlineField
        name={videoFramerateId}
        control={
          <RadioControl
            checked={framerate === 30}
            onChange={onFramerateChange}
            value="30"
          />
        }
      >
        <Label>30 fps</Label>
      </InlineField>
      <InlineField
        name={videoFramerateId}
        control={
          <RadioControl
            checked={framerate === 60}
            onChange={onFramerateChange}
            value="60"
          />
        }
      >
        <Label>60 fps</Label>
      </InlineField>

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

      <Separator />

      <h4>{t("settings.media_quality.audio_section")}</h4>
      
      <h5>{t("settings.media_quality.audio_quality")}</h5>
      <InlineField
        name={audioQualityId}
        control={
          <RadioControl
            checked={quality === "low"}
            onChange={onQualityChange}
            value="low"
          />
        }
      >
        <Label>{t("settings.media_quality.quality_low")}</Label>
      </InlineField>
      <InlineField
        name={audioQualityId}
        control={
          <RadioControl
            checked={quality === "medium"}
            onChange={onQualityChange}
            value="medium"
          />
        }
      >
        <Label>{t("settings.media_quality.quality_medium")}</Label>
      </InlineField>
      <InlineField
        name={audioQualityId}
        control={
          <RadioControl
            checked={quality === "high"}
            onChange={onQualityChange}
            value="high"
          />
        }
      >
        <Label>{t("settings.media_quality.quality_high")}</Label>
      </InlineField>
      <InlineField
        name={audioQualityId}
        control={
          <RadioControl
            checked={quality === "music"}
            onChange={onQualityChange}
            value="music"
          />
        }
      >
        <Label>{t("settings.media_quality.quality_music")}</Label>
      </InlineField>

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

      <Separator />

      <h4>{t("settings.media_quality.screenshare_section")}</h4>
      
      <h5>{t("settings.media_quality.screenshare_quality")}</h5>
      <InlineField
        name={screenshareQualityId}
        control={
          <RadioControl
            checked={ssQuality === "medium"}
            onChange={onSSQualityChange}
            value="medium"
          />
        }
      >
        <Label>{t("settings.media_quality.resolution_medium")}</Label>
      </InlineField>
      <InlineField
        name={screenshareQualityId}
        control={
          <RadioControl
            checked={ssQuality === "high"}
            onChange={onSSQualityChange}
            value="high"
          />
        }
      >
        <Label>{t("settings.media_quality.resolution_high")}</Label>
      </InlineField>
      <InlineField
        name={screenshareQualityId}
        control={
          <RadioControl
            checked={ssQuality === "ultra"}
            onChange={onSSQualityChange}
            value="ultra"
          />
        }
      >
        <Label>{t("settings.media_quality.resolution_ultra")}</Label>
      </InlineField>

      <h5>{t("settings.media_quality.screenshare_framerate")}</h5>
      <InlineField
        name={screenshareFramerateId}
        control={
          <RadioControl
            checked={ssFramerate === 15}
            onChange={onSSFramerateChange}
            value="15"
          />
        }
      >
        <Label>15 fps</Label>
      </InlineField>
      <InlineField
        name={screenshareFramerateId}
        control={
          <RadioControl
            checked={ssFramerate === 30}
            onChange={onSSFramerateChange}
            value="30"
          />
        }
      >
        <Label>30 fps</Label>
      </InlineField>
      <InlineField
        name={screenshareFramerateId}
        control={
          <RadioControl
            checked={ssFramerate === 60}
            onChange={onSSFramerateChange}
            value="60"
          />
        }
      >
        <Label>60 fps</Label>
      </InlineField>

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