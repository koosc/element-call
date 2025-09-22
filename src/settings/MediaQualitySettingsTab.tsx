/*
Copyright 2024 New Vector Ltd.

SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE in the repository root for full details.
*/

import { type ChangeEvent, type FC, useCallback, useId } from "react";
import { useTranslation } from "react-i18next";
import { Root as Form, Heading, InlineField, Label, RadioControl, Separator } from "@vector-im/compound-web";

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
      <Heading as="h3" size="sm">{t("settings.media_quality.video_section")}</Heading>
      
      <Label>{t("settings.media_quality.video_resolution")}</Label>
      <InlineField>
        <RadioControl
          name={videoResolutionId}
          checked={resolution === "low"}
          onChange={onResolutionChange}
          value="low"
        >
          {t("settings.media_quality.resolution_low")}
        </RadioControl>
      </InlineField>
      <InlineField>
        <RadioControl
          name={videoResolutionId}
          checked={resolution === "medium"}
          onChange={onResolutionChange}
          value="medium"
        >
          {t("settings.media_quality.resolution_medium")}
        </RadioControl>
      </InlineField>
      <InlineField>
        <RadioControl
          name={videoResolutionId}
          checked={resolution === "high"}
          onChange={onResolutionChange}
          value="high"
        >
          {t("settings.media_quality.resolution_high")}
        </RadioControl>
      </InlineField>

      <Label>{t("settings.media_quality.video_framerate")}</Label>
      <InlineField>
        <RadioControl
          name={videoFramerateId}
          checked={framerate === 15}
          onChange={onFramerateChange}
          value="15"
        >
          15 fps
        </RadioControl>
      </InlineField>
      <InlineField>
        <RadioControl
          name={videoFramerateId}
          checked={framerate === 30}
          onChange={onFramerateChange}
          value="30"
        >
          30 fps
        </RadioControl>
      </InlineField>
      <InlineField>
        <RadioControl
          name={videoFramerateId}
          checked={framerate === 60}
          onChange={onFramerateChange}
          value="60"
        >
          60 fps
        </RadioControl>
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

      <Heading as="h3" size="sm">{t("settings.media_quality.audio_section")}</Heading>
      
      <Label>{t("settings.media_quality.audio_quality")}</Label>
      <InlineField>
        <RadioControl
          name={audioQualityId}
          checked={quality === "low"}
          onChange={onQualityChange}
          value="low"
        >
          {t("settings.media_quality.quality_low")}
        </RadioControl>
      </InlineField>
      <InlineField>
        <RadioControl
          name={audioQualityId}
          checked={quality === "medium"}
          onChange={onQualityChange}
          value="medium"
        >
          {t("settings.media_quality.quality_medium")}
        </RadioControl>
      </InlineField>
      <InlineField>
        <RadioControl
          name={audioQualityId}
          checked={quality === "high"}
          onChange={onQualityChange}
          value="high"
        >
          {t("settings.media_quality.quality_high")}
        </RadioControl>
      </InlineField>
      <InlineField>
        <RadioControl
          name={audioQualityId}
          checked={quality === "music"}
          onChange={onQualityChange}
          value="music"
        >
          {t("settings.media_quality.quality_music")}
        </RadioControl>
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

      <Heading as="h3" size="sm">{t("settings.media_quality.screenshare_section")}</Heading>
      
      <Label>{t("settings.media_quality.screenshare_quality")}</Label>
      <InlineField>
        <RadioControl
          name={screenshareQualityId}
          checked={ssQuality === "medium"}
          onChange={onSSQualityChange}
          value="medium"
        >
          {t("settings.media_quality.resolution_medium")}
        </RadioControl>
      </InlineField>
      <InlineField>
        <RadioControl
          name={screenshareQualityId}
          checked={ssQuality === "high"}
          onChange={onSSQualityChange}
          value="high"
        >
          {t("settings.media_quality.resolution_high")}
        </RadioControl>
      </InlineField>
      <InlineField>
        <RadioControl
          name={screenshareQualityId}
          checked={ssQuality === "ultra"}
          onChange={onSSQualityChange}
          value="ultra"
        >
          {t("settings.media_quality.resolution_ultra")}
        </RadioControl>
      </InlineField>

      <Label>{t("settings.media_quality.screenshare_framerate")}</Label>
      <InlineField>
        <RadioControl
          name={screenshareFramerateId}
          checked={ssFramerate === 15}
          onChange={onSSFramerateChange}
          value="15"
        >
          15 fps
        </RadioControl>
      </InlineField>
      <InlineField>
        <RadioControl
          name={screenshareFramerateId}
          checked={ssFramerate === 30}
          onChange={onSSFramerateChange}
          value="30"
        >
          30 fps
        </RadioControl>
      </InlineField>
      <InlineField>
        <RadioControl
          name={screenshareFramerateId}
          checked={ssFramerate === 60}
          onChange={onSSFramerateChange}
          value="60"
        >
          60 fps
        </RadioControl>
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