/*
Copyright 2024 New Vector Ltd.

SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE in the repository root for full details.
*/

import {
  AudioPresets,
  ScreenSharePresets,
  type TrackPublishDefaults,
  type VideoPreset,
  VideoPresets,
} from "livekit-client";

import { type ResolvedConfigOptions } from "../config/ConfigOptions";
import {
  videoResolution,
  videoFramerate,
  videoBitrate,
  audioQuality,
  audioStereo,
  screenshareQuality,
  screenshareFramerate,
  screenshareBitrate,
} from "../settings/settings";

// Video resolution presets mapping
const VIDEO_RESOLUTIONS = {
  low: VideoPresets.h360,
  medium: VideoPresets.h720,
  high: VideoPresets.h1080,
} as const;

// Screen share resolution presets mapping
const SCREENSHARE_RESOLUTIONS = {
  medium: ScreenSharePresets.h720fps15,
  high: ScreenSharePresets.h1080fps30,
  ultra: ScreenSharePresets.h1440fps30,
} as const;

// Audio quality presets mapping
const AUDIO_PRESETS = {
  low: AudioPresets.telephone,
  medium: AudioPresets.speech,
  high: AudioPresets.music,
  music: AudioPresets.musicHighQuality,
} as const;

/**
 * Get the video encoding configuration based on user settings and config defaults
 */
export function getVideoEncoding(config: ResolvedConfigOptions) {
  const userResolution = videoResolution.getValue();
  const userFramerate = videoFramerate.getValue();
  const userBitrate = videoBitrate.getValue();
  
  // Use user setting or fall back to config default
  const resolution = userResolution || config.media_quality.video.resolution;
  const framerate = userFramerate || config.media_quality.video.framerate;
  
  const preset = VIDEO_RESOLUTIONS[resolution];
  const encoding = {
    ...preset.encoding,
    maxFramerate: framerate,
  };
  
  // Apply custom bitrate if specified
  if (userBitrate) {
    encoding.maxBitrate = userBitrate * 1000; // Convert kbps to bps
  }
  
  return {
    resolution: preset.resolution,
    encoding,
  };
}

/**
 * Get the screen share encoding configuration based on user settings and config defaults
 */
export function getScreenShareEncoding(config: ResolvedConfigOptions) {
  const userQuality = screenshareQuality.getValue();
  const userFramerate = screenshareFramerate.getValue();
  const userBitrate = screenshareBitrate.getValue();
  
  // Use user setting or fall back to config default
  const quality = userQuality || config.media_quality.screenshare.quality;
  const framerate = userFramerate || config.media_quality.screenshare.framerate;
  
  const preset = SCREENSHARE_RESOLUTIONS[quality];
  const encoding = {
    ...preset.encoding,
    maxFramerate: framerate,
  };
  
  // Apply custom bitrate if specified
  if (userBitrate) {
    encoding.maxBitrate = userBitrate * 1000; // Convert kbps to bps
  }
  
  return encoding;
}

/**
 * Get the audio preset and configuration based on user settings and config defaults
 */
export function getAudioConfig(config: ResolvedConfigOptions) {
  const userQuality = audioQuality.getValue();
  const userStereo = audioStereo.getValue();
  
  // Use user setting or fall back to config default
  const quality = userQuality || config.media_quality.audio.quality;
  const stereo = userStereo ?? config.media_quality.audio.stereo;
  
  return {
    audioPreset: AUDIO_PRESETS[quality],
    forceStereo: stereo,
  };
}

/**
 * Get the video simulcast layers based on the selected resolution
 */
export function getVideoSimulcastLayers(config: ResolvedConfigOptions): VideoPreset[] {
  const userResolution = videoResolution.getValue();
  const resolution = userResolution || config.media_quality.video.resolution;
  
  // Always include lower resolution layers for adaptive streaming
  const layers: VideoPreset[] = [VideoPresets.h180, VideoPresets.h360];
  
  if (resolution === "medium") {
    // No additional layers needed for 720p
  } else if (resolution === "high") {
    layers.push(VideoPresets.h720);
  }
  
  return layers;
}

/**
 * Create LiveKit publish defaults using configured media quality settings
 */
export function createLiveKitPublishOptions(config: ResolvedConfigOptions): TrackPublishDefaults {
  const videoConfig = getVideoEncoding(config);
  const audioConfig = getAudioConfig(config);
  const screenshareEncoding = getScreenShareEncoding(config);
  const simulcastLayers = getVideoSimulcastLayers(config);
  
  return {
    ...audioConfig,
    dtx: true,
    // disable red because the livekit server strips out red packets for clients
    // that don't support it (firefox) but of course that doesn't work with e2ee.
    red: false,
    simulcast: true,
    videoSimulcastLayers: simulcastLayers,
    screenShareEncoding: screenshareEncoding,
    stopMicTrackOnMute: false,
    videoCodec: "vp8",
    videoEncoding: videoConfig.encoding,
    backupCodec: { codec: "vp8", encoding: videoConfig.encoding },
  } as const;
}